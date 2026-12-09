"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { submitInquiry, type InquiryKind, type InquiryState } from "../_lib/inquiry-action";
import { HONEYPOT_NAME } from "../_lib/inquiry-shared";
import { CONTACT_EMAIL } from "../_lib/site";
import { formTheme, type FormColor } from "./form";

const initialState: InquiryState = { status: "idle" };

/**
 * 問い合わせフォームの外枠。入力欄は children で受け取り、送信・結果表示・迷惑送信対策をまとめて受け持つ。
 * React の form action に直接渡すと送信後に入力が消えるため、onSubmit から送信して入力を残す。
 */
export function InquiryForm({
  kind,
  color,
  className,
  children,
}: {
  kind: InquiryKind;
  color: FormColor;
  className?: string;
  children: React.ReactNode;
}) {
  const [state, formAction, pending] = useActionState(submitInquiry, initialState);
  const mountedAt = useRef(0);
  const [ready, setReady] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);
  // 送信のたびに増やし、同じエラー文でも読み上げ直されるようにする
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    mountedAt.current = Date.now();
    // 画面の準備が終わるまで送信ボタンを押せないようにする（準備前の送信で入力内容がURLに載るのを防ぐ）
    setReady(true); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);

  useEffect(() => {
    if (state.status === "success") doneRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={doneRef} tabIndex={-1} className={`${className ?? ""} outline-none`} role="status">
        <p className="text-lg font-bold text-gray-900 mb-3">送信しました。ありがとうございます。</p>
        <p className="text-sm leading-relaxed text-gray-600">
          内容を確認のうえ、担当者からご連絡します。数日たっても連絡がない場合は、お手数ですが {CONTACT_EMAIL} までご連絡ください。
        </p>
      </div>
    );
  }

  return (
    <form
      method="post"
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        fd.set("elapsedMs", String(Date.now() - mountedAt.current));
        setAttempt((n) => n + 1);
        startTransition(() => formAction(fd));
      }}
    >
      <input type="hidden" name="kind" value={kind} />
      {/* 迷惑送信対策：人には見えない欄。機械的な送信だけが入力する */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          この欄は入力しないでください
          <input type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {children}

      {state.status === "error" && (
        <p key={attempt} role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending || !ready}
        className={`w-full rounded-full px-8 py-4 font-medium text-white transition disabled:cursor-wait disabled:opacity-60 ${formTheme[color].button}`}
      >
        {pending ? "送信中…" : "送信する"}
      </button>
    </form>
  );
}
