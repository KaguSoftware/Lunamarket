import 'server-only'

// Orders search keeps '.', '@' and '_' so emails work; only what PostgREST's or() needs (and '%') is dropped.
export const orderSearchTerm = (q?: string) => (q ?? '').replace(/[%*,()\\"'\s]+/g, ' ').trim()

// Strip characters that are PostgREST filter syntax or LIKE wildcards, so user input can't alter the query.
export const searchTerm = (q?: string) => (q ?? '').replace(/[%_*,()\\"'.:]/g, ' ').replace(/\s+/g, ' ').trim()

// Every word has to match, each on its own, in any order. The caps only keep a pasted essay from building a huge query.
export const searchWords = (q?: string) => searchTerm(q).slice(0, 100).split(' ').filter(Boolean).slice(0, 8)

// Turkish softens a final k before a vowel ("balık" → "balığı"), so such a word also matches with ğ.
export const wordForms = (word: string) => (word.length > 2 && /k$/i.test(word) ? [word, `${word.slice(0, -1)}ğ`] : [word])
