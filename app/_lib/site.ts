// サイト全体で使う連絡先。変わったときはここだけ直せばよいようにまとめている

export const SITE_URL = "https://kanata.careers";
export const CONTACT_EMAIL = "info@kanata.careers";
/** 公式LINE（転職相談の面談予約） */
export const LINE_URL = "https://lin.ee/Wkof5pA";

/**
 * SNS で共有したときの表示（OGP）の共通部分。
 * ページ側で openGraph を書くと親の設定は引き継がれず置き換わるため、各ページでこれを広げて使う。
 */
export const baseOpenGraph = {
  siteName: "株式会社kanata",
  locale: "ja_JP",
  type: "website",
} as const;

/**
 * 下書き中のページ。false の間はヘッダー・トップからリンクしない（URL を直接開けば見られる）。
 * 公開するときは true にし、各ページの robots（noindex）と下書きバッジを外して、sitemap.ts にも追加する。
 */
export const PUBLISHED_PAGES = { rpo: true, cacli: true, about: true } as const;

/** 会社概要の表（トップと「私たちについて」で共通） */
export const COMPANY_PROFILE: [label: string, value: string][] = [
  ["商号", "株式会社kanata"],
  ["英文商号", "Kanata Inc."],
  ["設立", "2026年7月"],
  ["代表者", "代表取締役 土元 直"],
  ["資本金", "500万円"],
  ["事業内容", "採用業務代行（RPO） / キャリアアドバイザー向け AI エージェント「CACLI」の開発・提供"],
  ["所在地", "神奈川県横浜市南区新川町5-30-2"],
  ["メールアドレス", CONTACT_EMAIL],
];
