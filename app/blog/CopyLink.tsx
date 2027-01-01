"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./blog.module.css";

export default function CopyLink({ url }: { url: string }) {
  const [result, setResult] = useState<"copied" | "manual">();

  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (result === "manual") input.current?.focus();
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setResult("copied");
    } catch {
      if (input.current) input.current.focus();
      else setResult("manual");
    }
  }

  return <>
    <button className="text-link" type="button" onClick={copy} onBlur={() => { if (result === "copied") setResult(undefined); }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M10 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2"/>
      </svg>
      {result === "copied" ? "Skopiowano link" : "Kopiuj link do artykułu"}
    </button>
    <span role="status" className="sr-only">{result === "copied" && "Skopiowano link"}</span>
    {result === "manual" && <label className={styles.manual}>
      Skopiuj zaznaczony adres
      <input ref={input} type="text" readOnly value={url} onFocus={event => event.currentTarget.select()}/>
    </label>}
  </>;
}
