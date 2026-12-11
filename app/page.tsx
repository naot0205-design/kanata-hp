import Link from "next/link";
import { SiteHeader, SiteFooter } from "./_components/SiteHeader";
import { COMPANY_PROFILE, CONTACT_EMAIL, LINE_URL, PUBLISHED_PAGES } from "./_lib/site";
import { InquiryForm } from "./_components/InquiryForm";
import { Field, PrivacyCheck, formTheme } from "./_components/form";

/** トップの最初の画面で飛ぶ光の筋（高さ・長さ・速さ・出だしをずらして自然に見せる） */
/** top はパソコン、topSm はスマホ（縦長なので出発位置を画面の中ほどまで散らす） */
const HERO_LIGHTS = [
  { top: "92%", topSm: "95%", width: "220px", duration: "7s", delay: "0s" },
  { top: "78%", topSm: "55%", width: "140px", duration: "9s", delay: "1.8s" },
  { top: "100%", topSm: "80%", width: "260px", duration: "8s", delay: "3.5s" },
  { top: "70%", topSm: "40%", width: "110px", duration: "10s", delay: "5.2s" },
  { top: "86%", topSm: "100%", width: "180px", duration: "7.5s", delay: "6.6s" },
  { top: "96%", topSm: "68%", width: "120px", duration: "9.5s", delay: "8.4s" },
];

