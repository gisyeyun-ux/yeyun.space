"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function CopyLink() {
  const path = usePathname();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    setCopied(false);
    return () => window.clearTimeout(timer.current);
  }, [path]);

  async function copy() {
    const url = window.location.href;
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      window.prompt("浏览器未允许自动复制，请手动复制当前网页链接", url);
    }
  }

  return (
    <button type="button" className="copyLink" onClick={copy}
      aria-label={copied ? "已复制" : "复制当前网页链接"} title="复制当前网页链接">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {copied ? <path d="m5 12 4 4L19 6" /> : (
          <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
        )}
      </svg>
      <span role="status">{copied ? "已复制" : "复制链接"}</span>
    </button>
  );
}
