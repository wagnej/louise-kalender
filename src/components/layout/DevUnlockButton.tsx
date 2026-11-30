import { useState } from 'react'
import {
  DEV_PASSWORD,
  disableDevPreview,
  enableDevPreview,
  isDevPreview,
} from '../../utils/devPreview'

interface Props {
  /** Called after toggling so the UI can refresh unlock state */
  onChange?: (active: boolean) => void
}

export function DevUnlockButton({ onChange }: Props) {
  const [active, setActive] = useState(() => isDevPreview())
  const [asking, setAsking] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function turnOff() {
    disableDevPreview()
    setActive(false)
    setAsking(false)
    setPassword('')
    setError('')
    onChange?.(false)
  }

  function tryUnlock() {
    if (password !== DEV_PASSWORD) {
      setError('Fel lösenord')
      return
    }
    enableDevPreview()
    setActive(true)
    setAsking(false)
    setPassword('')
    setError('')
    onChange?.(true)
  }

  if (active) {
    return (
      <div className="dev-unlock" role="status">
        <span className="dev-unlock__label">Dev — alla hus öppna</span>
        <button type="button" className="dev-unlock__btn" onClick={turnOff}>
          Stäng av
        </button>
      </div>
    )
  }

  if (asking) {
    return (
      <div className="dev-unlock dev-unlock--form">
        <input
          className="dev-unlock__input"
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            setError('')
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') tryUnlock()
            if (e.key === 'Escape') {
              setAsking(false)
              setPassword('')
              setError('')
            }
          }}
          placeholder="Dev-lösenord"
          autoFocus
          aria-label="Dev-lösenord"
        />
        <button type="button" className="dev-unlock__btn" onClick={tryUnlock}>
          OK
        </button>
        <button
          type="button"
          className="dev-unlock__btn dev-unlock__btn--ghost"
          onClick={() => {
            setAsking(false)
            setPassword('')
            setError('')
          }}
        >
          ×
        </button>
        {error && <span className="dev-unlock__error">{error}</span>}
      </div>
    )
  }

  return (
    <button
      type="button"
      className="dev-unlock__trigger"
      onClick={() => setAsking(true)}
      title="Dev"
      aria-label="Dev-läge"
    >
      ·
    </button>
  )
}
