import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader, SiteFooter } from "../_components/SiteHeader";
import { CheckboxGroup, Field, FieldGroup, PrivacyCheck, formTheme } from "../_components/form";
import { InquiryForm } from "../_components/InquiryForm";
import { CONTACT_EMAIL, baseOpenGraph } from "../_lib/site";

// 打ち出す中身の決めごと（誰に・何を・どの順で）は、アプリのリポジトリ
// nao-svg/folia の docs/cacli-homepage-messaging.md にまとめてある。文言を変えるときは先にそちらを直す。

const TITLE = "CACLI（カクライ）｜キャリアアドバイザーのための AI エージェント";
const DESCRIPTION =
  "ChatGPT は、あなたの候補者を知らない。CACLI は、候補者の経歴も、応募先の企業も、求人の中身も覚えている、キャリアアドバイザーのための AI エージェントです。毎回イチから説明しなくても、一言で、その人のための推薦文や返信が出てきます。";

export const metadata: Metadata = {
  title: `${TITLE}｜株式会社kanata`,
  description: DESCRIPTION,
  alternates: { canonical: "/cacli" },
  openGraph: {
    ...baseOpenGraph,
    title: TITLE,
    description: DESCRIPTION,
    url: "/cacli",
  },
};

const MAIL_HREF = `mailto:${CONTACT_EMAIL}?subject=` + encodeURIComponent("CACLI について");

/** ロゴの差し色（明るい青）と、濃い紺。アプリ側のロゴ（src/components/logo.tsx）と同じ色 */
const ACCENT = "#4A90E2";

const C = "sky" as const;
const inputClass = formTheme[C].input;
const CURRENT_TOOLS = ["Excel", "スプレッドシート", "他の管理ツール", "ChatGPT・Gemini など", "紙・メモ", "その他"];

/** デモの希望日時（第1〜第3希望） */
const SCHEDULE_SLOTS = [
  { name: "schedule1", label: "第1希望", placeholder: "例：1月15日 14:00〜" },
  { name: "schedule2", label: "第2希望", placeholder: "例：1月16日 10:00〜" },
  { name: "schedule3", label: "第3希望", placeholder: "例：1月17日 午後ならいつでも" },
];

/** CACLI の印：濃い色の「＞」＋前へ進む人の形（明るい青）＋下線 */
function CacliMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={className}>
      <path d="M18 20 L44 50 L18 80" stroke="currentColor" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M30 18 H44 C54 28 60 38 68 44 L84 47 C91 48 91 57 84 58 L70 59 C60 63 54 74 44 84 H30 C41 72 49 61 58 52 C49 42 40 30 30 18 Z"
        fill={ACCENT}
      />
      <circle cx="76" cy="21" r="9" fill={ACCENT} />
      <rect x="56" y="79" width="22" height="7" rx="3.5" fill="currentColor" />
    </svg>
  );
}

function CacliLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-sans font-bold tracking-[0.04em] ${className}`}>
      <CacliMark className="h-[1.3em] w-[1.3em] shrink-0" />
      <span className="inline-flex items-end">
        CACLI
        <span aria-hidden="true" className="mb-[0.18em] ml-[0.06em] inline-block h-[0.12em] w-[0.45em]" style={{ backgroundColor: ACCENT }} />
      </span>
    </span>
  );
}

function SectionTitle({ en, ja, lead }: { en: string; ja: React.ReactNode; lead?: React.ReactNode }) {
  return (
    <div className="mb-12">
      <p className="text-sm tracking-[0.3em] text-sky-700 uppercase mb-3">{en}</p>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">{ja}</h2>
      {lead && <p className="mt-4 max-w-2xl text-gray-600 leading-relaxed">{lead}</p>}
    </div>
  );
}

function CtaButton({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href="#form"
      className={`inline-flex items-center gap-2 px-8 py-3 rounded-full font-medium transition-colors ${
        dark ? "bg-sky-700 hover:bg-sky-600 text-white" : "bg-gray-900 hover:bg-gray-800 text-white"
      }`}
    >
      無料で試してみる
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </a>
  );
}

/** 画面写真（デモ用の架空の候補者で撮ったもの） */
// 画面写真は高精細の画面でも文字がにじまないよう、2 倍の細かさ（2560×1456）で撮っている。
// 圧縮も弱める（quality は next.config.ts の images.qualities にある値にする）。
const SHOT_W = 2560;
const SHOT_H = 1456;
const SHOT_QUALITY = 90;

function Shot({ src, alt, caption, wide = false }: { src: string; alt: string; caption?: string; wide?: boolean }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
        <Image
          src={src}
          alt={alt}
          width={SHOT_W}
          height={SHOT_H}
          quality={SHOT_QUALITY}
          // 横いっぱいに出す写真と、2 列に並べる写真で、ブラウザが選ぶ画像の大きさを変える
          sizes={wide ? "(min-width: 1152px) 1104px, 100vw" : "(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"}
          className="w-full h-auto"
        />
      </div>
      {caption && <figcaption className="mt-3 text-xs text-gray-500">{caption}</figcaption>}
    </figure>
  );
}

function Check({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <li className={`flex gap-3 text-sm leading-relaxed text-gray-700 ${className}`}>
      <svg className="mt-0.5 h-5 w-5 flex-none text-sky-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
      <span>{children}</span>
    </li>
  );
}

/** 「つぎはぎ」になっている今の使い方 */
const PATCHWORK = [
  {
    title: "候補者のことを、知らない",
    body: "経歴、希望年収、面談で聞いた転職の理由。新しい画面を開くたびに、貼り直して説明している。",
  },
  {
    title: "応募先の企業を、知らない",
    body: "どんな会社か、選考がどこまで進んでいるか。AI に相談する前に、まず状況の説明から始まる。",
  },
  {
    title: "求人の中身を、知らない",
    body: "仕事内容、応募条件、年収の幅。求人票まで貼らないと、推薦文が候補者と求人を結びつけてくれない。",
  },
];

/** 入力しない、3つの入れ方 */
const INPUTS = [
  {
    tag: "話す",
    title: "チャットに話しかける",
    body: "「田中さん、二次面接は通過。来週水曜に最終」と話すだけ。文字で打っても大丈夫です。",
  },
  {
    tag: "録る",
    title: "面談を録音する",
    body: "対面の面談も、Google Meet の会話も録音できます。文字起こしと議事録は CACLI が作ります。",
  },
  {
    tag: "渡す",
    title: "資料をそのまま渡す",
    body: "履歴書の PDF、求人票のスクリーンショット、LINE の画面。貼るだけで中身を読み取ります。",
  },
];

/** 入れたあとに、CACLI がやること */
const OUTPUTS = [
  { title: "議事録", body: "面談の録音から文字起こしと議事録を作り、次にやることも拾います。", soon: false },
  { title: "候補者の記録", body: "経歴・希望・選考の状況が、会話や資料から自動で埋まっていきます。", soon: false },
  { title: "書類の下書き", body: "履歴書・職務経歴書・推薦文の下書きを作ります。", soon: false },
  { title: "面談の案内", body: "面談の予定を作り、候補者に送る案内文まで用意します。", soon: true },
];

const SECURITY = [
  "候補者の経歴・連絡先を、安全な環境で一元管理",
  "AI が記録を書き換える前に、変更内容をあなたが確認できる",
  "共有ページは会員登録なし＝候補者に余計な情報を持たせない",
  "録音音声は一定期間で自動削除（議事録テキストは保持）",
];

const STEPS = ["申し込み", "アカウント発行", "話す・録る・渡す", "記録と書類がそろう"];

export default function CacliPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <SiteHeader />

      {/* ===== ファーストビュー ===== */}
      <section className="relative pt-16 bg-sky-50 text-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#bae6fd_0%,_transparent_60%)] opacity-70" />
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-20">
          <div className="max-w-4xl">
            <CacliLogo className="text-3xl text-[#0b1f4d]" />
            <p className="mt-4 text-xs tracking-[0.3em] text-sky-700 mb-8">AI AGENT FOR CAREER ADVISORS</p>
            <h1 className="text-[clamp(1.25rem,6.6vw,2.25rem)] sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-8">
              <span className="inline-block">ChatGPT は、</span>
              <br />
              <span className="inline-block text-sky-700">あなたの候補者を知らない。</span>
            </h1>
            <p className="max-w-3xl text-base md:text-lg text-gray-600 leading-relaxed mb-10">
              候補者の経歴も、応募先の企業も、求人の中身も。
              <br className="hidden md:block" />
              汎用の AI には、毎回イチから伝えなければいけません。
              <br className="hidden md:block" />
              CACLI は全部覚えているから、一言で、その人のための推薦文や返信が出てきます。
            </p>
            <CtaButton dark />
            <p className="mt-4 text-xs text-gray-500">画面を見ながらのオンラインデモもご用意しています。</p>
          </div>
          <div className="mt-14 overflow-hidden rounded-2xl border border-sky-100 shadow-2xl">
            <Image
              src="/cacli/shot-chat.png"
              alt="CACLI の候補者画面。「ソラノクラウドのカスタマーサクセスに推薦文を書いて」と一言頼むだけで、AI が候補者の経歴と求人を踏まえた推薦文を書いている"
              width={SHOT_W}
              height={SHOT_H}
              quality={SHOT_QUALITY}
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="w-full h-auto"
              preload
            />
          </div>
        </div>
      </section>

      {/* ===== つぎはぎの今 ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            en="Problems"
            ja="毎回、イチから伝えていませんか。"
            lead="汎用の AI は賢くても、あなたの仕事の中身を知りません。頼むたびに、コピーと貼り付けと説明が始まります。"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {PATCHWORK.map((p) => (
              <div key={p.title} className="rounded-2xl border border-gray-100 bg-sky-50/40 p-8">
                <h3 className="mb-3 text-lg font-bold text-gray-900">{p.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 入れ方：入力しない ===== */}
      <section className="py-24 bg-sky-50/60">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            en="Input"
            ja={
              <>
                入力しない。
                <br className="md:hidden" />
                話す・録る・渡す、だけ。
              </>
            }
            lead="キーボードで項目を埋める必要はありません。いつもの仕事の流れのまま、CACLI に伝えてください。"
          />
          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {INPUTS.map((i) => (
              <div key={i.tag} className="rounded-2xl border border-gray-100 bg-white p-8">
                <p className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-sky-700 text-lg font-bold text-white">
                  {i.tag}
                </p>
                <h3 className="mb-3 text-lg font-bold text-gray-900">{i.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{i.body}</p>
              </div>
            ))}
          </div>
          <Shot
            src="/cacli/shot-materials.png"
            alt="候補者の LINE を貼ると、AI が選考段階・面接予定・希望年収の変更を確認カードで提案している画面。右側には面談の録音の欄がある"
            caption="LINE を貼ると、AI が読み取って提案。録音もこの画面から"
            wide
          />
        </div>
      </section>

      {/* ===== できること ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="What CACLI does" ja="伝えたことが、そのまま仕事になる" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <ul className="space-y-6">
              {OUTPUTS.map((o) => (
                <li key={o.title} className="flex gap-4">
                  <svg className="mt-1 h-5 w-5 flex-none text-sky-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <h3 className="font-bold text-gray-900">
                      {o.title}
                      {o.soon && (
                        <span className="ml-2 rounded-full bg-gray-100 px-2 py-0.5 align-middle text-xs font-medium text-gray-500">
                          準備中
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{o.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Shot
              src="/cacli/shot-dashboard.png"
              alt="担当候補者・進行中の選考・今週の面接・選考パイプライン・今日の予定が1画面に並ぶ画面"
              caption="担当の候補者・選考・予定を、ひと目で"
            />
          </div>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <Shot
              src="/cacli/shot-document.png"
              alt="推薦文を下書きした会話の横で、履歴書・職務経歴書を Word や PDF で出力できる書類の欄を開いている画面"
              caption="推薦文の下書きから、履歴書・職務経歴書の出力まで"
            />
            <div>
              <h3 className="mb-4 text-2xl font-bold text-gray-900 leading-snug">書類は、話した中身から下書き。</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                面談の議事録や、話しかけた内容、取り込んだ資料をもとに、履歴書・職務経歴書・推薦文の下書きを作ります。
                書き直してほしいところも、「もう少し短く」「営業の実績を前に」と話しかけるだけです。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== チームの記録まで覚えている ===== */}
      <section className="py-24 bg-gray-950 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-sm tracking-[0.3em] text-sky-300 uppercase mb-3">Data</p>
          <h2 className="mb-6 text-[clamp(1.5rem,7vw,1.875rem)] md:text-4xl font-bold leading-snug">
            <span className="inline-block">チームの選考結果まで、</span>
            <span className="inline-block">覚えている</span>
          </h2>
          <p className="mb-12 max-w-2xl text-gray-300 leading-relaxed">
            ChatGPT が知らないのは、目の前の候補者だけではありません。チームの誰かが同じ求人に応募したとき、書類で見送られたのか、最終面接まで進んだのか。CACLI は、チームにたまった応募と選考の記録を踏まえて答えます。
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <h3 className="mb-3 text-lg font-bold">候補者を、覚えている</h3>
              <p className="text-sm leading-relaxed text-gray-300">
                経歴・希望・これまでのやりとりを踏まえて相談に乗るので、「この人の強みは？」と聞くだけで話が進みます。
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <h3 className="mb-3 text-lg font-bold">チームの選考結果が、次の提案に効く</h3>
              <p className="text-sm leading-relaxed text-gray-300">
                自分の候補者ではまだ応募したことがない求人でも、チームの誰かの選考結果を踏まえて提案します。どの段階で見送られたかが、次の書類や面接対策に生きます。
              </p>
            </div>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-gray-400">
            ほかの担当者の候補者については、名前や連絡先は AI に渡さず、選考の段階や年代などの大まかな傾向だけを使います。
          </p>
        </div>
      </section>

      {/* ===== セキュリティ ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Security" ja="大切な個人情報を、守る設計" />
          <ul className="grid md:grid-cols-2 gap-4">
            {SECURITY.map((s) => (
              <Check key={s} className="rounded-2xl bg-sky-50/60 p-6">
                {s}
              </Check>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== 導入の流れ ===== */}
      <section className="py-24 bg-sky-50/60">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Flow" ja="初日から、話しかけて使える" />
          <ol className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {STEPS.map((s, i) => (
              <li key={s} className="rounded-2xl bg-white p-5 text-center">
                <p className="mb-2 text-xs font-bold text-sky-700">STEP {i + 1}</p>
                <p className="text-sm font-bold text-gray-900">{s}</p>
              </li>
            ))}
          </ol>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-gray-100 bg-white p-8">
              <h3 className="mb-3 font-bold text-gray-900">覚えることは、ほとんどない</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                画面の使い方を覚えるより先に、いつもの言葉で頼めます。分からないことも、CACLI に聞けば答えます。
              </p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-8">
              <h3 className="mb-3 font-bold text-gray-900">料金は、お問い合わせください</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                使う人数に合わせてご案内します。まずは無料でお試しいただけます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CACLI とは（名前の由来） ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-sm tracking-[0.3em] text-sky-700 uppercase mb-3">About the name</p>
          <h2 className="mb-8 text-3xl md:text-4xl font-bold text-gray-900 leading-snug">CACLI とは</h2>
          <p className="mb-6 text-lg font-bold text-gray-900">
            Career Advisor <span className="text-sky-700">×</span> Command Line Interface
          </p>
          <p className="text-gray-600 leading-relaxed">
            Command Line Interface は、ボタンを押して回る代わりに、文字で命令してコンピューターを動かす画面のことです。
            CACLI は、その考え方を CA の仕事に持ち込みました。複雑な画面操作を手放し、言葉で頼むだけで候補者管理が進む。
            キャリアアドバイザーのための AI エージェントです。
          </p>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 bg-sky-50/60">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="mb-6 text-3xl md:text-4xl font-bold leading-snug text-gray-900">
            まずは、候補者ひとり分を
            <br />
            <span className="text-sky-700">話しかけてみてください。</span>
          </h2>
          <p className="mb-10 text-gray-600 leading-relaxed">
            面談を1本録音する。LINE の画面を1枚渡す。それだけで、CACLI が何を片づけてくれるかが分かります。
          </p>
          <CtaButton />
          <p className="mt-6 text-sm text-gray-500">
            メールでのお問い合わせ：
            <a href={MAIL_HREF} className="text-sky-700 hover:underline">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </section>

      {/* ===== 無料トライアル・デモのお申し込みフォーム ===== */}
      <section id="form" className="py-24 bg-white scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            en="Contact"
            ja="無料トライアル・デモのお申し込み"
            lead="内容を確認のうえ、担当者から無料トライアルと料金のご案内をお送りします。画面を見ながらの説明をご希望の方には、オンラインでデモも行います。"
          />

          <InquiryForm kind="cacli" color={C} className="relative max-w-2xl space-y-6 rounded-2xl border border-gray-100 bg-white p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-6">
              <Field color={C} label="会社名" required>
                <input type="text" name="company" required maxLength={200} className={inputClass} />
              </Field>
              <Field color={C} label="お名前" required>
                <input type="text" name="name" required maxLength={200} className={inputClass} />
              </Field>
              <Field color={C} label="メールアドレス" required>
                <input type="email" name="email" required maxLength={200} className={inputClass} />
              </Field>
              <Field color={C} label="電話番号" required>
                <input type="tel" name="tel" required autoComplete="tel" maxLength={200} className={inputClass} />
              </Field>
              <Field color={C} label="利用を検討している人数" required>
                <select name="seats" required defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    選択してください
                  </option>
                  <option>1名</option>
                  <option>2〜5名</option>
                  <option>6〜10名</option>
                  <option>11名以上</option>
                </select>
              </Field>
            </div>

            <CheckboxGroup legend="今の候補者の管理方法" name="current" options={CURRENT_TOOLS} color={C} />

            <FieldGroup color={C} legend="デモの希望日時" note="（ご希望の方のみ・3候補ほどご記入ください）">
              {SCHEDULE_SLOTS.map((s) => (
                <label key={s.name} className="flex items-center gap-3">
                  <span className="w-16 shrink-0 text-sm text-gray-600">{s.label}</span>
                  <input type="text" name={s.name} maxLength={200} placeholder={s.placeholder} className={inputClass} />
                </label>
              ))}
            </FieldGroup>

            <Field color={C} label="ご質問・ご相談内容">
              <textarea name="message" rows={5} maxLength={2000} className={inputClass} />
            </Field>

            <PrivacyCheck color={C} />
          </InquiryForm>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
