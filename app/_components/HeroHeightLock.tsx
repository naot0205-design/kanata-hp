"use client";

import { useEffect } from "react";

/**
 * スマホでトップの最初の画面の高さを「ページを開いた瞬間の画面の高さ」に固定する。
 *
 * スマホのブラウザ（特に LINE などのアプリ内ブラウザ）はスクロールでバーが隠れると
 * 画面の高さが変わる。そのたびに最初の画面が伸び縮みすると、下の ABOUT US が
 * 押し下げられて逃げていくように見えるため、高さは開いたときに1回だけ測る。
 * 画面の横幅が変わったとき（縦横の向きを変えたとき）だけ測り直す。
 * 実際の高さの指定は globals.css の .kanata-hero（--kanata-hero-h を使う）。
 */
export function HeroHeightLock() {
  useEffect(() => {
    const root = document.documentElement;
    let lastWidth = window.innerWidth;
    const lock = () => root.style.setProperty("--kanata-hero-h", `${window.innerHeight}px`);
    const onResize = () => {
      if (window.innerWidth === lastWidth) return; // 高さだけの変化（バーの伸び縮み）は無視
      lastWidth = window.innerWidth;
      lock();
    };
    lock();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return null;
}
