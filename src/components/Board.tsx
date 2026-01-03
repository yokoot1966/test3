import React from 'react'

type Props = {
  board: number[][]
  setBoard: (b: number[][]) => void
  given: boolean[][]
  conflicts?: boolean[][]
}

function Cell({ value, row, col, onChange, disabled, conflict }: any) {
  return (
    <input
      value={value === 0 ? '' : value}
      onChange={(e) => onChange(row, col, e.target.value)}
      disabled={disabled}
      inputMode="numeric"
      maxLength={1}
      style={{
        width: 36,
        height: 36,
        textAlign: 'center',
        fontSize: 18,
        border: '1px solid #ccc',
        background: conflict ? '#ffe6e6' : disabled ? '#eee' : 'white'
      }}
    />
  )
}

export default function Board({ board, setBoard, given, conflicts }: Props) {
  function setCell(r: number, c: number, v: string) {
    const n = v === '' ? 0 : Math.max(0, Math.min(9, parseInt(v.replace(/[^0-9]/g, '') || '0')))
    const copy = board.map((row) => row.slice())
    copy[r][c] = n
    setBoard(copy)
  }

    return (
    <div style={{ display: 'inline-block', border: '2px solid #444' }}>
      {board.map((row, r) => (
        <div style={{ display: 'flex' }} key={r}>
          {row.map((cell, c) => (
            <div
              key={c}
              style={{
                boxSizing: 'border-box',
                borderRight: c % 3 === 2 && c !== 8 ? '2px solid #444' : undefined,
                borderBottom: r % 3 === 2 && r !== 8 ? '2px solid #444' : undefined
              }}
            >
              <Cell
                value={cell}
                row={r}
                col={c}
                onChange={setCell}
                disabled={given[r]?.[c]}
                conflict={conflicts?.[r]?.[c]}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
