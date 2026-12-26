// Only one popup at a time (prize wheel, BB popup, ...). Client only.
// claimPopup(id) before opening; if false, try again later. releasePopup(id) once it has closed.
let owner: string | null = null

const KEY = 'lm_popup_last' // sessionStorage, so the pause survives a reload
const COOLDOWN_MS = 20_000
let last: { id: string; at: number } | null = null

/** `asked`: the visitor opened it themselves, so the pause after another popup doesn't apply. */
export function claimPopup(id: string, asked = false): boolean {
  if (owner === id) return true
  // Also busy while any dialog or drawer the visitor opened is on screen.
  if (owner || document.querySelector('dialog[open]')) return false
  if (!asked) {
    try {
      last ??= JSON.parse(sessionStorage.getItem(KEY) ?? 'null')
    } catch {}
    if (last && last.id !== id && Date.now() - last.at < COOLDOWN_MS) return false
  }
  owner = id
  return true
}

export function releasePopup(id: string) {
  if (owner !== id) return
  owner = null
  last = { id, at: Date.now() }
  try {
    sessionStorage.setItem(KEY, JSON.stringify(last))
  } catch {}
}
