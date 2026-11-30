import { useState, type FormEvent } from 'react'
import type { PhotoGuessGame as Config } from '../../types'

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

export function PhotoGuessGame({ config, onComplete }: Props) {
  const useZoom = (config.startZoom ?? 0) > 1
  const startBlur = config.startBlur ?? 26
  const startZoom = config.startZoom ?? 1
  const zoomStep = config.zoomStep ?? 0.85

  const [guess, setGuess] = useState('')
  const [blur, setBlur] = useState(useZoom ? 0 : startBlur)
  const [zoom, setZoom] = useState(startZoom)
  const [message, setMessage] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [solved, setSolved] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const ok = config.answers.some((a) => normalise(a) === normalise(guess))
    if (ok) {
      setBlur(0)
      setZoom(1)
      setSolved(true)
      setMessage('Rätt!')
      setTimeout(onComplete, 700)
    } else if (useZoom) {
      setZoom((z) => Math.max(1, +(z - zoomStep).toFixed(2)))
      setMessage('Inte ännu — zooma ut lite…')
    } else {
      setBlur((b) => Math.max(0, b - 5))
      setMessage('Inte ännu — bilden blir lite tydligare…')
    }
  }

  const src = `${import.meta.env.BASE_URL}${config.image.replace(/^\//, '')}`

  return (
    <div>
      <div
        className="photo-guess-frame"
        style={{ aspectRatio: config.aspectRatio ?? '1' }}
      >
        <img
          src={src}
          alt={solved ? 'Avslöjat foto' : 'Mysteriefoto'}
          style={
            useZoom
              ? {
                  transform: `scale(${zoom})`,
                  transformOrigin: config.zoomOrigin ?? '50% 50%',
                  transition: 'transform 0.55s ease',
                }
              : {
                  filter: `blur(${blur}px)`,
                }
          }
        />
      </div>
      <form onSubmit={handleSubmit}>
        <input
          className="text-input"
          value={guess}
          onChange={(e) => {
            setGuess(e.target.value)
            setMessage('')
          }}
          placeholder={config.inputPlaceholder ?? 'Vad syns?'}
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
