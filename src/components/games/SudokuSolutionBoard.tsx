interface Props {
  puzzle: string[]
  solution: string[]
}

function cell(rows: string[], r: number, c: number) {
  const ch = rows[r]?.replace(/\./g, '0')[c] ?? '0'
  return ch === '0' ? 0 : Number(ch)
}

/** Read-only solved Sudoku shown on the gift / completed page */
export function SudokuSolutionBoard({ puzzle, solution }: Props) {
  return (
    <div className="sudoku-solution">
      <p className="sudoku-solution-heading">Lösning</p>
      <div className="sudoku-board sudoku-board--solution" role="img" aria-label="Sudokulösning">
        {Array.from({ length: 9 }, (_, r) =>
          Array.from({ length: 9 }, (_, c) => {
            const value = cell(solution, r, c)
            const given = cell(puzzle, r, c) !== 0
            return (
              <div
                key={`${r}-${c}`}
                className={[
                  'sudoku-cell',
                  'sudoku-cell--static',
                  given ? 'is-given' : '',
                  c === 2 || c === 5 ? 'thick-right' : '',
                  r === 2 || r === 5 ? 'thick-bottom' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {value || ''}
              </div>
            )
          }),
        )}
      </div>
    </div>
  )
}
