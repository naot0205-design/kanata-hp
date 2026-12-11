import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "../_components/SiteHeader";
import { CONTACT_EMAIL, baseOpenGraph } from "../_lib/site";

export const metadata: Metadata = {
  title: "プライバシーポリシー｜株式会社kanata",
  description: "株式会社kanataにおける個人情報の取り扱いについて。",
  alternates: { canonical: "/privacy" },
  openGraph: { ...baseOpenGraph, title: "プライバシーポリシー｜株式会社kanata", url: "/privacy" },
};

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: "1. 基本方針",
    body: (
      <p>
        株式会社kanata（以下「当社」）は、お客様・ご相談者・求職者の皆さまからお預かりする個人情報の重要性を認識し、個人情報の保護に関する法律（以下「個人情報保護法」）その他の関係法令・ガイドラインを守り、以下のとおり適切に取り扱います。
      </p>
    ),
  },
  {
    title: "2. 取得する個人情報",
    body: (
      <>
        <p>当社は、適正な手段により、次の個人情報を取得します。</p>
        <ul>
          <li>お問い合わせフォーム・メールでいただく、会社名、お名前、役職、メールアドレス、電話番号、ご相談内容など</li>
          <li>公式LINEでのご相談・面談の予約でいただく、お名前、連絡先、ご経歴、ご希望条件など</li>
          <li>当社サービス（採用代行、Folia など）のご契約・ご利用にあたっていただく、ご担当者の氏名・連絡先など</li>
          <li>当社ウェブサイトの閲覧状況に関する情報（個人を特定しない形のアクセス解析情報）</li>
        </ul>
      </>
    ),
  },
  {
    title: "3. 利用目的",
    body: (
      <>
        <p>取得した個人情報は、次の目的の範囲内で利用します。</p>
        <ul>
          <li>お問い合わせ・ご相談への回答、ご連絡</li>
          <li>打ち合わせ・面談・デモの日程調整と実施</li>
          <li>当社サービスのご提案、お見積り、ご契約の手続き、ご提供</li>
          <li>キャリアに関するご相談への対応</li>
          <li>当社サービスやウェブサイトの改善、新しいサービスの検討</li>
          <li>法令に基づく対応</li>
        </ul>
      </>
    ),
  },
  {
    title: "4. 第三者への提供",
    body: (
      <p>
        当社は、ご本人の同意がある場合、または法令で認められている場合を除き、個人情報を第三者に提供しません。
      </p>
    ),
  },
  {
    title: "5. 業務の委託",
    body: (
      <>
        <p>
          当社は、利用目的の達成に必要な範囲で、個人情報の取り扱いを外部の事業者に委託することがあります。その場合は、委託先を適切に選び、必要かつ適切な監督を行います。主な委託先は次のとおりです。
        </p>
        <ul>
          <li>ウェブサイトの運用・アクセス解析：Vercel Inc.（米国）</li>
          <li>お問い合わせ内容の社内共有：Slack Technologies, LLC（米国）</li>
          <li>公式LINEの運用：LINEヤフー株式会社（日本）</li>
        </ul>
      </>
    ),
  },
  {
    title: "6. 外国にある事業者への提供",
    body: (
      <p>
        上記の委託先のうち、米国の事業者には、委託にともない個人情報が米国で取り扱われることがあります。米国の個人情報保護制度については、個人情報保護委員会のウェブサイト（「外国における個人情報の保護に関する制度等の調査」）でご確認いただけます。各事業者は、個人情報の保護のための措置を講じていることを、当社が確認しています。
      </p>
    ),
  },
  {
    title: "7. 安全管理",
    body: (
      <p>
        当社は、個人情報への不正アクセス、紛失、漏えいなどを防ぐため、アクセスできる人の限定、通信の暗号化、社内ルールの整備など、必要かつ適切な安全管理措置を講じます。個人情報は、利用目的に必要な期間に限って保存し、不要になったものは速やかに削除します。
      </p>
    ),
  },
  {
    title: "8. アクセス解析について",
    body: (
      <p>
        当社ウェブサイトでは、閲覧状況を把握するため Vercel Analytics を利用しています。この仕組みは Cookie を使わず、個人を特定できる情報は収集しません。
      </p>
    ),
  },
  {
    title: "9. 開示・訂正・利用停止などのご請求",
    body: (
      <p>
        ご本人から、保有する個人情報の利用目的の通知、開示、訂正・追加・削除、利用の停止・消去、第三者への提供の停止、第三者提供の記録の開示をご請求いただいた場合は、ご本人であることを確認したうえで、法令に従い遅滞なく対応します。ご請求は、下記のお問い合わせ窓口までメールでご連絡ください。
      </p>
    ),
  },
  {
    title: "10. ポリシーの変更",
    body: (
      <p>
        当社は、法令の変更や事業内容の変化に応じて、本ポリシーを変更することがあります。変更後のポリシーは、本ページに掲載した時点から効力を生じます。
      </p>
    ),
  },
  {
    title: "11. お問い合わせ窓口",
    body: (
      <dl className="grid grid-cols-[6rem_minmax(0,1fr)] gap-y-2 [&_dd]:break-words">
        <dt className="text-gray-500">事業者名</dt>
        <dd>株式会社kanata</dd>
        <dt className="text-gray-500">所在地</dt>
        <dd>神奈川県横浜市南区新川町5-30-2</dd>
        <dt className="text-gray-500">代表者</dt>
        <dd>代表取締役 土元 直</dd>
        <dt className="text-gray-500">窓口</dt>
        <dd>
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-gray-900 underline underline-offset-2">
            {CONTACT_EMAIL}
          </a>
        </dd>
      </dl>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-white pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-6">
          <p className="mb-3 text-sm font-medium tracking-[0.3em] text-gray-500">PRIVACY POLICY</p>
          <h1 className="mb-12 text-3xl md:text-4xl font-bold text-gray-900">プライバシーポリシー</h1>
          <div className="space-y-10">
            {SECTIONS.map((s) => (
              <section key={s.title}>
                <h2 className="mb-3 text-lg font-bold text-gray-900">{s.title}</h2>
                <div className="space-y-3 text-sm leading-relaxed text-gray-700 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
          <p className="mt-16 text-sm text-gray-500">制定日：2026年12月9日</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
