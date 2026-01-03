const STORAGE_KEY = 'numberplace:test3'

export function saveGame(board: number[][], given: boolean[][]) {
  try {
    const payload = { board, given, savedAt: Date.now() }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    return true
  } catch (e) {
    return false
  }
}

export function loadGame(): { board: number[][]; given: boolean[][] } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return { board: parsed.board, given: parsed.given }
  } catch (e) {
    return null
  }
}

export function clearSave() {
  localStorage.removeItem(STORAGE_KEY)
}
