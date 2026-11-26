import { setLocale, useLocale, type Locale } from "@/lib/locale";

// Each option is written in its own language, so a reader finds theirs without
// having to understand the one currently on screen.
const OPTIONS: { locale: Locale; label: string; name: string }[] = [
  { locale: "en", label: "EN", name: "English" },
  { locale: "ja", label: "日本語", name: "日本語" },
];

export function LocaleSwitch({ className = "" }: { className?: string }) {
  const locale = useLocale();

  return (
    <div
      className={`locale-switch ${className}`}
      role="group"
      aria-label={locale === "ja" ? "言語" : "Language"}
    >
      {OPTIONS.map((option) => (
        <button
          type="button"
          key={option.locale}
          lang={option.locale}
          aria-pressed={locale === option.locale}
          aria-label={option.name}
          onClick={() => setLocale(option.locale)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
