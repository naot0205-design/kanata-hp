"use server";

import { HONEYPOT_NAME } from "./inquiry-shared";
import { CONTACT_EMAIL } from "./site";

// 問い合わせフォームの送信処理。内容を Slack（非公開チャンネル #hp問い合わせ）の Incoming Webhook に投稿する。
// Webhook の URL は環境変数 SLACK_WEBHOOK_URL に入れる（Vercel の環境変数に登録。コードには書かない）。

export type InquiryKind = "rpo" | "folia" | "general";

export type InquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
};

type FieldDef = { name: string; label: string; required?: boolean; multi?: boolean; long?: boolean };

const FORMS: Record<InquiryKind, { title: string; fields: FieldDef[] }> = {
  general: {
    title: "HP",
    fields: [
      { name: "topic", label: "お問い合わせの種類", required: true },
      { name: "company", label: "会社名", required: true },
      { name: "name", label: "お名前", required: true },
      { name: "email", label: "メールアドレス", required: true },
      { name: "tel", label: "電話番号", required: true },
      { name: "message", label: "お問い合わせ内容", required: true, long: true },
    ],
  },
  rpo: {
    title: "採用代行（RPO）",
    fields: [
      { name: "company", label: "会社名", required: true },
      { name: "name", label: "お名前", required: true },
      { name: "title", label: "役職", required: true },
      { name: "email", label: "メールアドレス", required: true },
      { name: "employees", label: "従業員数", required: true },
      { name: "tel", label: "電話番号", required: true },
      { name: "tasks", label: "依頼を検討している業務", required: true, multi: true },
      { name: "positions", label: "採用したい職種・人数" },
      { name: "start", label: "希望の開始時期" },
      { name: "message", label: "ご相談内容", required: true, long: true },
    ],
  },
  folia: {
    title: "Folia 無料トライアル・デモ",
    fields: [
      { name: "company", label: "会社名", required: true },
      { name: "name", label: "お名前", required: true },
      { name: "email", label: "メールアドレス", required: true },
      { name: "tel", label: "電話番号", required: true },
      { name: "seats", label: "利用を検討している人数", required: true },
      { name: "current", label: "今の候補者の管理方法", multi: true },
      { name: "schedule1", label: "デモ希望日時（第1希望）" },
      { name: "schedule2", label: "デモ希望日時（第2希望）" },
      { name: "schedule3", label: "デモ希望日時（第3希望）" },
      { name: "message", label: "ご質問・ご相談内容", long: true },
    ],
  },
};

const MAX_SHORT = 200;
const MAX_LONG = 2000;
/** 表示から送信までがこれより早いものは機械的な送信とみなす（ミリ秒） */
const MIN_FILL_MS = 3000;
/** Slack の1ブロックの文字数上限（3000）に余裕を持たせた区切り */
const SLACK_CHUNK = 2800;

/** Slack の書式（mrkdwn）として解釈されないよう、特殊文字を無害化する */
function escapeSlack(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function isInquiryKind(v: unknown): v is InquiryKind {
  return v === "rpo" || v === "folia" || v === "general";
}

export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const kind = formData.get("kind");
  if (!isInquiryKind(kind)) {
    return { status: "error", message: "送信内容が正しくありません。ページを再読み込みしてお試しください。" };
  }

  // 迷惑送信対策：おとり欄に値がある／表示から送信までが短すぎる → 送ったことにして破棄する
  // 経過時間はブラウザ側で計算して送る（PCの時計のずれに影響されないように）
  const honeypot = String(formData.get(HONEYPOT_NAME) ?? "");
  const elapsed = Number(formData.get("elapsedMs") ?? NaN);
  if (honeypot || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    // 個人情報は残さず、破棄した理由だけ記録する
    console.warn(`[inquiry] 機械的な送信とみなして破棄しました（kind=${kind}, honeypot=${honeypot ? "あり" : "なし"}, elapsedMs=${elapsed}）`);
    return { status: "success" };
  }

  if (formData.get("privacy") !== "on") {
    return { status: "error", message: "プライバシーポリシーへの同意が必要です。" };
  }

  const form = FORMS[kind];
  const lines: string[] = [];
  const longTexts: { label: string; value: string }[] = [];
  for (const f of form.fields) {
    const joined = f.multi
      ? formData.getAll(f.name).map((v) => String(v).trim()).filter(Boolean).join("、")
      : String(formData.get(f.name) ?? "").trim();
    // 1行の欄に改行を混ぜて偽の項目行を作られないよう、改行は空白にする
    const raw = f.long ? joined : joined.replace(/[\r\n]+/g, " ");
    if (f.required && !raw) {
      return { status: "error", message: `「${f.label}」を入力してください。` };
    }
    if (raw.length > (f.long ? MAX_LONG : MAX_SHORT)) {
      return { status: "error", message: `「${f.label}」が長すぎます（${f.long ? MAX_LONG : MAX_SHORT}文字まで）。` };
    }
    if (f.name === "email" && raw && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) {
      return { status: "error", message: "メールアドレスの形式を確認してください。" };
    }
    // 電話番号は数字（全角も可）が10〜11桁あるかだけを見る。ハイフン・空白・カッコの有無は問わない
    if (f.name === "tel" && raw) {
      const digits = raw.replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0)).replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 11) {
        return { status: "error", message: "電話番号を確認してください（市外局番から入力してください）。" };
      }
    }
    const value = raw ? escapeSlack(raw) : "（未入力）";
    if (f.long) longTexts.push({ label: f.label, value });
    else lines.push(`*${f.label}*：${value}`);
  }

  // 長い文章は別ブロックにし、Slack の文字数上限を超えないよう区切る
  const blocks: object[] = [];
  const section = (text: string) => ({ type: "section", text: { type: "mrkdwn", text } });
  for (const { label, value } of longTexts) {
    blocks.push(section(`*${label}*`));
    for (let i = 0; i < value.length; i += SLACK_CHUNK) blocks.push(section(value.slice(i, i + SLACK_CHUNK)));
  }

  const url = process.env.SLACK_WEBHOOK_URL;
  if (!url) {
    console.error("[inquiry] SLACK_WEBHOOK_URL が未設定のため送信できません");
    return {
      status: "error",
      message: `現在フォームから送信できません。お手数ですが ${CONTACT_EMAIL} までメールでご連絡ください。`,
    };
  }

  const heading = `:incoming_envelope: 【${form.title}】新しいお問い合わせ`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: heading,
        blocks: [
          { type: "header", text: { type: "plain_text", text: heading, emoji: true } },
          section(lines.join("\n")),
          ...blocks,
        ],
      }),
      // Slack が応答しないときに利用者を待たせ続けない
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`[inquiry] Slack への送信に失敗しました: ${res.status}`);
      throw new Error("slack");
    }
  } catch (e) {
    if (!(e instanceof Error && e.message === "slack")) {
      console.error(`[inquiry] Slack への送信でエラーが発生しました: ${e instanceof Error ? e.name : "unknown"}`);
    }
    return {
      status: "error",
      message: `送信に失敗しました。時間をおいてお試しいただくか、${CONTACT_EMAIL} までメールでご連絡ください。`,
    };
  }

  return { status: "success" };
}
