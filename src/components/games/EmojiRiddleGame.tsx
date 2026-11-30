import { useState, type FormEvent } from 'react'
import type { EmojiRiddleGame as Config } from '../../types'

interface Props {
  config: Config
  onComplete: () => void
}

function normalise(s: string) {
  return s
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[!?.'",«»“”']/g, '')
    .replace(/\s+/g, ' ')
}

export function EmojiRiddleGame({ config, onComplete }: Props) {
  const [guess, setGuess] = useState('')
  const [message, setMessage] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [solved, setSolved] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const ok = config.answers.some((a) => normalise(a) === normalise(guess))
    if (ok) {
      setSolved(true)
      setMessage('Rätt!')
      setTimeout(onComplete, 500)
    } else {
      setMessage('Inte riktigt — försök igen')
    }
  }

  return (
    <div>
      <div className="emoji-display" aria-label="Emoji-ledtråd">
        {config.emojis}
      </div>
      <form onSubmit={handleSubmit}>
        <input
          className="text-input"
          value={guess}
          onChange={(e) => {
            setGuess(e.target.value)
            setMessage('')
          }}
          placeholder="Ditt svar…"
          autoComplete="off"
          aria-label="Ditt svar"
          disabled={solved}
        />
        <div className="btn-row">
          <button type="submit" className="btn btn-primary" disabled={solved}>
            Gissa
          </button>
          {config.hint && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowHint(true)}
              disabled={solved}
            >
              Tips
            </button>
          )}
        </div>
      </form>
      {showHint && config.hint && <p className="hint">{config.hint}</p>}
      <p
        className={`game-feedback${message.startsWith('Inte') ? ' game-feedback--error' : ''}`}
      >
        {message}
      </p>
    </div>
  )
}
