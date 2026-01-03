// Simple backtracking solver with optional solution counting
export function solveBoard(board: number[][]): number[][] | null {
  const b = board.map((r) => r.slice())
  return backtrack(b) ? b : null

  function backtrack(bd: number[][]): boolean {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (bd[r][c] === 0) {
          for (let num = 1; num <= 9; num++) {
            if (isValid(bd, r, c, num)) {
              bd[r][c] = num
              if (backtrack(bd)) return true
              bd[r][c] = 0
            }
          }
          return false
        }
      }
    }
    return true
  }
}

export function countSolutions(board: number[][], limit = 2): number {
  const b = board.map((r) => r.slice())
  let count = 0

  function backtrack(): boolean {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (b[r][c] === 0) {
          for (let num = 1; num <= 9; num++) {
            if (isValid(b, r, c, num)) {
              b[r][c] = num
              backtrack()
              b[r][c] = 0
              if (count >= limit) return true
            }
          }
          return false
        }
      }
    }
    count++
    return count >= limit
  }

  backtrack()
  return count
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
