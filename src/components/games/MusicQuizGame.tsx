import { useState, type FormEvent } from 'react'
import type { GameResult, MusicQuizGame as Config } from '../../types'

interface Props {
  config: Config
  onComplete: (result?: GameResult) => void
}

function normalise(s: string) {
  return s
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[!?.'",«»“”]/g, '')
    .replace(/\s+/g, ' ')
}

export function MusicQuizGame({ config, onComplete }: Props) {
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
      setMessage('Inte den låten — försök igen')
    }
  }

  return (
    <div>
      <div className="clue-box">“{config.clue}”</div>
      {config.audioUrl && (
        <p style={{ marginBottom: '1rem', fontSize: '0.85rem' }}>
          <a href={config.audioUrl} target="_blank" rel="noreferrer">
            Lyssna
          </a>
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <input
          className="text-input"
          value={guess}
          onChange={(e) => {
            setGuess(e.target.value)
            setMessage('')
          }}
          placeholder="Låttitel…"
          autoComplete="off"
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