/** カード全体を押せるとき（リンク先があるとき）の見た目 */
const LINKED_CARD = "relative cursor-pointer has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-blue-400";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <SiteHeader />

      {/* ===== HERO ===== */}
      <section
        id="top"
        className="relative pt-16 min-h-screen flex items-center bg-white text-[#040e55] overflow-hidden"
      >
        {/* 彼方へ光が飛んでいく動き（飾り。見た目は globals.css の .kanata-light） */}
        <div aria-hidden="true" className="kanata-lights">
          <div className="kanata-horizon" />
          {HERO_LIGHTS.map((l, i) => (
            <span
              key={i}
              className="kanata-light"
              style={
                {
                  width: l.width,
                  animationDelay: l.delay,
                  "--kanata-light-top": l.top,
                  "--kanata-light-top-sm": l.topSm,
                  "--kanata-light-duration": l.duration,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-24">
          <p className="text-sm tracking-[0.3em] text-blue-600 mb-6">
            Kanata Inc.
          </p>
          {/* ふだんは1行。文字サイズを大きくしている端末など、収まらないときだけ「可能性の、／その先へ。」で折り返す */}
          <h1 className="text-[clamp(1.75rem,8.2vw,5rem)] font-bold leading-tight tracking-tight mb-8">
            <span className="inline-block">可能性の、</span>
            <span className="inline-block text-[#6ea8f0]">その先へ。</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-600 max-w-3xl leading-relaxed mb-12">
            <span className="inline-block">採用代行・エージェント向けSaaS・</span>
            <span className="inline-block">転職支援を通じて、</span>
            <br className="hidden md:block" />
            <span className="inline-block">企業と個人を次のフェーズへ</span>
            <span className="inline-block">前進させます。</span>
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#services"
              className="inline-flex items-center gap-2 bg-[#040e55] hover:bg-blue-800 text-white px-8 py-3 rounded-full font-medium transition-colors"
            >
              事業内容を見る
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-[#040e55]/30 hover:border-[#040e55] text-[#040e55] px-8 py-3 rounded-full font-medium transition-colors"
            >
              お問い合わせ
            </a>
          </div>
        </div>
      </section>

      {/* ===== ABOUT US（私たちについて・枠） ===== */}
      <section id="about-us" className="bg-white px-4 pb-24 md:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#f4f8fd] px-6 py-20 text-center text-[#040e55] md:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#dbeafe_0%,transparent_55%),radial-gradient(ellipse_at_bottom_left,#ffffff_0%,transparent_55%)]"
          />
          <div className="relative">
            <h2 className="whitespace-nowrap text-[min(3rem,12vw)] font-light tracking-[0.08em] md:text-7xl">ABOUT US</h2>
            <p className="mt-3 text-base font-medium md:text-lg">私たちについて</p>
            <div className="mx-auto mt-8 max-w-3xl space-y-3 text-sm leading-loose text-gray-700 md:text-base">
              <p>
                <span className="inline-block">人には、まだ気づいていない可能性がある。</span>
                <span className="inline-block">企業には、まだ出会えていない人材がいる。</span>
              </p>
              <p>
                <span className="inline-block">私たちは、人と企業の出会いを通じて、</span>
                <span className="inline-block">それぞれが持つ可能性を引き出し、</span>
                <span className="inline-block">新しい一歩を踏み出すきっかけをつくります。</span>
              </p>
              <p>
                <span className="inline-block">単なる採用や転職の支援にとどまらず、</span>
                <span className="inline-block">その先にある成長と成功に向き合います。</span>
              </p>
            </div>
            <Link
              href="/about"
              className="group mt-12 inline-flex w-full max-w-64 items-center justify-center gap-6 bg-[#040e55] py-4 text-lg text-white transition-colors hover:bg-blue-800"
            >
              More
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 5l7 7-7 7M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <p className="text-sm tracking-[0.3em] text-blue-500 uppercase mb-3">Services</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">事業内容</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className={`group p-8 rounded-2xl bg-white border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all ${PUBLISHED_PAGES.rpo ? LINKED_CARD : ""}`}>
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">採用代行（RPO）</h3>
              <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                Recruitment Process Outsourcing
              </p>
              <p className="text-gray-600 leading-relaxed text-sm">
                求人票の作成からスカウト送信、応募者対応まで。必要な業務だけを任せられる採用代行です。人事の手が足りない企業の採用を支え、コアビジネスに集中できる環境をつくります。
              </p>
              {PUBLISHED_PAGES.rpo && (
                <Link
                  href="/rpo"
                  className="inline-flex items-center gap-1 mt-5 text-sm font-medium text-blue-600 group-hover:text-blue-700 after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
                >
                  詳しく見る
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              )}
            </div>

            {/* Service 2 */}
            <div className={`group p-8 rounded-2xl bg-white border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all ${PUBLISHED_PAGES.folia ? LINKED_CARD : ""}`}>
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">エージェント向けSaaS Folia</h3>
              <p className="text-gray-600 leading-relaxed text-sm mt-3">
                転職エージェント向け候補者管理システム。候補者・求人・進捗を一元管理し、エージェント業務の生産性を飛躍的に向上させるクラウドツールです。
              </p>
              {PUBLISHED_PAGES.folia && (
                <Link
                  href="/folia"
                  className="inline-flex items-center gap-1 mt-5 text-sm font-medium text-blue-600 group-hover:text-blue-700 after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
                >
                  詳しく見る
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              )}
            </div>

            {/* Service 3 */}
            <div className={`group p-8 rounded-2xl bg-white border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all ${LINKED_CARD}`}>
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">転職支援</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                キャリアの悩みや転職の不安に、面談でじっくり向き合います。目の前の転職だけでなく、長期的なキャリア形成を伴走支援します。
              </p>
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-5 text-sm font-medium text-[#00843D] group-hover:opacity-80 after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
              >
                LINEで面談を予約する
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <p className="text-sm tracking-[0.3em] text-blue-500 uppercase mb-3">About</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">会社概要</h2>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            {/* スマホでは「項目名を上・中身を下」に積む（画面幅や文字サイズの設定で右側が切れないように） */}
            <table className="block w-full md:table">
              <tbody className="block md:table-row-group">
                {COMPANY_PROFILE.map(([label, value], i) => (
                  <tr key={i} className={`block border-b border-gray-50 px-6 py-4 md:table-row md:p-0 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}>
                    <th className="block text-left text-xs font-medium text-gray-500 md:table-cell md:w-48 md:whitespace-nowrap md:px-8 md:py-5 md:align-top md:text-sm">
                      {label}
                    </th>
                    <td className="mt-1 block break-words text-sm leading-relaxed text-gray-900 md:mt-0 md:table-cell md:px-8 md:py-5">
                      {value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <p className="text-sm tracking-[0.3em] text-blue-500 uppercase mb-3">Contact</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">お問い合わせ</h2>
          </div>

          <div className="max-w-2xl">
            <p className="text-gray-600 leading-relaxed mb-8">
              その他のお問い合わせは、
              <span className="inline-block">以下のメールアドレスより</span>
              <span className="inline-block">お気軽にご連絡ください。</span>
            </p>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex max-w-full items-center gap-3 bg-gray-900 hover:bg-gray-800 text-white px-6 md:px-8 py-4 rounded-full font-medium transition-colors text-base md:text-lg"
            >
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="min-w-0 break-all">{CONTACT_EMAIL}</span>
            </a>

          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />,
                title: "採用支援（RPO）",
                desc: "採用代行・採用コンサルのご相談、お見積りはこちらから。",
                href: PUBLISHED_PAGES.rpo ? "/rpo#form" : "#contact-form",
                label: "フォームから相談する",
                iconBg: "bg-emerald-50 text-emerald-700",
                btn: "bg-emerald-700 hover:bg-emerald-600",
              },
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />,
                title: "Folia",
                desc: "14日間の無料トライアルや、デモのお申し込みはこちらから。",
                href: PUBLISHED_PAGES.folia ? "/folia#form" : "#contact-form",
                label: "無料トライアル・デモを申し込む",
                iconBg: "bg-sky-50 text-sky-700",
                btn: "bg-sky-700 hover:bg-sky-600",
              },
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />,
                title: "転職相談",
                desc: "キャリアの悩み・転職のご相談は、公式LINEから面談をご予約ください。",
                href: LINE_URL,
                label: "LINEで面談を予約する",
                iconBg: "bg-green-50 text-[#06C755]",
                btn: "bg-[#00843D] hover:opacity-90",
                external: true,
              },
            ].map((item) => (
              <div key={item.title} className="flex flex-col p-8 rounded-2xl bg-white border border-gray-100">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${item.iconBg}`}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon}
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">{item.desc}</p>
                {/* 社内のページは Link（ページ全体を読み込み直さない）、LINE は別タブで開く */}
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-auto inline-flex items-center justify-center gap-1 rounded-full px-5 py-3 text-sm font-bold text-white transition ${item.btn}`}
                  >
                    {item.label}
                    <ArrowIcon />
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className={`mt-auto inline-flex items-center justify-center gap-1 rounded-full px-5 py-3 text-sm font-bold text-white transition ${item.btn}`}
                  >
                    {item.label}
                    <ArrowIcon />
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* 採用代行・Folia のご相談フォーム（内容は Slack の #hp問い合わせ に届く） */}
          <div id="contact-form" className="mt-16 scroll-mt-24">
            <h3 className="text-xl font-bold text-gray-900 mb-2">フォームでのお問い合わせ</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              採用代行のご相談・お見積り、Folia の無料トライアル・デモのお申し込みはこちらから。
              <span className="whitespace-nowrap">担当者からご連絡します。</span>
            </p>
            <InquiryForm
              kind="general"
              color="sky"
              className="relative max-w-2xl space-y-6 rounded-2xl border border-gray-100 bg-white p-8 md:p-10"
            >
              <Field color="sky" label="お問い合わせの種類" required>
                <select name="topic" required defaultValue="" className={formTheme.sky.input}>
                  <option value="" disabled>
                    選択してください
                  </option>
                  <option>採用代行（RPO）のご相談・お見積り</option>
                  <option>Folia の無料トライアル・デモ</option>
                  <option>その他</option>
                </select>
              </Field>
              <div className="grid md:grid-cols-2 gap-6">
                <Field color="sky" label="会社名" required>
                  <input type="text" name="company" required autoComplete="organization" maxLength={200} className={formTheme.sky.input} />
                </Field>
                <Field color="sky" label="お名前" required>
                  <input type="text" name="name" required maxLength={200} className={formTheme.sky.input} />
                </Field>
                <Field color="sky" label="メールアドレス" required>
                  <input type="email" name="email" required maxLength={200} className={formTheme.sky.input} />
                </Field>
                <Field color="sky" label="電話番号" required>
                  <input type="tel" name="tel" required autoComplete="tel" maxLength={200} className={formTheme.sky.input} />
                </Field>
              </div>
              <Field color="sky" label="お問い合わせ内容" required>
                <textarea name="message" required rows={5} maxLength={2000} className={formTheme.sky.input} />
              </Field>
              <PrivacyCheck color="sky" />
            </InquiryForm>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}
