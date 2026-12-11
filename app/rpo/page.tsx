import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "../_components/SiteHeader";
import { CheckboxGroup, Field, PrivacyCheck, formTheme } from "../_components/form";
import { InquiryForm } from "../_components/InquiryForm";
import { CONTACT_EMAIL, baseOpenGraph } from "../_lib/site";

export const metadata: Metadata = {
  title: "採用代行（RPO）・スカウト代行｜中小企業の採用を支援｜株式会社kanata（横浜）",
  description:
    "横浜の株式会社kanataの採用代行（RPO）。求人票の作成、媒体運用、スカウト送信、応募者対応まで、1つの業務からお任せいただけます。首都圏中心、オンラインで全国に対応します。",
  alternates: { canonical: "/rpo" },
  openGraph: {
    ...baseOpenGraph,
    title: "採用代行（RPO）｜株式会社kanata",
    description: "求人票の作成から媒体運用、スカウト送信、応募者対応まで。人事の手が足りない企業の採用業務を、必要な分だけお引き受けします。",
    url: "/rpo",
  },
};

function SectionTitle({ en, ja }: { en: string; ja: string }) {
  return (
    <div className="mb-12">
      <p className="text-sm tracking-[0.3em] text-emerald-700 uppercase mb-3">{en}</p>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{ja}</h2>
    </div>
  );
}

