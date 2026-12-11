import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader, SiteFooter } from "../_components/SiteHeader";
import { CheckboxGroup, Field, FieldGroup, PrivacyCheck, formTheme } from "../_components/form";
import { InquiryForm } from "../_components/InquiryForm";
import { CONTACT_EMAIL, baseOpenGraph } from "../_lib/site";

export const metadata: Metadata = {
  title: "Folia｜転職エージェントのための候補者管理｜株式会社kanata",
  description:
    "Folia は、面談を録音するだけで議事録から履歴書・職務経歴書・推薦文まで下書きする、転職エージェントのための候補者管理ツールです。中小・ひとりCAに、ちょうどいい。",
  alternates: { canonical: "/folia" },
  openGraph: {
    ...baseOpenGraph,
    title: "Folia｜転職エージェントのための候補者管理",
    description: "面談を録音するだけで、議事録から履歴書・職務経歴書・推薦文まで下書き。転職エージェントのための候補者管理ツールです。",
    url: "/folia",
  },
};

const MAIL_HREF = `mailto:${CONTACT_EMAIL}?subject=` + encodeURIComponent("Folia について");

const C = "sky" as const;
const inputClass = formTheme[C].input;
const CURRENT_TOOLS = ["Excel", "スプレッドシート", "他の管理ツール", "紙・メモ", "その他"];

function SectionTitle({ en, ja, lead }: { en: string; ja: string; lead?: React.ReactNode }) {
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
      14日間 無料で試してみる
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </a>
  );
}

