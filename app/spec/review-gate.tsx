"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import styles from "./review.module.css";

const sessionKey = "shibuya-design-review-access";
const contentUrl = "/design-review-content.enc";

type ReviewPackage = {
  document: string;
  images: Record<string, string>;
};

async function decryptReview(key: string): Promise<string> {
  if (!/^[A-Za-z0-9_-]{43}$/.test(key)) throw new Error("Invalid key");
  const base64 = key.replace(/-/g, "+").replace(/_/g, "/");
  const bytes = Uint8Array.from(atob(`${base64}=`), character => character.charCodeAt(0));
  const cryptoKey = await crypto.subtle.importKey("raw", bytes, "AES-GCM", false, ["decrypt"]);
  const response = await fetch(contentUrl);
  if (!response.ok) throw new Error("Review package unavailable");
  const encrypted = new Uint8Array(await response.arrayBuffer());
  const payload = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: encrypted.slice(0, 12) },
    cryptoKey,
    encrypted.slice(12),
  );
  const review: ReviewPackage = JSON.parse(new TextDecoder().decode(payload));
  let document = review.document;
  for (const [file, base64Image] of Object.entries(review.images)) {
    document = document.replaceAll(`./assets/${file}`, `data:image/webp;base64,${base64Image}`);
  }
  return document;
}

function remember(key: string | null) {
  try {
    if (key) sessionStorage.setItem(sessionKey, key);
    else sessionStorage.removeItem(sessionKey);
  } catch {
    // The review still works when browser storage is disabled.
  }
}

export default function ReviewGate() {
  const [key, setKey] = useState("");
  const [document, setDocument] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const linkKey = useRef<string | null>(null);

  useEffect(() => {
    let mounted = true;
    let attempt = 0;
    async function openPrivateLink(restoreSession: boolean) {
      const fragmentKey = new URLSearchParams(window.location.hash.slice(1)).get("access");
      if (fragmentKey) {
        linkKey.current = fragmentKey;
        window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
      }
      let accessKey = fragmentKey || (restoreSession ? linkKey.current : null);
      if (!accessKey && restoreSession) {
        try { accessKey = sessionStorage.getItem(sessionKey); } catch { /* Storage may be disabled. */ }
      }
      if (!accessKey) return;

      const currentAttempt = ++attempt;
      setBusy(true);
      setFeedback("");
      try {
        const html = await decryptReview(accessKey);
        if (!mounted || currentAttempt !== attempt) return;
        remember(accessKey);
        setDocument(html);
      } catch {
        if (!mounted || currentAttempt !== attempt) return;
        remember(null);
        setFeedback("无法解锁。请使用本机的私密入口，或核对访问密钥。");
      } finally {
        if (mounted && currentAttempt === attempt) setBusy(false);
      }
    }
    const onHashChange = () => { void openPrivateLink(false); };
    void openPrivateLink(true);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      mounted = false;
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  async function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const accessKey = key.trim();
    setBusy(true);
    setFeedback("");
    try {
      const html = await decryptReview(accessKey);
      remember(accessKey);
      setDocument(html);
      setKey("");
    } catch {
      setFeedback("无法解锁。请使用本机的私密入口，或核对访问密钥。");
    } finally {
      setBusy(false);
    }
  }

  if (document) {
    return (
      <>
        <div className={styles.toolbar}>
          <span>已解锁 · 当前标签页</span>
          <button type="button" onClick={() => { remember(null); setDocument(null); }}>锁定设计稿</button>
        </div>
        <iframe
          className={styles.frame}
          title="私密制作评审"
          srcDoc={document}
          sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="no-referrer"
        />
      </>
    );
  }

  return (
    <form className={styles.gate} onSubmit={unlock}>
      <p>完整制作评审仅供私密查阅。打开你收到的私密入口，或在下方输入访问密钥。</p>
      <label htmlFor="review-key">访问密钥</label>
      <div className={styles.entry}>
        <input id="review-key" type="password" autoComplete="off" value={key} onChange={event => setKey(event.target.value)} required disabled={busy} />
        <button type="submit" disabled={busy}>{busy ? "解锁中…" : "打开设计稿"}</button>
      </div>
      <p className={styles.feedback} role="status">{feedback}</p>
    </form>
  );
}
