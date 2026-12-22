import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "../_components/SiteHeader";
import { MemberCards, type Member } from "./MemberCards";
import { baseOpenGraph, COMPANY_PROFILE } from "../_lib/site";

export const metadata: Metadata = {
  title: "私たちについて｜株式会社kanata",
  description:
    "株式会社kanataのミッション・ビジョン・バリュー、メンバー、会社概要をご紹介します。",
  alternates: { canonical: "/about" },
  openGraph: {
    ...baseOpenGraph,
    title: "私たちについて｜株式会社kanata",
    description: "ビジョン「可能性の、その先へ。」に込めた想いと、kanataのメンバーをご紹介します。",
    url: "/about",
  },
};

/** バリュー：私たちが大切にする5つの価値観 */
const VALUES = [
  { en: "Possibility", ja: "可能性を信じる", body: "人や企業の可能性を、過去の経験や現状だけで決めつけない。" },
  { en: "Challenge", ja: "挑戦し続ける", body: "現状に満足せず、失敗を恐れず、新しいことに挑み続ける。" },
  { en: "Sincerity", ja: "誠実である", body: "目先の利益よりも、人と企業にとって本当に価値のある選択をする。" },
  { en: "Growth", ja: "成長を楽しむ", body: "学び続け、自分自身の成長を通じて、周囲の成長にも貢献する。" },
  { en: "Beyond", ja: "期待を超える", body: "相手の期待に応えるだけでなく、その先にある価値を提供する。" },
];

/**
 * サイトに表示しないメンバー（id を書く）。プロフィールと写真はこのファイルにそのまま残してあるので、
 * ここから id を消せばすぐ元通り表示される。
 * - takahashi：2026-12 に一時的に非表示
 */
const HIDDEN_MEMBER_IDS = ["takahashi"];

const MEMBERS: Member[] = [
  {
    id: "tsuchimoto",
    name: "土元 直",
    romaji: "NAO TSUCHIMOTO",
    role: "共同創業者 兼 代表取締役CEO",
    area: "経営・事業開発／Folia",
    initial: "土",
    photo: "/about/tsuchimoto-4.jpg",
    bio: [
      "1997年生まれ。神奈川県横須賀市出身。",
      "大学卒業後、東証プライム上場 国内ベッドメーカーにて、営業・商品企画を経験。",
      "その後、個人事業主として横浜に事務所を構え、転職支援や不動産の売買・賃貸を軸に活動したのち、株式会社kanataを共同創業。",
      "現在は人材領域に取り組む傍ら、神奈川県が運営するベンチャー・スタートアップ支援事業にも参画。",
      "「キャリアは、人生の一部にすぎないと思っています。だからこそ、その人らしい生き方まで見据えて、一人ひとりの課題に真摯に向き合います。」",
    ],
  },
  {
    id: "irimajiri",
    name: "入交 拓馬",
    romaji: "TAKUMA IRIMAJIRI",
    role: "共同創業者 兼 取締役COO",
    area: "採用代行（RPO）",
    initial: "入",
    photo: "/about/irimajiri.webp",
    bio: [
      "1997年生まれ。神奈川県横須賀市出身。",
      "神奈川大学を卒業後、株式会社LEOCに入社し、フードサービス事業に従事。",
      "その後、株式会社オノデラユーザーランで外国人材の紹介に携わり、フリー株式会社ではSaaS事業に従事。さらに、会社クチコミサイトを運営するオープンワーク株式会社で、SaaSと人材をかけ合わせた事業を担当。",
      "現場、人材紹介、SaaSと幅広い経験を活かし、株式会社kanataを共同創業。",
      "「人材紹介や採用代行の経験を活かし、企業と候補者の架け橋になります。」",
    ],
  },
  {
    id: "takahashi",
    name: "髙橋 一矢",
    romaji: "KAZUYA TAKAHASHI",
    role: "共同創業者",
    area: "事業開発",
    initial: "髙",
    photo: "/about/takahashi-4.jpg",
    photoPosition: "50% 20%",
    bio: [
      "1996年生まれ。神奈川県横須賀市出身。",
      "外国語専門学校を卒業後、大手ホテルグループに入社し、接客・ホスピタリティの基礎を身につける。",
      "その後、飲食業界でカフェやレストランの運営に携わったほか、アパレル事業の立ち上げなど、業種を越えて現場の第一線を経験。",
      "そこからキャリアを一転させ、電気工事士の資格を取得。電気工事会社で技術者として経験を積んだのち、株式会社NESTOを創業し、現在は電気工事施工会社の経営者として事業を率いる。",
      "幅広い業界の現場経験と、自ら会社を立ち上げた経営経験を活かし、株式会社kanataを共同創業。事業づくりを支える。",
      "「さまざまなキャリアチェンジを経験してきたからこそ、伝えられることがあります。一人ひとりの挑戦に、全力で寄り添います。」",
    ],
  },
  {
    id: "kato",
    name: "加藤 なおみ",
    romaji: "NAOMI KATO",
    role: "ミドルコンサルタント",
    area: "キャリア支援／リクルーター",
    initial: "加",
    photo: "/about/kato-3.jpg",
    photoPosition: "50% 25%",
    bio: [
      "2001年生まれ。神奈川県横須賀市出身。",
      "看護師として病棟看護・訪問看護に携わる傍ら、個人事業主としてファイナンシャルプランナー（FP）・キャリアアドバイザーの活動を行う。",
      "医療現場で培った傾聴力と、FP・キャリアアドバイザーとしての知識や経験を活かし、転職をゴールにするのではなく、その先の人生を見据えたキャリア支援を行う。",
    ],
  },
];

