import { Atkinson_Hyperlegible_Next, Bricolage_Grotesque, Vazirmatn } from "next/font/google";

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

// Persian, body and headings. Not preloaded: only html:lang(fa) uses it (globals.css), so other languages never fetch it.
// next/font adds a size-adjusted fallback, which keeps the swap from shifting the layout.
const persian = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

// Put this on <html> (globals.css reads --font-body/--font-heading at :root).
export const fontClassName = `${body.variable} ${heading.variable} ${persian.variable}`;
