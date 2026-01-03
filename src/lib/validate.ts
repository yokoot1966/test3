// Validate board and return conflict map
export function validateBoard(board: number[][]): boolean[][] {
  const conflicts: boolean[][] = Array.from({ length: 9 }, () => Array(9).fill(false))

  // rows
  for (let r = 0; r < 9; r++) {
    const seen: Record<number, number[]> = {}
    for (let c = 0; c < 9; c++) {
      const v = board[r][c]
      if (!v) continue
      seen[v] = seen[v] || []
      seen[v].push(c)
    }
    for (const arr of Object.values(seen)) if (arr.length > 1) for (const c of arr) conflicts[r][c] = true
  }

  // cols
  for (let c = 0; c < 9; c++) {
    const seen: Record<number, number[]> = {}
    for (let r = 0; r < 9; r++) {
      const v = board[r][c]
      if (!v) continue
      seen[v] = seen[v] || []
      seen[v].push(r)
    }
    for (const arr of Object.values(seen)) if (arr.length > 1) for (const r of arr) conflicts[r][c] = true
  }

  // boxes
  for (let br = 0; br < 3; br++) for (let bc = 0; bc < 3; bc++) {
    const seen: Record<number, [number, number][]> = {}
    for (let r = br*3; r < br*3+3; r++) for (let c = bc*3; c < bc*3+3; c++) {
      const v = board[r][c]
      if (!v) continue
      seen[v] = seen[v] || []
      seen[v].push([r,c])
    }
    for (const arr of Object.values(seen)) if (arr.length > 1) for (const [r,c] of arr) conflicts[r][c] = true
  }

  return conflicts
}