/** 英字の大見出し＋日本語の小見出し */
function Heading({ en, ja, center = false }: { en: string; ja: string; center?: boolean }) {
  return (
    <div className={center ? "text-center" : undefined}>
      <h2 className="text-4xl font-light tracking-wide text-gray-900 md:text-6xl">{en}</h2>
      <p className="mt-2 text-sm font-medium text-blue-700">{ja}</p>
    </div>
  );
}

/** MVV の1行（左に英字ラベル、右に中身） */
function MvvRow({ en, ja, children }: { en: string; ja: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-6 border-b border-gray-200 py-12 md:grid-cols-[220px_1fr] md:gap-10 md:py-16">
      <div>
        <p className="text-xl tracking-[0.15em] text-[#040e55] md:text-2xl">{en}</p>
        <p className="mt-1 text-sm text-blue-700">{ja}</p>
      </div>
      <div>{children}</div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* ===== HERO：ABOUT US ===== */}
        <section className="px-3 pt-20 md:px-6">
          <div className="relative flex min-h-[340px] items-end overflow-hidden rounded-3xl bg-[#f4f8fd] text-[#040e55] md:min-h-[420px]">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#dbeafe_0%,_transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#ffffff_0%,_transparent_70%)]" />
            <div className="relative w-full px-6 pb-10 md:px-12 md:pb-14">
              <h1 className="whitespace-nowrap text-[min(3rem,13vw)] font-light tracking-wide sm:text-6xl md:text-8xl">ABOUT US</h1>
              <p className="mt-3 text-lg font-bold text-[#6ea8f0] md:text-xl">kanataについて</p>
              <nav aria-label="パンくずリスト" className="mt-10 text-xs text-gray-500">
                <Link href="/" className="hover:text-[#040e55]">
                  株式会社kanata
                </Link>
                <span aria-hidden="true" className="mx-2">
                  ›
                </span>
                <span>ABOUT US</span>
              </nav>
            </div>
          </div>
        </section>

        {/* ===== MVV ===== */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Heading en="MVV" ja="ミッション・ビジョン・バリュー" />

            <div className="mt-14 border-t border-gray-200">
              <MvvRow en="MISSION" ja="ミッション">
                <p className="mb-4 text-lg font-bold text-[#040e55] md:text-xl">私たちの使命</p>
                <p className="text-2xl font-bold leading-snug text-[#040e55] md:text-4xl">
                  <span className="inline-block">人と企業の可能性を</span>
                  <span className="inline-block">最大限に引き出し、</span>
                  <br className="hidden md:block" />
                  <span className="inline-block">新たな未来への</span>
                  <span className="inline-block">きっかけをつくる。</span>
                </p>
                <div className="mt-6 max-w-2xl space-y-4 leading-loose text-gray-600">
                  <p>
                    人には、まだ気づいていない可能性がある。
                    <br />
                    企業には、まだ出会えていない人材がいる。
                  </p>
                  <p>
                    私たちは、人と企業の出会いを通じて、それぞれが持つ可能性を引き出し、新しい一歩を踏み出すきっかけをつくります。
                  </p>
                  <p>単なる採用や転職の支援にとどまらず、その先にある成長と成功に向き合います。</p>
                </div>
              </MvvRow>

              <MvvRow en="VISION" ja="ビジョン">
                <p className="text-3xl font-bold leading-snug text-[#040e55] md:text-5xl">
                  可能性の、<span className="text-blue-600">その先へ。</span>
                </p>
                <div className="mt-6 max-w-2xl space-y-2 leading-loose text-gray-600">
                  <p>
                    社名の kanata は「彼方」。kanataに関わった人が、自分でも想像していなかった景色にたどり着いている状態を目指します。
                  </p>
                  <p>求職者も、ここで働く仲間も同じです。自分の人生を変えた人が、次の誰かの人生を変えていく会社をつくります。</p>
                </div>
              </MvvRow>

              <MvvRow en="VALUE" ja="バリュー">
                <p className="mb-6 text-lg font-bold text-[#040e55] md:text-xl">私たちが大切にする5つの価値観</p>
                <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {VALUES.map((v, i) => (
                    <li key={v.en} className="rounded-2xl bg-blue-50/70 p-6 md:p-7">
                      <p className="text-xs font-bold tracking-widest text-blue-600">{String(i + 1).padStart(2, "0")}</p>
                      <p className="mt-3 text-2xl font-light tracking-wide text-[#040e55]">{v.en}</p>
                      <p className="mt-1 text-base font-bold text-[#040e55]">{v.ja}</p>
                      <p className="mt-3 text-sm leading-relaxed text-gray-600">{v.body}</p>
                    </li>
                  ))}
                </ol>
              </MvvRow>
            </div>
          </div>
        </section>

        {/* ===== MEMBER ===== */}
        <section className="pb-24 md:pb-32">
          <div className="mx-auto max-w-6xl px-6">
            <Heading en="MEMBER" ja="メンバーのご紹介" center />

            <MemberCards members={MEMBERS.filter((m) => !HIDDEN_MEMBER_IDS.includes(m.id))} />
          </div>
        </section>

        {/* ===== COMPANY ===== */}
        <section className="border-t border-gray-100 py-24 md:py-32">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 md:grid-cols-[1fr_2fr]">
            <Heading en="COMPANY" ja="会社概要" />
            <dl>
              {COMPANY_PROFILE.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-gray-200 py-5 text-sm md:grid-cols-[10rem_minmax(0,1fr)]">
                  <dt className="font-bold text-gray-900">{label}</dt>
                  <dd className="break-words leading-relaxed text-gray-600">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ===== CONTACT ===== */}
        <section className="px-3 pb-16 md:px-6">
          <Link
            href="/#contact"
            className="group mx-auto block max-w-7xl rounded-3xl bg-gray-950 px-6 py-16 text-center text-white transition-colors hover:bg-blue-950 md:py-20"
          >
            <p className="text-4xl font-light tracking-wide md:text-6xl">CONTACT</p>
            <p className="mt-4 text-gray-300">採用のこと、キャリアのこと。お気軽にご相談ください。</p>
            <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-500 px-8 py-3 font-medium transition-colors group-hover:bg-blue-400">
              お問い合わせ
            </span>
          </Link>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
