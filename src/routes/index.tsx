import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Building2, CalendarHeart, Martini, Music2 } from "lucide-react";
import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { BottleViewer } from "@/components/BottleViewer";
import { LocaleSwitch } from "@/components/LocaleSwitch";
import { Lines, plain, useContent } from "@/content";

import pinacolada from "@/assets/fomup-pinacolada.png";
import margarita from "@/assets/fomup-margarita.png";
import passion from "@/assets/fomup-passion.png";
import blueberry from "@/assets/fomup-blueberry.png";
import lineup from "@/assets/fomup-lineup.png";
import shot from "@/assets/fomup-shot.png";

// Social scrapers do not resolve relative paths, so the share image needs an
// absolute URL. Update this if the deck moves to another domain.
const SITE_URL = "https://finalyn.github.io/fomup-pitch-deck/";
const SHARE_IMAGE = `${SITE_URL}og-image.jpg`;
const SHARE_DESCRIPTION =
  "Foam shots with no alcohol, no added sugar and collagen. Flip the cap, press, share.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FOMUP, Pitch Deck" },
      { name: "description", content: SHARE_DESCRIPTION },
      { property: "og:site_name", content: "FOMUP" },
      { property: "og:title", content: "FOMUP, Feel the good foam." },
      { property: "og:description", content: SHARE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "675" },
      {
        property: "og:image:alt",
        content: "The four FOMUP cans: Pina Colada, Margarita, Passion Mango and Blueberry Mint",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "FOMUP, Feel the good foam." },
      { name: "twitter:description", content: SHARE_DESCRIPTION },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
  }),
  component: PitchDeck,
});

const TOTAL_SLIDES = 21;
const MODEL_SLIDE = 15;
const DARK_SLIDES = new Set([13]);
// The range photo carries its own FOMUP lockup, so the fixed one is dropped
// there on phones, where the two would otherwise sit on top of each other.
const BARE_SLIDES = new Set([14]);
const IDEA_SLIDE = 1;

function Slide({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`deck-slide ${className}`}>
      <div className="slide-inner">{children}</div>
    </section>
  );
}

function ProductImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`product-frame ${className}`}>
      <img src={src} alt={alt} draggable={false} />
    </div>
  );
}

// What does not change between editions: the artwork and the colour of each
// can. The words live in src/content, one file per language.
const flavors = [
  { key: "pinacolada", accent: "oklch(.62 .13 78)", src: pinacolada },
  { key: "margarita", accent: "oklch(.5 .14 140)", src: margarita },
  { key: "passion", accent: "oklch(.58 .18 42)", src: passion },
  { key: "blueberry", accent: "oklch(.45 .16 264)", src: blueberry },
] as const;

// Same order as audience.items in the content files.
const audienceIcons = [Martini, Building2, Music2, CalendarHeart] as const;