function Shot({ src, alt, caption, w, h }: { src: string; alt: string; caption?: string; w: number; h: number }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
        <Image
          src={src}
          alt={alt}
          width={w}
          height={h}
          sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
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

const ABOUT = [
  { tag: "書類の玄関", title: "録音 → 議事録 → 書類が自動", body: "面談を録音するだけで、履歴書・職務経歴書・推薦文の下書きが出来上がる。" },
  { tag: "シンプルCRM", title: "候補者を、1画面で管理", body: "選考状況・応募・タスクを一覧で。Excelの散らかりから卒業。" },
  { tag: "使うほど賢く", title: "データが、あなたの武器に", body: "使うほど書類の質と求人提案の精度が上がっていく。" },
];

const PROBLEMS = [
  { title: "書類作成に時間", body: "履歴書・職経・推薦文で1案件15〜20分。面談より事務作業に追われる。" },
  { title: "情報が散らばる", body: "スプレッドシート・メール・LINE。どれが最新か分からない。" },
  { title: "個人情報が不安", body: "候補者の経歴・連絡先を、安心して置ける場所がない。" },
  { title: "多重応募が追えない", body: "1人が10〜15社に応募。面接日程や合否が一覧で見えない。" },
  { title: "連絡・タスク漏れ", body: "応募忘れ・数ヶ月後の再連絡忘れ。抜けると信頼を失う。" },
  { title: "素材が集まらない", body: "写真や情報が候補者から返ってこず、そのまま離脱。" },
];

const FLOW = ["面談を録音", "AIが議事録", "プロフィール反映", "履歴書・職経・推薦文"];

const SECURITY = [
  "候補者の経歴・連絡先を、安全な環境で一元管理",
  "フォーム送信・AI生成・録音が失敗しても、データを失わずやり直せる",
  "共有ページは会員登録なし＝候補者に余計な情報を持たせない",
  "録音音声は一定期間で自動削除（議事録テキストは保持）",
];

const PLANS = [
  { label: "1席あたり（税込）", value: "9,800", unit: "円/月", note: "1席から始められます。", highlight: true },
  { label: "まずは試す", value: "14", unit: "日 無料", note: "使ってから決められます。", highlight: false },
  { label: "年額なら", value: "2", unit: "ヶ月分お得", note: "年間契約で実質10ヶ月分。", highlight: false },
];

/** デモの希望日時（第1〜第3希望） */
const SCHEDULE_SLOTS = [
  { name: "schedule1", label: "第1希望", placeholder: "例：12月15日 14:00〜" },
  { name: "schedule2", label: "第2希望", placeholder: "例：12月16日 10:00〜" },
  { name: "schedule3", label: "第3希望", placeholder: "例：12月17日 午後ならいつでも" },
];

const STEPS = ["申し込み", "アカウント発行", "面談を録音 or 入力", "書類が完成・管理開始"];

const COMPARE = [
  { name: "大手向けツール", tag: "高機能", body: "多機能だが重く・高く、中小には過剰。使いこなす前に挫折しがち。", ours: false },
  { name: "Excel・スプレッドシート", tag: "手軽・無料", body: "安いが壊れる・散らばる・毎回手作業。管理は結局回らない。", ours: false },
  { name: "Folia", tag: "ちょうどいい", body: "書類もCRMも一つで、毎日使える軽さと価格。書類を入口に、そのまま候補者管理へ。", ours: true },
];

export default function FoliaPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <SiteHeader />

      {/* ===== ファーストビュー ===== */}
      <section className="relative pt-16 bg-sky-50 text-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#bae6fd_0%,_transparent_60%)] opacity-70" />
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-20">
          <div className="max-w-3xl">
            <p className="text-sm tracking-[0.3em] text-sky-700 mb-6">Folia / For Recruiting Agents</p>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-8">
              面談に集中する。
              <br />
              <span className="text-sky-700">
                <span className="inline-block">書類は、</span>
                <span className="inline-block">Folia が書く。</span>
              </span>
            </h1>
            <p className="max-w-2xl text-base md:text-lg text-gray-600 leading-relaxed mb-10">
              転職エージェントのための、候補者管理プラットフォーム。
              <br />
              面談を録音するだけで、議事録から履歴書・職務経歴書・推薦文まで下書きします。
            </p>
            <CtaButton dark />
            <p className="mt-4 text-xs text-gray-500">画面を見ながらのオンラインデモもご用意しています。</p>
          </div>
          <div className="mt-14 overflow-hidden rounded-2xl border border-sky-100 shadow-2xl">
            <Image
              src="/folia/shot-dashboard.png"
              alt="Folia のダッシュボード画面。担当候補者数・進行中の選考・選考パイプラインが1画面に表示されている"
              width={2932}
              height={1464}
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="w-full h-auto"
              preload
            />
          </div>
        </div>
      </section>

      {/* ===== Foliaとは ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            en="About"
            ja="面談を、そのまま“成果”に変える候補者管理ツール"
            lead={
              <>
                高機能な大手向けツールでも、Excelでもない。
                <br className="hidden md:block" />
                中小・ひとりCAに、ちょうどいい。
              </>
            }
          />
          <div className="grid md:grid-cols-3 gap-8">
            {ABOUT.map((a) => (
              <div key={a.tag} className="rounded-2xl border border-gray-100 p-8">
                <p className="mb-3 inline-block rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700">{a.tag}</p>
                <h3 className="mb-3 text-lg font-bold text-gray-900">{a.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== お悩み ===== */}
      <section className="py-24 bg-sky-50/60">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Problems" ja="候補者対応、ぜんぶ一人で抱えていませんか" />
          <div className="grid md:grid-cols-3 gap-4">
            {PROBLEMS.map((p) => (
              <div key={p.title} className="rounded-2xl border border-gray-100 bg-white p-6">
                <h3 className="mb-2 font-bold text-gray-900">{p.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Before / After ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Before / After" ja="事務作業を減らし、“人と話す時間”を増やす" />
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-sky-50/60 p-8">
              <p className="mb-5 text-sm font-bold text-gray-500">Before ｜ いま</p>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>・面談メモを退勤前にまとめて転記</li>
                <li>・書類は1案件 15〜20分の手作業</li>
                <li>・Excelが壊れる・最新が分からない</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-8">
              <p className="mb-5 text-sm font-bold text-sky-700">After ｜ Folia</p>
              <ul className="space-y-3">
                <Check>録音すれば議事録も書類も<strong>自動</strong></Check>
                <Check>書類は<strong>約5分</strong>で提出できる下書きに</Check>
                <Check>候補者も選考も<strong>1画面</strong>で一元管理</Check>
              </ul>
            </div>
          </div>
          <p className="mt-10 text-center text-gray-700">
            書類の速さは“入口”。本当の価値は、<strong className="text-sky-700">毎日ここで候補者を動かせる</strong>こと。
          </p>
        </div>
      </section>

      {/* ===== 機能① 録音 → 書類 ===== */}
      <section className="py-24 bg-sky-50/60">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Feature 01" ja="面談を録音するだけ。書類は、AIが書く。" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <ol className="mb-8 flex flex-wrap items-center gap-2 text-sm font-bold text-gray-900">
                {FLOW.map((f, i) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="rounded-full bg-white border border-gray-200 px-4 py-2">{f}</span>
                    {i < FLOW.length - 1 && <span className="text-sky-500">→</span>}
                  </li>
                ))}
              </ol>
              <div className="mb-6 flex flex-wrap items-end gap-x-6 gap-y-2 rounded-2xl bg-white p-6 border border-gray-100">
                <div>
                  <p className="text-xs text-gray-500 mb-1">これまで</p>
                  <p className="text-3xl font-bold text-gray-500">15〜20<span className="text-base font-medium">分</span></p>
                </div>
                <span className="mb-2 text-sky-500">→</span>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Folia</p>
                  <p className="text-3xl font-bold text-sky-700">5<span className="text-base font-medium">分</span></p>
                </div>
                <p className="mb-1 text-xs text-gray-500">書類作成の所要時間（目安）</p>
              </div>
              <p className="text-sm leading-relaxed text-gray-600">
                議事録が無くても、候補者の強みを手入力するだけでも生成OK。あなたの過去の推薦文を学び、文体・提出フォーマットに寄せていきます。
              </p>
            </div>
            <Shot src="/folia/shot-recording.png" alt="面談録音から議事録が生成される画面" caption="面談録音 → 議事録" w={2928} h={1452} />
          </div>
        </div>
      </section>

      {/* ===== 機能② CRM ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Feature 02" ja="担当も、チーム全体も、1画面で見渡せる" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <ul className="space-y-4">
              <Check>候補者・選考状況を一覧で把握</Check>
              <Check>選考パイプラインで進捗が一目</Check>
              <Check>状態の更新はワンクリック</Check>
              <Check>「自分の担当」と「チーム全体」を切替表示</Check>
            </ul>
            <Shot src="/folia/shot-pipeline.png" alt="選考パイプライン画面。候補者の選考ステージが一覧で表示されている" caption="選考パイプライン" w={2930} h={1446} />
          </div>
        </div>
      </section>

      {/* ===== 機能③ 共有ページ ===== */}
      <section className="py-24 bg-sky-50/60">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            en="Feature 03"
            ja="会員登録なしで開ける、候補者専用ページ"
            lead="「登録してください」で失っていた候補者を、取りこぼさない。"
          />
          <div className="grid md:grid-cols-3 gap-12 items-center">
            <ul className="space-y-4 md:col-span-2">
              <Check>登録不要のURLで、1クリックで開ける</Check>
              <Check>選考状況・面接案内を候補者に見える化</Check>
              <Check>登録の手間で離脱させない＝素材の回収率UP</Check>
              <Check>フォームからそのまま候補者情報を取り込み</Check>
            </ul>
            <div className="mx-auto w-full max-w-[260px]">
              <Shot src="/folia/shot-share.png" alt="候補者専用の共有ページ。選考状況と面接案内が表示されている" w={720} h={1581} />
            </div>
          </div>
        </div>
      </section>

      {/* ===== 機能④ 応募・タスク ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Feature 04" ja="「抜け漏れ」を、仕組みで防ぐ" />
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-gray-100 p-8">
              <h3 className="mb-3 text-lg font-bold text-gray-900">多重応募を1画面で</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                1人が複数社に応募しても、応募状況・面接日程・合否を並べて表示。重複や日程の重なりに気づける。
              </p>
            </div>
            <div className="rounded-2xl border border-gray-100 p-8">
              <h3 className="mb-3 text-lg font-bold text-gray-900">議事録から自動タスク</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                AIが議事録から「次にやること」を抽出し、タスクとリマインダーを自動生成。応募忘れ・再連絡忘れを防ぐ。
              </p>
            </div>
          </div>
          <p className="mt-10 text-center text-gray-700">
            やることが、頭の中ではなく<strong className="text-sky-700">Folia の中</strong>に貯まっていく。
          </p>
        </div>
      </section>

      {/* ===== 使うほど賢く ===== */}
      <section className="py-24 bg-gray-950 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-sm tracking-[0.3em] text-sky-300 uppercase mb-3">Data</p>
          <h2 className="mb-12 text-3xl md:text-4xl font-bold leading-snug">あなたの成約データが、次の成約を助ける</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <h3 className="mb-3 text-lg font-bold">“通る書類”に近づく</h3>
              <p className="text-sm leading-relaxed text-gray-300">過去の書類・成約の蓄積を学び、企業に刺さる書き方へ。使うほど手直しが減る。</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <h3 className="mb-3 text-lg font-bold">“当たる”求人提案</h3>
              <p className="text-sm leading-relaxed text-gray-300">候補者の文脈が溜まるほど、「この人にはこの求人」の精度が上がる。</p>
            </div>
          </div>
          <p className="mt-10 text-gray-300">データはあなたの資産。続けるほど、手放せない道具になります。</p>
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

      {/* ===== 料金 ===== */}
      <section className="py-24 bg-sky-50/60">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Price" ja="使う人数ぶんだけ。シンプルな席課金。" />
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((p) => (
              <div
                key={p.label}
                className={`rounded-2xl bg-white p-8 ${p.highlight ? "border-2 border-sky-500" : "border border-gray-100"}`}
              >
                <p className="text-sm text-gray-500">{p.label}</p>
                <p className="mt-2 text-4xl font-bold text-gray-900">
                  {p.value}
                  <span className="ml-1 whitespace-nowrap text-base font-medium text-gray-500">{p.unit}</span>
                </p>
                <p className="mt-3 text-sm text-gray-500">{p.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-gray-500">
            追加は1席ずつ。<strong className="text-gray-900">小さく始めて、必要なぶんだけ広げられます。</strong>
          </p>
        </div>
      </section>

      {/* ===== 導入の流れ ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Flow" ja="初日から、書類が1枚出せる" />
          <ol className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {STEPS.map((s, i) => (
              <li key={s} className="rounded-2xl bg-sky-50/60 p-5 text-center">
                <p className="mb-2 text-xs font-bold text-sky-700">STEP {i + 1}</p>
                <p className="text-sm font-bold text-gray-900">{s}</p>
              </li>
            ))}
          </ol>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-gray-100 p-8">
              <h3 className="mb-3 font-bold text-gray-900">かんたん、すぐ</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                専門知識は不要。登録から24時間以内に、最初の書類が1枚出せることを目指します。
              </p>
            </div>
            <div className="rounded-2xl border border-gray-100 p-8">
              <h3 className="mb-3 font-bold text-gray-900">Excelやスプレッドシートから引っ越しOK</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                今お使いのExcelやスプレッドシートの候補者データも取り込めます。ゼロからやり直す必要はありません。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== なぜFolia ===== */}
      <section className="py-24 bg-sky-50/60">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            en="Why Folia"
            ja="中小・ひとりCAに、ちょうどいい"
            lead="「重くて高い」でも「壊れるExcel」でもない、第三の選択肢。"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {COMPARE.map((c) => (
              <div
                key={c.name}
                className={`rounded-2xl p-8 ${c.ours ? "bg-gray-900 text-white" : "bg-white border border-gray-100"}`}
              >
                <p className={`mb-1 text-xs font-bold ${c.ours ? "text-sky-300" : "text-gray-500"}`}>{c.tag}</p>
                <h3 className={`mb-3 text-lg font-bold ${c.ours ? "text-white" : "text-gray-900"}`}>{c.name}</h3>
                <p className={`text-sm leading-relaxed ${c.ours ? "text-gray-300" : "text-gray-600"}`}>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="mb-6 text-3xl md:text-4xl font-bold leading-snug text-gray-900">
            面談を1本録音するだけで、
            <br />
            <span className="text-sky-700">Folia の価値</span>が分かります。
          </h2>
          <p className="mb-10 text-gray-600 leading-relaxed">
            書類を入口に、候補者を毎日ここで動かす。中小・ひとりCAのための候補者管理。14日間の無料トライアルをご用意しています。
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
      <section id="form" className="py-24 bg-sky-50/60 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            en="Contact"
            ja="無料トライアル・デモのお申し込み"
            lead="内容を確認のうえ、担当者から14日間の無料トライアルのご案内をお送りします。画面を見ながらの説明をご希望の方には、オンラインでデモも行います。"
          />

          <InquiryForm kind="folia" color={C} className="relative max-w-2xl space-y-6 rounded-2xl border border-gray-100 bg-white p-8 md:p-10">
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
                  <input
                    type="text"
                    name={s.name}
                    maxLength={200}
                    placeholder={s.placeholder}
                    className={inputClass}
                  />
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
