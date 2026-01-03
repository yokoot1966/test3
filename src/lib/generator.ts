import { countSolutions } from './solver'

function shuffle<T>(arr: T[]) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
}

function fillBoard(board: number[][]): boolean {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) {
        const nums = [1,2,3,4,5,6,7,8,9]
        shuffle(nums)
        for (const n of nums) {
          if (isValid(board, r, c, n)) {
            board[r][c] = n
            if (fillBoard(board)) return true
            board[r][c] = 0
          }
        }
        return false
      }
    }
  }
  return true
}

function isValid(board: number[][], row: number, col: number, num: number) {
  for (let i = 0; i < 9; i++) {
    if (board[row][i] === num) return false
    if (board[i][col] === num) return false
  }
  const sr = Math.floor(row / 3) * 3
  const sc = Math.floor(col / 3) * 3
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (board[sr + r][sc + c] === num) return false
  return true
}

export function generatePuzzle(emptyCells = 40): { board: number[][]; fixed: boolean[][] } {
  const board: number[][] = Array.from({ length: 9 }, () => Array(9).fill(0))
  fillBoard(board)

  const positions = Array.from({ length: 81 }, (_, i) => i)
  shuffle(positions)

  const fixed = Array.from({ length: 9 }, () => Array(9).fill(true))

  let removed = 0
  for (const pos of positions) {
    if (removed >= emptyCells) break
    const r = Math.floor(pos / 9)
    const c = pos % 9
    const backup = board[r][c]
    board[r][c] = 0
    const sol = countSolutions(board, 2)
    if (sol !== 1) {
      board[r][c] = backup
    } else {
      fixed[r][c] = false
      removed++
    }
  }

  return { board, fixed }
}
