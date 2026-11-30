import { useMemo, useState } from 'react'
import type { AnagramGame as Config } from '../../types'

interface Props {
  config: Config
  onComplete: () => void
}

interface Tile {
  id: number
  letter: string
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function lettersOf(word: string) {
  return word
    .toUpperCase()
    .replace(/\s+/g, '')
    .split('')
}

export function AnagramGame({ config, onComplete }: Props) {
  const solution = useMemo(() => lettersOf(config.word), [config.word])

  const [pool, setPool] = useState<Tile[]>(() => {
    const tiles = solution.map((letter, id) => ({ id, letter }))
    let mixed = shuffle(tiles)
    // Avoid starting already solved
    for (let i = 0; i < 8; i++) {
      if (mixed.map((t) => t.letter).join('') !== solution.join('')) break
      mixed = shuffle(tiles)
    }
    return mixed
  })
  const [built, setBuilt] = useState<Tile[]>([])
  const [message, setMessage] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [solved, setSolved] = useState(false)

  function pick(tile: Tile) {
    if (solved) return
    setPool((p) => p.filter((t) => t.id !== tile.id))
    setBuilt((b) => [...b, tile])
    setMessage('')
  }

  function unpick(tile: Tile) {
    if (solved) return
    setBuilt((b) => b.filter((t) => t.id !== tile.id))
    setPool((p) => [...p, tile])
    setMessage('')
  }

  function reshuffle() {
    if (solved) return
    setPool(shuffle([...pool, ...built]))
    setBuilt([])
    setMessage('')
  }

  function check() {
    if (solved) return
    const guess = built.map((t) => t.letter).join('')
    const answer = solution.join('')
    if (guess.length < answer.length) {
      setMessage('Använd alla bokstäver')
      return
    }
    if (guess === answer) {
      setSolved(true)
      setMessage('Rätt!')
      setTimeout(onComplete, 550)
    } else {
      setMessage('Inte riktigt — prova en annan ordning')
    }
  }

  return (
    <div className="anagram-game">
      <div className="anagram-slots" aria-label="Ditt ord">
        {solution.map((_, i) => {
          const tile = built[i]
          return (
            <button
              key={`slot-${i}`}
              type="button"
              className={`anagram-slot${tile ? ' has-letter' : ''}`}
              onClick={() => tile && unpick(tile)}
              disabled={solved || !tile}
              aria-label={tile ? `Ta bort ${tile.letter}` : 'Tom plats'}
            >
              {tile?.letter ?? ''}
            </button>
          )
        })}
      </div>

      <div className="anagram-pool" aria-label="Blandade bokstäver">
        {pool.map((tile) => (
          <button
            key={tile.id}
            type="button"
            className="anagram-tile"
            onClick={() => pick(tile)}
            disabled={solved}
          >
            {tile.letter}
          </button>
        ))}
      </div>

      <div className="btn-row">
        <button
          type="button"
          className="btn btn-primary"
          onClick={check}
          disabled={solved}
        >
          Kolla
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={reshuffle}
          disabled={solved}
        >
          Blanda om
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

      {showHint && config.hint && <p className="hint">{config.hint}</p>}
      <p
        className={`game-feedback${message.startsWith('Inte') || message.startsWith('Använd') ? ' game-feedback--error' : ''}`}
      >
        {message}
      </p>
    </div>
  )
}
