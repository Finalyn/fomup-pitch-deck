import { Fragment } from "react";

import { useLocale, type Locale } from "@/lib/locale";

import { en, type DeckContent } from "./en";
import { ja } from "./ja";

const editions: Record<Locale, DeckContent> = { en, ja };

export function useContent(): DeckContent {
  return editions[useLocale()];
}

// Strips the layout marks from a string that is going somewhere plain text is
// expected: an alt attribute, an aria-label.
export function plain(text: string) {
  return text.replace(/\|/g, "").replace(/\n/g, " ");
}

// Renders a headline. "\n" becomes a line break; "|" splits the line into
// phrases that each stay in one piece, so Japanese only wraps where it reads
// naturally instead of wherever the line happens to run out.
export function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, lineIndex) => (
        <Fragment key={lineIndex}>
          {lineIndex > 0 && <br />}
          {line.includes("|")
            ? line.split("|").map((phrase, index) => (
                <span className="phrase" key={index}>
                  {phrase}
                </span>
              ))
            : line}
        </Fragment>
      ))}
    </>
  );
}