function CtaButton({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href="#form"
      className={`inline-flex items-center gap-2 px-8 py-3 rounded-full font-medium transition-colors ${
        dark ? "bg-emerald-700 hover:bg-emerald-600 text-white" : "bg-gray-900 hover:bg-gray-800 text-white"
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
    title: "担当者は最初から最後まで同じ。1つの業務から始められます",
    body: "ご相談から運用まで、同じ採用コンサルタントが一貫して担当します。担当者の引き継ぎや社内の確認待ちがないため、ご要望をすばやく反映できます。求人票の作成だけ、スカウト送信だけといった1つの業務からご依頼いただけ、最短2週間で稼働を始められます。",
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
    a: "採用代行（RPO）は、貴社の採用担当の代わりに採用業務を行うサービスで、料金は月額固定です。人材紹介は、条件に合う候補者をご紹介するサービスで、一般的には採用が決まったときに費用が発生します。採用したい人数や社内の体制によって向き不向きがあるため、ご相談の際に貴社の状況をうかがいながら一緒に整理します。",
  },
  {
    q: "応募者の個人情報や社内の情報は、どのように扱いますか？",
    a: (
      <>
        ご契約時に秘密保持契約を結びます。そのうえで、次の決まりで情報を管理しています。
        <span className="mt-2 block">
          ・応募者の情報を見られるのは、貴社を担当するメンバーだけに限ります。
          <br />
          ・貴社の採用管理システムや媒体の管理画面、弊社が管理するクラウドの中だけで扱い、個人のパソコンやスマートフォンには保存しません。
          <br />
          ・使うツールには、2段階認証などの安全対策を設定します。
          <br />
          ・ご契約の終了後は、お預かりした情報を返却または削除します。
        </span>
        <span className="mt-2 block">
          個人情報の扱い全体は、
          <Link href="/privacy" className="underline hover:text-emerald-700">
            プライバシーポリシー
          </Link>
          に沿って行います。
        </span>
      </>
    ),
  },
];

const TASK_OPTIONS = ["求人票", "媒体運用", "スカウト", "応募者対応・日程調整", "書類選考", "その他"];

const C = "emerald" as const;
const inputClass = formTheme[C].input;

export default function RpoPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <SiteHeader />

      {/* ===== 1. ファーストビュー ===== */}
      <section className="relative pt-16 bg-emerald-50 text-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#a7f3d0_0%,_transparent_60%)] opacity-60" />
        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32">
          <p className="text-sm tracking-[0.3em] text-emerald-700 mb-6">
            採用代行（RPO） / Recruitment Process Outsourcing
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-8">
            採用の「手が回らない」を、
            <br />
            <span className="text-emerald-700">必要な分だけ任せる。</span>
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl leading-relaxed mb-10">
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
                className="flex gap-4 rounded-2xl border border-gray-100 bg-emerald-50/60 p-6 text-gray-700 leading-relaxed"
              >
                <svg className="mt-0.5 h-5 w-5 flex-none text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {pain}
              </li>
            ))}
          </ul>
          <p className="mt-10 text-center text-lg font-bold text-gray-900">
            その採用業務、<span className="text-emerald-700">kanata</span>にお任せください。
          </p>
        </div>
      </section>

      {/* ===== 3. 選ばれる理由 ===== */}
      <section className="py-24 bg-emerald-50/60">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Strengths" ja="kanataが選ばれる理由" />
          <div className="grid md:grid-cols-3 gap-8">
            {REASONS.map((r, i) => (
              <div key={r.title} className="rounded-2xl border border-gray-100 bg-white p-8">
                <p className="mb-4 text-3xl font-bold text-emerald-700">0{i + 1}</p>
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
          <div className="max-w-4xl rounded-2xl border border-gray-100 p-8 md:grid md:grid-cols-[200px_1fr] md:gap-10 md:p-10">
            <div className="relative mb-6 aspect-square w-40 max-w-full overflow-hidden rounded-xl md:mb-0 md:w-full">
              <Image src="/about/irimajiri.webp" alt="入交 拓馬" fill sizes="(min-width: 768px) 200px, 160px" className="object-cover" />
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">共同創業者 兼 取締役COO / 採用コンサルタント</p>
              <p className="text-2xl font-bold text-gray-900 mb-6">入交 拓馬</p>
              <div className="space-y-3 text-sm leading-relaxed text-gray-600">
                <p>1997年生まれ。神奈川県横須賀市出身。神奈川大学を卒業後、株式会社LEOCに入社し、フードサービス事業に従事。</p>
                <p>
                  その後、株式会社オノデラユーザーランで外国人材の紹介に携わり、フリー株式会社ではSaaS事業に従事。さらに、会社クチコミサイトを運営するオープンワーク株式会社で、SaaSと人材をかけ合わせた事業を担当。
                </p>
                <p>現場、人材紹介、SaaSと幅広い経験を活かし、株式会社kanataを共同創業。採用代行事業を担当。</p>
                <p className="font-medium text-gray-800">「人材紹介や採用代行の経験を活かし、企業と候補者の架け橋になります。」</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 5. サービス内容 ===== */}
      <section className="py-24 bg-emerald-50/60">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Services" ja="サービス内容" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            {MAIN_SERVICES.map((s) => (
              <div
                key={s}
                className="rounded-2xl border border-emerald-100 bg-white p-6 text-center text-sm font-bold text-gray-900"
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
              <p className="mt-4 text-xs text-gray-500">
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
          <ol className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
            {STEPS.map((step, i) => (
              <li key={step} className="rounded-2xl bg-emerald-50/60 p-5 text-center">
                <p className="mb-2 text-xs font-bold text-emerald-700">STEP {i + 1}</p>
                <p className="text-sm font-bold text-gray-900">{step}</p>
              </li>
            ))}
          </ol>
          <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-gray-600">
            <p>お問い合わせから最短2週間で稼働を始められます（貴社の状況によって変わります）。</p>
            <p>
              稼働中は、応募数・面接数・辞退数などを月次のレポートで共有するほか、Slack・Chatworkなど貴社がお使いのチャットツールで随時ご連絡します。
            </p>
          </div>
        </div>
      </section>

      {/* ===== 7. 料金 ===== */}
      <section className="py-24 bg-emerald-50/60">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Price" ja="料金" />
          <div className="max-w-3xl rounded-2xl border border-gray-100 bg-white p-8 md:p-10">
            <div className="flex flex-wrap items-end gap-x-6 gap-y-4 mb-8">
              <div>
                <p className="text-xs text-gray-500 mb-1">初期費用</p>
                <p className="text-2xl font-bold">無料</p>
              </div>
              <p className="text-2xl font-bold text-gray-300">＋</p>
              <div>
                <p className="text-xs text-gray-500 mb-1">月額</p>
                <p className="text-2xl font-bold">5万円〜</p>
              </div>
              <p className="text-sm text-gray-500">（税別）</p>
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
                    <span className="mr-2 text-emerald-700">Q.</span>
                    {f.q}
                  </span>
                  <span aria-hidden="true" className="text-gray-500 transition-transform group-open:rotate-45">＋</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 9. お問い合わせフォーム ===== */}
      <section id="form" className="py-24 bg-emerald-50/60 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle en="Contact" ja="お問い合わせ" />
          <p className="mb-10 max-w-2xl leading-relaxed text-gray-600">
            採用のお悩みや、任せたい業務についてお気軽にご相談ください。内容を確認のうえ、担当者からご連絡します。
          </p>

          <InquiryForm kind="rpo" color={C} className="relative max-w-2xl space-y-6 rounded-2xl border border-gray-100 bg-white p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-6">
              <Field color={C} label="会社名" required>
                <input type="text" name="company" required maxLength={200} className={inputClass} />
              </Field>
              <Field color={C} label="お名前" required>
                <input type="text" name="name" required maxLength={200} className={inputClass} />
              </Field>
              <Field color={C} label="役職" required>
                <input type="text" name="title" required maxLength={200} className={inputClass} />
              </Field>
              <Field color={C} label="メールアドレス" required>
                <input type="email" name="email" required maxLength={200} className={inputClass} />
              </Field>
              <Field color={C} label="従業員数" required>
                <select name="employees" required defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    選択してください
                  </option>
                  <option>〜50名</option>
                  <option>50〜300名</option>
                  <option>300名以上</option>
                </select>
              </Field>
              <Field color={C} label="電話番号" required>
                <input type="tel" name="tel" required autoComplete="tel" maxLength={200} className={inputClass} />
              </Field>
            </div>

            <CheckboxGroup legend="依頼を検討している業務" name="tasks" options={TASK_OPTIONS} required color={C} />

            <div className="grid md:grid-cols-2 gap-6">
              <Field color={C} label="採用したい職種・人数">
                <input type="text" name="positions" maxLength={200} className={inputClass} />
              </Field>
              <Field color={C} label="希望の開始時期">
                <input type="text" name="start" placeholder="例：2027年4月ごろ" maxLength={200} className={inputClass} />
              </Field>
            </div>

            <Field color={C} label="ご相談内容" required>
              <textarea name="message" required rows={5} maxLength={2000} className={inputClass} />
            </Field>

            <PrivacyCheck color={C} />

          </InquiryForm>

          <p className="mt-6 text-sm text-gray-500">
            メールでのお問い合わせ：
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-emerald-700 hover:underline">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
