import { useState } from 'react'
import { generatePuzzle } from '../src/lib/generator'
import { solveBoard } from '../src/lib/solver'
import { validateBoard } from '../src/lib/validate'
import { saveGame, loadGame, clearSave } from '../src/lib/storage'
import Board from '../src/components/Board'

export default function Home() {
  const [puzzle, setPuzzle] = useState<number[][]>(() => {
    // empty board
    return Array.from({ length: 9 }, () => Array(9).fill(0))
  })
  const [given, setGiven] = useState<boolean[][]>(() => Array.from({ length: 9 }, () => Array(9).fill(false)))
  const [conflicts, setConflicts] = useState<boolean[][]>(() => Array.from({ length: 9 }, () => Array(9).fill(false)))
  const [difficulty, setDifficulty] = useState<string>('medium')

  function onGenerate() {
    const map: Record<string, number> = { easy: 30, medium: 40, hard: 50, expert: 56 }
    const empties = map[difficulty] ?? 40
    const { board, fixed } = generatePuzzle(empties)
    setPuzzle(board)
    setGiven(fixed)
    setConflicts(Array.from({ length: 9 }, () => Array(9).fill(false)))
  }

  function onSolve() {
    const solved = solveBoard(puzzle)
    if (solved) setPuzzle(solved)
    else alert('No solution found')
  }

  function onHint() {
    const solved = solveBoard(puzzle)
    if (!solved) { alert('No solution available'); return }
    // find empty non-given cells
    const empties: [number, number][] = []
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) if (!puzzle[r][c] && !given[r][c]) empties.push([r,c])
    if (empties.length === 0) { alert('No hint available') ; return }
    const [r,c] = empties[Math.floor(Math.random() * empties.length)]
    const copy = puzzle.map((row) => row.slice())
    copy[r][c] = solved[r][c]
    const newGiven = given.map((row) => row.slice())
    newGiven[r][c] = true
    setPuzzle(copy)
    setGiven(newGiven)
  }

  function onValidate() {
    const conf = validateBoard(puzzle)
    setConflicts(conf)
    const has = conf.some((r) => r.some(Boolean))
    alert(has ? 'Conflicts found' : 'No conflicts')
  }

  function onSave() {
    const ok = saveGame(puzzle, given)
    alert(ok ? 'Saved' : 'Save failed')
  }

  function onLoad() {
    const data = loadGame()
    if (!data) { alert('No save found'); return }
    setPuzzle(data.board)
    setGiven(data.given)
    setConflicts(Array.from({ length: 9 }, () => Array(9).fill(false)))
  }

  function onClearSave() {
    clearSave()
    alert('Save cleared')
  }

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui, Arial' }}>
      <h1>NumberPlace (数独) — test3</h1>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <label>
          Difficulty:
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} style={{ marginLeft: 8 }}>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
            <option value="expert">Expert</option>
          </select>
        </label>
        <button onClick={onGenerate}>Generate</button>
        <button onClick={onSolve}>Solve</button>
        <button onClick={onHint}>Hint</button>
        <button onClick={onValidate}>Validate</button>
        <button onClick={onSave}>Save</button>
        <button onClick={onLoad}>Load</button>
        <button onClick={onClearSave}>Clear Save</button>
      </div>
      <div style={{ marginTop: 16 }}>
        <Board board={puzzle} setBoard={setPuzzle} given={given} conflicts={conflicts} />
      </div>
    </div>
  )
}
