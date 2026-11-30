import { useEffect, useRef, useState, type MouseEvent } from 'react'
import type { SpotDifferencesGame as Config } from '../../types'

interface Props {
  config: Config
  onComplete: () => void
}

function assetUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}

export function SpotDifferencesGame({ config, onComplete }: Props) {
  const [found, setFound] = useState<Set<string>>(() => new Set())
  const [message, setMessage] = useState('')
  const [missFlash, setMissFlash] = useState(false)
  const doneRef = useRef(false)

  const total = config.differences.length
  const foundCount = found.size
  const solved = foundCount >= total

  useEffect(() => {
    if (!solved || doneRef.current) return
    doneRef.current = true
    setMessage('Alla skillnader hittade!')
    const t = setTimeout(onComplete, 700)
    return () => clearTimeout(t)
  }, [onComplete, solved])

  function handleClick(
    e: MouseEvent<HTMLButtonElement>,
    _which: 'a' | 'b',
  ) {
    if (solved) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100

    const hit = config.differences.find((d) => {
      if (found.has(d.id)) return false
      const r = d.r ?? 7
      const dx = x - d.x
      const dy = y - d.y
      // Ellipse: vertical slightly tighter
      return (dx * dx) / (r * r) + (dy * dy) / (r * r * 0.85) <= 1
    })

    if (hit) {
      setFound((prev) => new Set(prev).add(hit.id))
      setMessage(hit.label ? `Hittat: ${hit.label}` : 'Hittat!')
      setMissFlash(false)
    } else {
      setMissFlash(true)
      setMessage('Inte där — titta noga…')
      window.setTimeout(() => setMissFlash(false), 400)
    }
  }

  function renderMarks() {
    return config.differences.map((d) => {
      if (!found.has(d.id)) return null
      const r = d.r ?? 7
      return (
        <span
          key={d.id}
          className="spot-diff-mark"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: `${r * 2}%`,
            aspectRatio: '1',
          }}
          aria-hidden
        />
      )
    })
  }

  return (
    <div className={`spot-diff${missFlash ? ' spot-diff--miss' : ''}`}>
      <p className="spot-diff-progress">
        Hittade {foundCount} av {total}
      </p>

      <div className="spot-diff-pair">
        <div className="spot-diff-panel">
          <p className="spot-diff-label">Bild A</p>
          <button
            type="button"
            className="spot-diff-frame"
            onClick={(e) => handleClick(e, 'a')}
            aria-label="Bild A — tryck där du ser en skillnad"
          >
            <img src={assetUrl(config.imageA)} alt="Julbild A" draggable={false} />
            {renderMarks()}
          </button>
        </div>

        <div className="spot-diff-panel">
          <p className="spot-diff-label">Bild B</p>
          <button
            type="button"
            className="spot-diff-frame"
            onClick={(e) => handleClick(e, 'b')}
            aria-label="Bild B — tryck där du ser en skillnad"
          >
            <img src={assetUrl(config.imageB)} alt="Julbild B" draggable={false} />
            {renderMarks()}
          </button>
        </div>
      </div>

      <p
        className={`game-feedback${message.startsWith('Inte') ? ' game-feedback--error' : ''}`}
      >
        {message}
      </p>
    </div>
  )
}
