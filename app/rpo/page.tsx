import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "../_components/SiteHeader";

// 下書き中は検索エンジンに載せない。公開時に robots を外す。
export const metadata: Metadata = {
  title: "採用代行（RPO）・スカウト代行｜中小企業の採用を支援｜株式会社kanata（横浜）",
  description:
    "横浜の株式会社kanataの採用代行（RPO）。求人票の作成、媒体運用、スカウト送信、応募者対応まで、1つの業務からお任せいただけます。首都圏中心、オンラインで全国に対応します。",
  robots: { index: false, follow: false },
};

/** 未決の項目。黄色く表示して、埋め忘れに気づけるようにする */
function Tbd({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded bg-amber-100 px-1.5 text-amber-800 font-medium">
      ［{children}］
    </span>
  );
}

function SectionTitle({ en, ja }: { en: string; ja: string }) {
  return (
    <div className="mb-12">
      <p className="text-sm tracking-[0.3em] text-blue-500 uppercase mb-3">{en}</p>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{ja}</h2>
    </div>
  );
}

function CtaButton({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href="#form"
      className={`inline-flex items-center gap-2 px-8 py-3 rounded-full font-medium transition-colors ${
        dark ? "bg-blue-500 hover:bg-blue-400 text-white" : "bg-gray-900 hover:bg-gray-800 text-white"
      }`}
    >
      まずは相談する
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </a>
  );
}

const PAINS = [
  "経営者や現場の社員が採用業務を兼務していて、本業に集中できない",
  "求人を出しても応募が集まらない。どの媒体やスカウトを使えばよいかわからない",
  "返信や日程調整が遅れて、選考の途中で辞退されてしまう",
  "紹介手数料や広告費がかさみ、採用コストが増え続けている",
];

const REASONS = [
  {
    title: "求職者の視点を、採用に活かします",
    body: "kanataは転職支援事業も手がけています。求職者が何を見て応募し、何をきっかけに辞退するのか。その知見を、求人票やスカウトの文面づくりに活かします。",
  },
  {
    title: "代表が直接担当。小さく、すぐに始められます",
    body: "共同代表が担当者として直接やりとりし、ご要望をすばやく反映します。1つの業務からご依頼いただけ、最短2週間で稼働を始められます。",
  },
  {
    title: "IT・Web、営業職、サービス職の採用を中心に支援",
    body: "エンジニア・Web職、営業・カスタマーサクセス、販売・接客・サービス職の採用を中心にお手伝いします。",
  },
];

const MAIN_SERVICES = [
  "求人票の作成・改善",
  "求人媒体の選定・運用",
  "スカウトメールの送信",
  "応募者対応・日程調整",
  "書類選考の代行",
];

const CONSULT_SERVICES = [
  "採用戦略・計画の立案",
  "一次面接の代行",
  "内定者フォロー",
  "採用データの分析・レポート",
];

const OUT_OF_SCOPE = ["合否の最終判断", "労働条件の交渉・決定", "雇用契約の締結・入社手続き"];

const STEPS = ["お問い合わせ", "ヒアリング", "ご提案・お見積り", "ご契約", "キックオフ", "稼働開始"];

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: "最低契約期間はありますか？",
    a: "3か月からのご契約をお願いしています。",
  },
  {
    q: "一部の業務だけ依頼することはできますか？",
    a: "はい、1つの業務からご依頼いただけます。スカウト送信だけ、日程調整だけといったご依頼も可能です。",
  },
  {
    q: "自社で使っている求人媒体・スカウトサービスをそのまま使えますか？媒体費は別ですか？",
    a: "はい、今お使いの媒体をそのまま活用できます。貴社に合う新しい媒体のご提案も可能です。媒体費は弊社の料金には含まれず、貴社から媒体へ直接お支払いいただきます。",
  },
  {
    q: "人材紹介（転職エージェント）とは何が違いますか？",
    a: "採用代行（RPO）は、貴社の採用担当の代わりに採用業務を行うサービスで、料金は月額固定です。人材紹介は、条件に合う候補者をご紹介するサービスで、一般的には採用が決まったときに費用が発生します。kanataは両方を手がけているため、貴社の採用人数や状況に合わせて、どちらが合うかをご提案します。",
  },
  {
    q: "応募者の個人情報や社内の情報は、どのように扱いますか？",
    a: (
      <>
        ご契約時に秘密保持契約を結びます。また、社内ルールにもとづいて情報を管理します。
        <Tbd>社内ルールの具体的な内容</Tbd>
      </>
    ),
  },
];

