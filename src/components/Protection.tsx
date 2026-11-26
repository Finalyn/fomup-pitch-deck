import { useCallback, useEffect, useRef, useState } from "react";

import { LocaleSwitch } from "@/components/LocaleSwitch";
import { Lines, useContent } from "@/content";
import { useLocale } from "@/lib/locale";

// Confidentiality gate, analytics consent and copy deterrence for the deck.
//
// On what is actually enforceable: a web page cannot block a screenshot. There
// is no event for it, and nothing stops a phone pointed at the screen. What the
// gate buys is a recorded, deliberate acknowledgement before the material is
// shown, which is the part that carries weight if it later turns up elsewhere.

const NDA_KEY = "fomup.deck.nda.v1";
const ANALYTICS_KEY = "fomup.deck.analytics.v1";
const CONTACT = "tania@fomup.ch";

function read(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    // Private browsing and blocked storage both land here. The visitor still
    // gets through, they are simply asked again next time.
    return null;
  }
}

function store(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* nothing to do, see read */
  }
}

export function Protection() {
  const locale = useLocale();
  const t = useContent().gate;
  // Read by the key listener below, which is bound once and must still copy
  // the notice in whatever language is on screen when the key is pressed.
  const clipboardNotice = useRef(t.clipboard);
  clipboardNotice.current = t.clipboard;

  // Fonts, line breaking and sizes all key off the lang attribute, and this
  // component is the one piece that is mounted on every page.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Server rendered markup must not assume an answer, so everything starts
  // closed and the real state is read once the browser takes over.
  const [ready, setReady] = useState(false);
  const [locked, setLocked] = useState(true);
  const [agreed, setAgreed] = useState(false);
  const [askConsent, setAskConsent] = useState(false);
  const [shot, setShot] = useState(false);

  useEffect(() => {
    const accepted = Boolean(read(NDA_KEY));
    setLocked(!accepted);
    if (accepted) document.documentElement.classList.remove("is-locked");
    if (accepted && !read(ANALYTICS_KEY)) setAskConsent(true);
    setReady(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = ready && locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [ready, locked]);

  const enter = useCallback(() => {
    store(NDA_KEY, new Date().toISOString());
    document.documentElement.classList.remove("is-locked");
    setLocked(false);
    if (!read(ANALYTICS_KEY)) setAskConsent(true);
  }, []);

  const answer = useCallback((granted: boolean) => {
    store(ANALYTICS_KEY, granted ? "granted" : "denied");
    setAskConsent(false);
    // Nothing is loaded until this point, and only on an explicit yes. Drop the
    // measurement snippet here once one is chosen.
  }, []);

  // Deterrence, not protection: it stops the reflex of right clicking an image
  // and saving it. The file is still one network request away.
  useEffect(() => {
    const block = (event: Event) => {
      if ((event.target as HTMLElement).closest("img, video, canvas")) event.preventDefault();
    };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
    };
  }, []);

  // The key press that usually precedes a capture can be caught, even though
  // the capture itself cannot: PrintScreen on Windows, Cmd+Shift+3/4/5 on
  // macOS. Windows swallows Win+Shift+S before the page sees it.
  useEffect(() => {
    let timer: number | undefined;
    const isShotKey = (event: KeyboardEvent) =>
      event.key === "PrintScreen" ||
      event.code === "PrintScreen" ||
      (event.metaKey && event.shiftKey && ["3", "4", "5"].includes(event.key));

    const onKey = (event: KeyboardEvent) => {
      if (!isShotKey(event)) return;
      if (event.key === "PrintScreen") event.preventDefault();
      setShot(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setShot(false), 4000);
      // A bare PrintScreen copies the screen to the clipboard, and that copy
      // can be replaced. It is the one part here that removes something rather
      // than merely asking.
      navigator.clipboard?.writeText(clipboardNotice.current(CONTACT)).catch(() => {});
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("keyup", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("keyup", onKey);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-shielded", shot);
    return () => document.body.classList.remove("is-shielded");
  }, [shot]);

  if (!ready) return null;

  return (
    <>
      {locked && (
        <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title">
          {/* The first thing a visitor meets is this page, so the choice of
              language has to be offered here and not only inside the deck. */}
          <LocaleSwitch className="gate-switch" />
          <form
            className="gate-panel"
            onSubmit={(event) => {
              event.preventDefault();
              if (agreed) enter();
            }}
          >
            <p className="gate-mark">FOMUP</p>
            <h1 className="gate-title" id="gate-title">
              <Lines text={t.title} />
            </h1>
            <p className="gate-line">{t.line}</p>
            <div className="gate-row">
              <label className="gate-check">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(event) => setAgreed(event.target.checked)}
                />
                <span>{t.check}</span>
              </label>
              <button className="gate-enter" type="submit" disabled={!agreed}>
                {t.enter}
              </button>
            </div>
          </form>
        </div>
      )}

      {shot && (
        <div className="shot-notice" role="alert" onClick={() => setShot(false)}>
          <div className="shot-panel">
            <p className="gate-mark">FOMUP</p>
            <h2 className="shot-title">
              <Lines text={t.shotTitle} />
            </h2>
            <p className="gate-line">{t.shotLine}</p>
            <a className="gate-enter shot-cta" href={`mailto:${CONTACT}?subject=FOMUP`}>
              {t.shotCta}
            </a>
          </div>
        </div>
      )}

      {!locked && askConsent && (
        <div className="consent" role="region" aria-label="Cookies">
          <p className="consent-line">{t.consentLine}</p>
          {/* Both answers are the same size and weight: a decline that is harder
              to find than an accept is not consent. */}
          <div className="consent-actions">
            <button type="button" className="consent-button" onClick={() => answer(false)}>
              {t.decline}
            </button>
            <button
              type="button"
              className="consent-button is-primary"
              onClick={() => answer(true)}
            >
              {t.accept}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
