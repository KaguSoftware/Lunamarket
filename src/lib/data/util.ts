import 'server-only'

// Strip characters that are PostgREST filter syntax or LIKE wildcards, so user input can't alter the query.
export const searchTerm = (q?: string) => (q ?? '').replace(/[%_*,()\\"'.:]/g, ' ').replace(/\s+/g, ' ').trim()