function PitchDeck() {
  const t = useContent();
  const [active, setActive] = useState(0);
  // Slide 2 cycles through the four cans before it lets the deck move on.
  const [ideaStep, setIdeaStep] = useState(0);
  const touchStart = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    setActive(Math.max(0, Math.min(TOTAL_SLIDES - 1, index)));
    setIdeaStep(0);
  }, []);

  const previous = useCallback(() => {
    if (active === IDEA_SLIDE && ideaStep > 0) {
      setIdeaStep(ideaStep - 1);
      return;
    }
    if (active > 0) {
      const target = active - 1;
      setActive(target);
      setIdeaStep(target === IDEA_SLIDE ? flavors.length - 1 : 0);
    }
  }, [active, ideaStep]);

  const next = useCallback(() => {
    if (active === IDEA_SLIDE && ideaStep < flavors.length - 1) {
      setIdeaStep(ideaStep + 1);
      return;
    }
    if (active < TOTAL_SLIDES - 1) {
      setActive(active + 1);
      setIdeaStep(0);
    }
  }, [active, ideaStep]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // Space on the language switch presses the button. It must not also turn
      // the page.
      if (event.key === " " && (event.target as HTMLElement).closest?.(".locale-switch")) return;
      if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === " ") next();
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") previous();
      if (event.key === "Home") goTo(0);
      if (event.key === "End") goTo(TOTAL_SLIDES - 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo, next, previous]);

  const ideaFlavor = flavors[ideaStep] ?? flavors[0];

  return (
    <main
      className={`deck${DARK_SLIDES.has(active) ? " deck-inverted" : ""}${BARE_SLIDES.has(active) ? " deck-bare" : ""}`}
      aria-label={t.ui.deckLabel}
      onTouchStart={(event) => {
        // A drag inside the 3D viewer turns the can. Letting it also count as a
        // swipe would send the deck to the next slide mid-rotation.
        if ((event.target as HTMLElement).closest(".viewer-stage")) {
          touchStart.current = null;
          return;
        }
        touchStart.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const end = event.changedTouches[0]?.clientX ?? touchStart.current;
        const distance = touchStart.current - end;
        if (Math.abs(distance) > 48) {
          if (distance > 0) next();
          else previous();
        }
        touchStart.current = null;
      }}
    >
      <div className="slide-track" style={{ transform: `translate3d(-${active * 100}vw, 0, 0)` }}>
        <Slide className="title-slide">
          <div className="title-mark" aria-label="FOMUP">
            FOMUP
          </div>
          <p className="title-tagline" lang="en">
            {t.title.tagline}
          </p>
          <p className="corner-note">{t.title.note}</p>
          <p className="corner-location">{t.title.location}</p>
        </Slide>

        <Slide className="idea-slide">
          <div className="idea-copy">
            <p className="eyebrow" style={{ color: ideaFlavor.accent }}>
              {t.idea.eyebrow}
            </p>
            <h1>
              <Lines text={t.idea.headline} />
            </h1>
            <p className="body-copy">{t.idea.body}</p>
          </div>
          <div className="idea-stage">
            <ProductImage
              key={ideaFlavor.key}
              src={ideaFlavor.src}
              alt={`FOMUP ${plain(t.flavors[ideaFlavor.key].name)}`}
              className="idea-product"
            />
            <p className="idea-flavor" key={`name-${ideaFlavor.key}`}>
              {plain(t.flavors[ideaFlavor.key].name)}
            </p>
            <div className="idea-steps" aria-hidden="true">
              {flavors.map((flavor, index) => (
                <span key={flavor.key} className={index === ideaStep ? "active" : ""} />
              ))}
            </div>
          </div>
        </Slide>
        <Slide className="shot-slide">
          <div className="shot-copy">
            <p className="eyebrow">{t.shot.eyebrow}</p>
            <h1 className="section-headline">
              <Lines text={t.shot.headline} />
            </h1>
            <p className="shot-sub">{t.shot.sub}</p>
          </div>
          <img className="shot-image" src={shot} alt={t.shot.alt} />
          <p className="format-cta">{t.shot.cta}</p>
        </Slide>

        <Slide className="demo-slide">
          <div className="demo-copy">
            <p className="eyebrow">{t.demo.eyebrow}</p>
            <h1 className="section-headline">
              <Lines text={t.demo.headline} />
            </h1>
            <p className="demo-sub">{t.demo.sub}</p>
          </div>
          <div className="demo-stage">
            <video
              src={`${import.meta.env.BASE_URL}fomup-margarita-demo.mp4`}
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
            />
          </div>
        </Slide>

        <Slide className="balance-slide">
          <p className="eyebrow">{t.balance.eyebrow}</p>
          <h1 className="section-headline">
            <Lines text={t.balance.headline} />
          </h1>
          <div className="balance-grid">
            {[t.balance.health, t.balance.pleasure].map(({ title, points }) => (
              <article key={title}>
                <h2>{title}</h2>
                <ul>
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Slide>

        <Slide className="markets-slide">
          <p className="eyebrow">{t.markets.eyebrow}</p>
          <h1 className="section-headline">
            <Lines text={t.markets.headline} />
          </h1>
          <div className="markets-grid">
            {t.markets.items.map(({ name, line }) => (
              <article key={name}>
                <h2>{name}</h2>
                <p>{line}</p>
              </article>
            ))}
          </div>
        </Slide>

        <Slide className="routes-slide">
          <p className="eyebrow">{t.routes.eyebrow}</p>
          <h1 className="section-headline">
            <Lines text={t.routes.headline} />
          </h1>
          <div className="routes-grid">
            {t.routes.items.map(({ number, name, line, points }) => (
              <article key={number}>
                <span className="route-number">{number}</span>
                <h2>{name}</h2>
                <p className="route-line">{line}</p>
                <ul>
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Slide>

        <Slide className="home-slide">
          <p className="eyebrow">{t.home.eyebrow}</p>
          <h1 className="section-headline">
            <Lines text={t.home.headline} />
          </h1>
          <p className="format-sub">{t.home.sub}</p>
          <div className="format-flow" aria-label={t.home.flowLabel}>
            {t.home.steps.map(({ number, title, note }, index) => (
              <div className="flow-item" key={number}>
                <figure className="flow-step">
                  <span className="step-number">{number}</span>
                  <strong>{title}</strong>
                  <span className="step-note">{note}</span>
                </figure>
                {index < t.home.steps.length - 1 && (
                  <span className="flow-arrow" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
          <p className="format-cta">{t.home.cta}</p>
        </Slide>

        <Slide className="format-slide">
          <p className="eyebrow">{t.serve.eyebrow}</p>
          <h1 className="section-headline">
            <Lines text={t.serve.headline} />
          </h1>
          <p className="format-sub">{t.serve.sub}</p>
          <div className="format-flow" aria-label={t.serve.flowLabel}>
            {t.serve.steps.map(({ number, title, note }, index) => (
              <div className="flow-item" key={number}>
                <figure className="flow-step">
                  <span className="step-number">{number}</span>
                  <strong>{title}</strong>
                  <span className="step-note">{note}</span>
                </figure>
                {index < t.serve.steps.length - 1 && (
                  <span className="flow-arrow" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
          <p className="format-cta">{t.serve.cta}</p>
        </Slide>

        <Slide className="keywords-slide">
          <div className="keywords" aria-label={t.keywords.label}>
            <p className="keywords-wall">
              {t.keywords.words.map((word, index) => (
                <Fragment key={word}>
                  <span>{word}</span>
                  {index < t.keywords.words.length - 1 ? " " : null}
                </Fragment>
              ))}
            </p>
          </div>
        </Slide>

        {flavors.map((flavor) => {
          const copy = t.flavors[flavor.key];
          return (
            <Slide className={`flavor-slide flavor-${flavor.key}`} key={flavor.key}>
              <header className="flavor-head">
                <p className="eyebrow">{copy.role}</p>
              </header>
              <div className="flavor-stage">
                <img src={flavor.src} alt={`FOMUP ${plain(copy.name)}`} draggable={false} />
              </div>
              <footer className="flavor-foot">
                <h1>
                  <Lines text={copy.name} />
                </h1>
                <p>{copy.note}</p>
                <p className="flavor-tagline">{copy.occasion}</p>
                <small>{t.flavorSize}</small>
              </footer>
            </Slide>
          );
        })}

        <Slide className="lineup-slide">
          {/* The photo has its own beige gradient background, noticeably darker than
              the deck cream. Blurring a copy of it behind the sharp image dissolves
              the seam instead of leaving a hard rectangle floating on the slide. */}
          <div
            className="lineup-backdrop"
            style={{ backgroundImage: `url(${lineup})` }}
            aria-hidden="true"
          />
          <figure className="lineup-frame">
            <img className="lineup-image" src={lineup} alt={t.lineup.alt} draggable={false} />
            <figcaption className="lineup-caption">
              <p className="eyebrow">{t.lineup.eyebrow}</p>
              <h2>
                <Lines text={t.lineup.headline} />
              </h2>
              <p className="lineup-note">{t.lineup.note}</p>
              <p className="lineup-note lineup-disclaimer">{t.lineup.disclaimer}</p>
            </figcaption>
          </figure>
        </Slide>

        <Slide className="model-slide">
          <div className="model-copy">
            <p className="eyebrow">{t.model.eyebrow}</p>
            <h1 className="section-headline">
              <Lines text={t.model.headline} />
            </h1>
            <p className="model-sub">{t.model.sub}</p>
          </div>
          <BottleViewer active={active === MODEL_SLIDE} />
        </Slide>

        <Slide className="audience-slide">
          <p className="eyebrow">{t.audience.eyebrow}</p>
          <h1 className="section-headline">
            <Lines text={t.audience.headline} />
          </h1>
          <ul className="clean-list">
            {t.audience.items.map(({ label, note }, index) => {
              const Icon = audienceIcons[index] ?? Martini;
              return (
                <li key={label}>
                  <Icon strokeWidth={1.5} aria-hidden="true" />
                  <span className="list-title">{label}</span>
                  <span className="list-note">{note}</span>
                </li>
              );
            })}
          </ul>
        </Slide>

        <Slide className="drinker-slide">
          <p className="eyebrow">{t.shift.eyebrow}</p>
          <h1 className="section-headline">
            <Lines text={t.shift.headline} />
          </h1>
          <div className="trend-list">
            {t.shift.trends.map(({ title, note }) => (
              <article key={title}>
                <h2>{title}</h2>
                <p>{note}</p>
              </article>
            ))}
          </div>
        </Slide>

        <Slide className="tiers-slide">
          <p className="eyebrow">{t.tiers.eyebrow}</p>
          <h1 className="section-headline">
            <Lines text={t.tiers.headline} />
          </h1>
          <ul className="clean-list tier-list">
            {t.tiers.items.map(({ rank, range, note }) => (
              <li key={rank}>
                <span className="tier-rank">{rank}</span>
                <span className="list-title">{range}</span>
                <span className="list-note">{note}</span>
              </li>
            ))}
          </ul>
        </Slide>

        <Slide className="collab-slide">
          <p className="eyebrow">{t.collab.eyebrow}</p>
          <h1 className="section-headline">
            <Lines text={t.collab.headline} />
          </h1>
          <ul className="clean-list collab-list">
            {t.collab.items.map(({ kind, note }) => (
              <li key={kind}>
                <span className="list-title">{kind}</span>
                <span className="list-note">{note}</span>
              </li>
            ))}
          </ul>
          <p className="format-cta">{t.collab.cta}</p>
        </Slide>
        <Slide className="contact-slide">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h1>
            <Lines text={t.contact.headline} />
          </h1>
          <p className="contact-line">{t.contact.line}</p>
          <p className="contact-line contact-ask">{t.contact.ask}</p>
          <div className="contact-details">
            <a className="email-link" href="mailto:fomup.drinks@gmail.com">
              fomup.drinks@gmail.com
            </a>
            <a
              className="deck-button"
              href="mailto:fomup.drinks@gmail.com?subject=FOMUP%20pitch%20deck"
            >
              {t.contact.cta} <ArrowRight />
            </a>
          </div>
          <div className="contact-wordmark" aria-hidden="true">
            FOMUP
          </div>
        </Slide>
      </div>

      {/* Top right corner: the wordmark, then the switch between the English and
          the Japanese edition. */}
      <div className="deck-top">
        <div className="deck-wordmark" aria-hidden="true">
          FOMUP
        </div>
        <LocaleSwitch />
      </div>

      <nav className="deck-controls" aria-label={t.ui.navLabel}>
        <button
          type="button"
          className="arrow-button previous"
          onClick={previous}
          disabled={active === 0}
          aria-label={t.ui.previous}
        >
          <ArrowLeft />
        </button>
        <div className="progress-dots">
          {Array.from({ length: TOTAL_SLIDES }, (_, index) => (
            <button
              type="button"
              key={index}
              onClick={() => goTo(index)}
              className={active === index ? "active" : ""}
              aria-label={t.ui.goTo(index + 1)}
              aria-current={active === index ? "step" : undefined}
            />
          ))}
        </div>
        <button
          type="button"
          className="arrow-button next"
          onClick={next}
          disabled={active === TOTAL_SLIDES - 1}
          aria-label={t.ui.next}
        >
          <ArrowRight />
        </button>
      </nav>
      <div className="slide-count" aria-live="polite">
        {String(active + 1).padStart(2, "0")} / {TOTAL_SLIDES}
      </div>
    </main>
  );
}
