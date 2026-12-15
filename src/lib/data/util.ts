import 'server-only'

// Orders search keeps '.', '@' and '_' so emails work; only what PostgREST's or() needs (and '%') is dropped.
export const orderSearchTerm = (q?: string) => (q ?? '').replace(/[%*,()\\"'\s]+/g, ' ').trim()

// Strip characters that are PostgREST filter syntax or LIKE wildcards, so user input can't alter the query.
export const searchTerm = (q?: string) => (q ?? '').replace(/[%_*,()\\"'.:]/g, ' ').replace(/\s+/g, ' ').trim()
