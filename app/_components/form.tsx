// 問い合わせフォームの共通部品（RPO・Folia で色だけ変えて使う）
// Tailwind はクラス名をそのまま書かないと反映されないため、色ごとに文字列を用意している

export const formTheme = {
  emerald: {
    input:
      "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-300",
    badge: "bg-emerald-700 text-white",
    accent: "accent-emerald-600",
    button: "bg-emerald-700 hover:bg-emerald-600",
  },
  sky: {
    input:
      "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-300",
    badge: "bg-sky-700 text-white",
    accent: "accent-sky-600",
    button: "bg-sky-700 hover:bg-sky-600",
  },
} as const;

export type FormColor = keyof typeof formTheme;

function Badge({ required, color }: { required?: boolean; color: FormColor }) {
  return (
    <span
      className={`shrink-0 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] ${required ? formTheme[color].badge : "bg-gray-200 text-gray-600"}`}
    >
      {required ? "必須" : "任意"}
    </span>
  );
}

export function Field({
  label,
  required,
  color,
  children,
}: {
  label: string;
  required?: boolean;
  color: FormColor;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
        {label}
        <Badge required={required} color={color} />
      </span>
      {children}
    </label>
  );
}

/** 複数の入力欄を1つの見出しでまとめる（例：希望日時の第1〜第3希望） */
export function FieldGroup({
  legend,
  note,
  required,
  color,
  children,
}: {
  legend: string;
  note?: string;
  required?: boolean;
  color: FormColor;
  children: React.ReactNode;
}) {
  return (
    <fieldset>
      <legend className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-gray-700">
        {legend}
        <Badge required={required} color={color} />
        {note && <span className="text-xs text-gray-500">{note}</span>}
      </legend>
      <div className="space-y-3">{children}</div>
    </fieldset>
  );
}

export function CheckboxGroup({
  legend,
  name,
  options,
  required,
  color,
}: {
  legend: string;
  name: string;
  options: string[];
  required?: boolean;
  color: FormColor;
}) {
  return (
    <fieldset>
      <legend className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-gray-700">
        {legend}
        <Badge required={required} color={color} />
        <span className="text-xs text-gray-500">（複数選択可）</span>
      </legend>
      <div className="flex flex-wrap gap-3">
        {options.map((o) => (
          <label
            key={o}
            className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm text-gray-700"
          >
            <input type="checkbox" name={name} value={o} className={formTheme[color].accent} />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function PrivacyCheck({ color }: { color: FormColor }) {
  return (
    <label className="flex items-center gap-2 text-sm text-gray-700">
      <input type="checkbox" name="privacy" required className={formTheme[color].accent} />
      <span>
        <a href="/privacy" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-gray-900">
          プライバシーポリシー
        </a>
        に同意する
      </span>
    </label>
  );
}
