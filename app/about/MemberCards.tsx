"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type Member = {
  id: string;
  name: React.ReactNode;
  /** 縦書きで大きく出すローマ字（決まるまでは空） */
  romaji?: string;
  role: string;
  area: string;
  /** 写真が届くまでの仮表示に使う頭文字 */
  initial: string;
  /** 写真（public からのパス） */
  photo?: string;
  /** 写真を切り抜くときの中心（縦長の写真で顔が切れないように。例："50% 25%"） */
  photoPosition?: string;
  /** 紹介文（段落ごと） */
  bio: React.ReactNode[];
};

/** 縦書きのローマ字 */
function VerticalName({ text, className }: { text?: string; className: string }) {
  if (!text) return null;
  return (
    <span aria-hidden="true" className={`pointer-events-none select-none whitespace-nowrap tracking-[0.15em] [writing-mode:vertical-rl] ${className}`}>
      {text}
    </span>
  );
}

/** メンバーの写真。届くまでは頭文字の仮の枠を出す */
function Photo({ member, sizes, className }: { member: Member; sizes: string; className: string }) {
  if (member.photo) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <div className="relative h-full w-full">
          <Image src={member.photo} alt="" fill sizes={sizes} className="object-cover" style={{ objectPosition: member.photoPosition }} />
        </div>
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center bg-gradient-to-br from-slate-200 via-slate-100 to-blue-100 font-bold text-white/80 ${className}`}
    >
      {member.initial}
    </div>
  );
}

export function MemberCards({ members }: { members: Member[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const current = members.find((m) => m.id === openId);

  // 開いたらモーダル表示にし、裏のページはスクロールしないようにする
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !current) return;
    if (!dialog.open) dialog.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [current]);

  const close = () => dialogRef.current?.close();

  return (
    <>
      {/* カードの大きさは「パソコンで4列・タブレットで2列」のまま、人数が列より少ない段は中央にそろえる */}
      <ul className="mt-12 flex flex-wrap justify-center gap-6">
        {members.map((m) => (
          <li key={m.id} className="w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]">
            <button
              type="button"
              onClick={() => setOpenId(m.id)}
              aria-haspopup="dialog"
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl text-left"
            >
              <Photo member={m} sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw" className="absolute inset-0 text-7xl" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-gray-950/80 to-transparent px-5 pb-5 pt-16 text-white">
                <span className="block text-xs">{m.role}</span>
                <span className="mt-1 block text-lg font-bold">{m.name}</span>
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-5 right-5 flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg text-gray-900 transition-transform group-hover:rotate-90"
              >
                ＋
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current ? `${current.role}の紹介` : "メンバー紹介"}
        onClose={() => setOpenId(null)}
        // 外側（暗い部分）をクリックしたら閉じる
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto max-h-[90vh] w-[calc(100%-1.5rem)] max-w-6xl overflow-hidden rounded-3xl bg-[#040e55]/95 p-0 text-white opacity-100 transition-opacity duration-200 backdrop:bg-white/50 backdrop:backdrop-blur-sm starting:open:opacity-0"
      >
        {current && (
          <div className="relative max-h-[90vh] overflow-y-auto px-6 py-12 md:min-h-[480px] md:px-16 md:py-16">
            <VerticalName
              text={current.romaji}
              className="absolute left-5 top-8 hidden text-4xl text-white/30 md:block"
            />
            <div className="grid gap-8 md:ml-16 md:grid-cols-[minmax(0,320px)_1fr] md:gap-14">
              <Photo member={current} sizes="(min-width: 768px) 320px, 320px" className="aspect-square w-full max-w-xs rounded-xl text-8xl md:max-w-none" />
              <div>
                <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="text-sm font-bold">{current.role}</span>
                  <span className="text-2xl font-bold">{current.name}</span>
                </p>
                <p className="mt-2 text-xs text-blue-200">{current.area}</p>
                <div className="mt-8 space-y-5 text-sm leading-loose">
                  {current.bio.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="閉じる"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl text-[#040e55] transition-transform hover:rotate-90 md:bottom-6 md:right-6 md:top-auto"
            >
              ×
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
