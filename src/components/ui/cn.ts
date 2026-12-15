/** Joins class names. There is no tailwind-merge: a passed className adds to the base, it doesn't replace conflicting utilities
 * (CSS order decides). To override a base colour, use the important modifier, e.g. "text-danger!". */
export const cn = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");
