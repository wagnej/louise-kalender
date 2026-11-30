/** Local-only unlock for Johanna — not previewMode, stored in this browser only */

const STORAGE_KEY = 'louise-advent-dev-preview'
export const DEV_PASSWORD = 'Johanna123'

export function isDevPreview(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function enableDevPreview(): void {
  localStorage.setItem(STORAGE_KEY, '1')
}

export function disableDevPreview(): void {
  localStorage.removeItem(STORAGE_KEY)
}
