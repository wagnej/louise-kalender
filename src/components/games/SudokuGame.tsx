import { useCallback, useEffect, useMemo, useState } from 'react'
import type { GameResult, SudokuGame as Config } from '../../types'

interface Props {
  config: Config
  onComplete: (result?: GameResult) => void
}

function normalizeRow(row: string): string {
  return row.replace(/\./g, '0').replace(/\s/g, '')
}

function parseBoard(rows: string[]): number[][] {
  return rows.map((row) =>
    normalizeRow(row)
      .padEnd(9, '0')
      .slice(0, 9)
      .split('')
      .map((c) => Number(c) || 0),
  )
}

function boardsEqual(a: number[][], b: number[][]) {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (a[r][c] !== b[r][c]) return false
    }
  }
  return true
}

function hasConflict(board: number[][], row: number, col: number, value: number) {
  if (!value) return false
  for (let i = 0; i < 9; i++) {
    if (i !== col && board[row][i] === value) return true
    if (i !== row && board[i][col] === value) return true
  }
  const boxRow = Math.floor(row / 3) * 3
  const boxCol = Math.floor(col / 3) * 3
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if ((r !== row || c !== col) && board[r][c] === value) return true
    }
  }
  return false
}

export function SudokuGame({ config, onComplete }: Props) {
  const given = useMemo(() => parseBoard(config.puzzle), [config.puzzle])
  const solution = useMemo(() => parseBoard(config.solution), [config.solution])

  const [board, setBoard] = useState<number[][]>(() => given.map((row) => [...row]))
  const [selected, setSelected] = useState<{ r: number; c: number } | null>(null)
  const [message, setMessage] = useState('')
  const [solved, setSolved] = useState(false)

  const isGiven = useCallback(
    (r: number, c: number) => given[r][c] !== 0,
    [given],
  )

  const selectedValue =
    selected && board[selected.r][selected.c] !== 0
      ? board[selected.r][selected.c]
      : null

  function placeNumber(n: number) {
    if (solved || !selected) return
    const { r, c } = selected
    if (isGiven(r, c)) return

    setBoard((prev) => {
      const next = prev.map((row) => [...row])
      next[r][c] = n
      return next
    })
    setMessage('')
  }

  function clearCell() {
    if (solved || !selected) return
    const { r, c } = selected
    if (isGiven(r, c)) return
    setBoard((prev) => {
      const next = prev.map((row) => [...row])
      next[r][c] = 0
      return next
    })
    setMessage('')
  }

  function check() {
    if (solved) return
    const complete = board.every((row) => row.every((n) => n !== 0))
    if (!complete) {
      setMessage('Fyll i hela brädet först')
      return
    }
    if (boardsEqual(board, solution)) {
      setSolved(true)
      setMessage('Rätt — snyggt löst!')
      setTimeout(() => onComplete(), 700)
    } else {
      setMessage('Något stämmer inte — försök igen')
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (solved) return
      if (e.key >= '1' && e.key <= '9') {
        const n = Number(e.key)
        setSelected((sel) => {
          if (!sel || given[sel.r][sel.c] !== 0) return sel
          setBoard((prev) => {
            const next = prev.map((row) => [...row])
            next[sel.r][sel.c] = n
            return next
          })
          setMessage('')
          return sel
        })
        return
      }
      if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
        setSelected((sel) => {
          if (!sel || given[sel.r][sel.c] !== 0) return sel
          setBoard((prev) => {
            const next = prev.map((row) => [...row])
            next[sel.r][sel.c] = 0
            return next
          })
          setMessage('')
          return sel
        })
        return
      }
      if (e.key === 'ArrowUp') {
        setSelected((sel) =>
          sel ? { r: Math.max(0, sel.r - 1), c: sel.c } : { r: 0, c: 0 },
        )
      }
      if (e.key === 'ArrowDown') {
        setSelected((sel) =>
          sel ? { r: Math.min(8, sel.r + 1), c: sel.c } : { r: 0, c: 0 },
        )
      }
      if (e.key === 'ArrowLeft') {
        setSelected((sel) =>
          sel ? { r: sel.r, c: Math.max(0, sel.c - 1) } : { r: 0, c: 0 },
        )
      }
      if (e.key === 'ArrowRight') {
        setSelected((sel) =>
          sel ? { r: sel.r, c: Math.min(8, sel.c + 1) } : { r: 0, c: 0 },
        )
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [given, solved])

  return (
    <div className="sudoku">
      <div className="sudoku-board" role="grid" aria-label="Sudoku">
        {board.map((row, r) =>
          row.map((value, c) => {
            const givenCell = isGiven(r, c)
            const isSelected = selected?.r === r && selected?.c === c
            const sameNumber = selectedValue != null && value === selectedValue
            const conflict =
              value !== 0 && hasConflict(board, r, c, value) && !givenCell
            const thickRight = c === 2 || c === 5
            const thickBottom = r === 2 || r === 5

            return (
              <button
                key={`${r}-${c}`}
                type="button"
                role="gridcell"
                className={[
                  'sudoku-cell',
                  givenCell ? 'is-given' : '',
                  isSelected ? 'is-selected' : '',
                  sameNumber && !isSelected ? 'is-same' : '',
                  conflict ? 'is-conflict' : '',
                  thickRight ? 'thick-right' : '',
                  thickBottom ? 'thick-bottom' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => setSelected({ r, c })}
                disabled={solved}
              >
                {value || ''}
              </button>
            )
          }),
        )}
      </div>

      <div className="sudoku-pad" aria-label="Siffror">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <button
            key={n}
            type="button"
            className="sudoku-pad-btn"
            onClick={() => placeNumber(n)}
            disabled={solved || !selected || (selected && isGiven(selected.r, selected.c))}
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          className="sudoku-pad-btn sudoku-pad-btn--wide"
          onClick={clearCell}
          disabled={solved || !selected || (selected && isGiven(selected.r, selected.c))}
        >
          Radera
        </button>
      </div>

      <div className="btn-row" style={{ justifyContent: 'center' }}>
        <button
          type="button"
          className="btn btn-primary"
          onClick={check}
          disabled={solved}
        >
          Kontrollera
        </button>
      </div>

      <p
        className={`game-feedback${message && !solved ? ' game-feedback--error' : ''}`}
      >
        {message || (selected ? '' : 'Tryck på en tom ruta, sedan en siffra')}
      </p>
    </div>
  )
}
