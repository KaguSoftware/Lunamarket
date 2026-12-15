import type { Metadata } from "next";
import { KitDemo } from "./kit-demo";

// Internal review page for the design system. Hardcoded demo strings are allowed here only.
export const metadata: Metadata = {
  title: "Lunamarket UI kit",
  robots: { index: false, follow: false },
};

export default function KitPage() {
  return <KitDemo />;
}
