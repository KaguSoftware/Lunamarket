import { Atkinson_Hyperlegible_Next, Bricolage_Grotesque } from "next/font/google";

// Body/UI: Atkinson Hyperlegible Next, drawn by the Braille Institute for low-vision readers.
// Distinct I/l/1 and ı/İ shapes matter for Turkish and for older eyes. latin-ext covers ğ Ğ ı İ ş Ş ç ö ü.
const body = Atkinson_Hyperlegible_Next({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

// Headings and prices: Bricolage Grotesque, a warm grotesque with optical sizing (bigger = tighter).
const heading = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-heading",
  axes: ["opsz"],
  display: "swap",
});

// Put this on <html> (globals.css reads --font-body/--font-heading at :root).
// Farsi later: add Vazirmatn({ subsets: ['arabic'], variable: '--font-arabic' }), append its .variable here,
// and in globals.css set `html:lang(fa) { --font-body: var(--font-arabic); --font-heading: var(--font-arabic); }`.
export const fontClassName = `${body.variable} ${heading.variable}`;