const TASK_OPTIONS = ["求人票", "媒体運用", "スカウト", "応募者対応・日程調整", "書類選考", "その他"];

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
        {label}
        <span
          className={`rounded px-1.5 py-0.5 text-[10px] ${
            required ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-600"
          }`}
        >
          {required ? "必須" : "任意"}
        </span>
      </span>
      {children}
    </label>
  );
}

export default function RpoPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <SiteHeader />

      {/* 下書き表示（公開時に削除） */}
      <div className="fixed bottom-4 left-4 z-50 rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-white shadow-lg">
        下書き：黄色の［ ］は未決事項
      </div>

      {/* ===== 1. ファーストビュー ===== */}
      <section className="relative pt-16 bg-gray-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#1e3a5f_0%,_transparent_60%)] opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#0f2027_0%,_transparent_70%)]" />
        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32">
          <p className="text-sm tracking-[0.3em] text-blue-300 mb-6">
            採用代行（RPO） / Recruitment Process Outsourcing
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-8">
            採用の「手が回らない」を、
            <br />
            <span className="text-blue-400">必要な分だけ任せる。</span>
          </h1>
          <p className="text-base md:text-lg text-gray-300 max-w-2xl leading-relaxed mb-10">
            求人票の作成から、媒体運用、スカウト送信、応募者対応まで。人事の手が足りない企業に代わって、採用業務をお引き受けします。最短2週間で稼働を始められます。
          </p>
          <CtaButton dark />
        </div>
      </section>

      {/* ===== 2. お悩み ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Problems" ja="こんなお悩みありませんか？" />
          <ul className="grid md:grid-cols-2 gap-4">
            {PAINS.map((pain) => (
              <li
                key={pain}
                className="flex gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-6 text-gray-700 leading-relaxed"
              >
                <svg className="mt-0.5 h-5 w-5 flex-none text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {pain}
              </li>
            ))}
          </ul>
          <p className="mt-10 text-center text-lg font-bold text-gray-900">
            その採用業務、<span className="text-blue-500">kanata</span>にお任せください。
          </p>
        </div>
      </section>

      {/* ===== 3. 選ばれる理由 ===== */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Strengths" ja="kanataが選ばれる理由" />
          <div className="grid md:grid-cols-3 gap-8">
            {REASONS.map((r, i) => (
              <div key={r.title} className="rounded-2xl border border-gray-100 bg-white p-8">
                <p className="mb-4 text-3xl font-bold text-blue-500">0{i + 1}</p>
                <h3 className="mb-3 text-lg font-bold text-gray-900">{r.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 4. 担当者紹介 ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Member" ja="担当者紹介" />
          <div className="max-w-3xl rounded-2xl border border-gray-100 p-8 md:p-10">
            <p className="text-sm text-gray-500 mb-1">共同代表 / 採用代行 担当</p>
            <p className="text-2xl font-bold text-gray-900 mb-6">入交 拓馬</p>
            <p className="text-sm leading-relaxed text-gray-600">
              前職では、<Tbd>前職の業務内容（入交さんが最終確認）</Tbd>
              に携わる。その後、株式会社kanataを共同で設立し、採用代行事業を担当。
            </p>
          </div>
        </div>
      </section>

      {/* ===== 5. サービス内容 ===== */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Services" ja="サービス内容" />
          <div className="grid md:grid-cols-5 gap-4 mb-12">
            {MAIN_SERVICES.map((s) => (
              <div
                key={s}
                className="rounded-2xl border border-blue-100 bg-white p-6 text-center text-sm font-bold text-gray-900"
              >
                {s}
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-gray-100 bg-white p-8">
              <h3 className="mb-4 font-bold text-gray-900">このような業務もご相談ください</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {CONSULT_SERVICES.map((s) => (
                  <li key={s}>・{s}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-8">
              <h3 className="mb-4 font-bold text-gray-900">貴社にて行っていただく業務</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {OUT_OF_SCOPE.map((s) => (
                  <li key={s}>・{s}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-gray-400">
                採用の最終的なご判断は、貴社にお任せしています。
              </p>
            </div>
          </div>

          <div className="mt-12">
            <CtaButton />
          </div>
        </div>
      </section>

      {/* ===== 6. 導入の流れ ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Flow" ja="導入の流れ" />
          <ol className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-10">
            {STEPS.map((step, i) => (
              <li key={step} className="rounded-2xl bg-gray-50 p-5 text-center">
                <p className="mb-2 text-xs font-bold text-blue-500">STEP {i + 1}</p>
                <p className="text-sm font-bold text-gray-900">{step}</p>
              </li>
            ))}
          </ol>
          <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-gray-600">
            <p>お問い合わせから最短2週間で稼働を始められます（貴社の状況によって変わります）。</p>
            <p>
              稼働中は、応募数・面接数・辞退数などを<Tbd>週次 or 月次</Tbd>
              のレポートで共有するほか、Slack・Chatworkなど貴社がお使いのチャットツールで随時ご連絡します。
            </p>
          </div>
        </div>
      </section>

      {/* ===== 7. 料金 ===== */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Price" ja="料金" />
          <div className="max-w-3xl rounded-2xl border border-gray-100 bg-white p-8 md:p-10">
            <div className="flex flex-wrap items-end gap-x-6 gap-y-4 mb-8">
              <div>
                <p className="text-xs text-gray-500 mb-1">初期費用</p>
                <p className="text-2xl font-bold">
                  <Tbd>◯万円</Tbd>
                </p>
              </div>
              <p className="text-2xl font-bold text-gray-300">＋</p>
              <div>
                <p className="text-xs text-gray-500 mb-1">月額</p>
                <p className="text-2xl font-bold">
                  <Tbd>◯万円</Tbd>〜
                </p>
              </div>
              <p className="text-sm text-gray-500">
                （<Tbd>税込 or 税別</Tbd>）
              </p>
            </div>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>・ご依頼の業務範囲に応じてお見積りします</li>
              <li>・最低契約期間：3か月</li>
              <li>・求人媒体の費用は別途、貴社から媒体へ直接お支払いいただきます</li>
            </ul>
          </div>
          <div className="mt-12">
            <CtaButton />
          </div>
        </div>
      </section>

      {/* ===== 8. よくある質問 ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="FAQ" ja="よくある質問" />
          <div className="max-w-3xl divide-y divide-gray-100 border-y border-gray-100">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-bold text-gray-900">
                  <span>
                    <span className="mr-2 text-blue-500">Q.</span>
                    {f.q}
                  </span>
                  <span className="text-gray-400 transition-transform group-open:rotate-45">＋</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 9. お問い合わせフォーム ===== */}
      <section id="form" className="py-24 bg-gray-50 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Contact" ja="お問い合わせ" />
          <p className="mb-10 max-w-2xl leading-relaxed text-gray-600">
            採用のお悩みや、任せたい業務についてお気軽にご相談ください。内容を確認のうえ、担当者からご連絡します。
          </p>

          {/* 送信先・自動返信・迷惑送信対策が未決のため、送信機能は未実装 */}
          <form className="max-w-2xl space-y-6 rounded-2xl border border-gray-100 bg-white p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-6">
              <Field label="会社名" required>
                <input type="text" name="company" required className={inputClass} />
              </Field>
              <Field label="お名前" required>
                <input type="text" name="name" required className={inputClass} />
              </Field>
              <Field label="役職" required>
                <input type="text" name="title" required className={inputClass} />
              </Field>
              <Field label="メールアドレス" required>
                <input type="email" name="email" required className={inputClass} />
              </Field>
              <Field label="従業員数" required>
                <select name="employees" required defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    選択してください
                  </option>
                  <option>〜50名</option>
                  <option>50〜300名</option>
                  <option>300名以上</option>
                </select>
              </Field>
              <Field label="電話番号">
                <input type="tel" name="tel" className={inputClass} />
              </Field>
            </div>

            <fieldset>
              <legend className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                依頼を検討している業務
                <span className="rounded bg-blue-500 px-1.5 py-0.5 text-[10px] text-white">必須</span>
                <span className="text-xs text-gray-400">（複数選択可）</span>
              </legend>
              <div className="flex flex-wrap gap-3">
                {TASK_OPTIONS.map((t) => (
                  <label
                    key={t}
                    className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm text-gray-700"
                  >
                    <input type="checkbox" name="tasks" value={t} className="accent-blue-500" />
                    {t}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid md:grid-cols-2 gap-6">
              <Field label="採用したい職種・人数">
                <input type="text" name="positions" className={inputClass} />
              </Field>
              <Field label="希望の開始時期">
                <input type="text" name="start" placeholder="例：2027年4月ごろ" className={inputClass} />
              </Field>
            </div>

            <Field label="ご相談内容" required>
              <textarea name="message" required rows={5} className={inputClass} />
            </Field>

            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" name="privacy" required className="accent-blue-500" />
              <span>
                <Tbd>プライバシーポリシー（ページ未作成）</Tbd>に同意する
              </span>
            </label>

            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed rounded-full bg-gray-300 px-8 py-4 font-medium text-white"
            >
              送信する（送信機能は準備中）
            </button>
          </form>

          <p className="mt-6 text-sm text-gray-500">
            メールでのお問い合わせ：
            <a href="mailto:info@kanata.careers" className="text-blue-500 hover:underline">
              info@kanata.careers
            </a>
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
