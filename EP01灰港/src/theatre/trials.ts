import type { Trial } from './story.ts'

export type Board = { v: number[], selected: number, misses: number, turns: number }
export const tune = [0, 2, 1, 0]
export const pipes = [12, 6, 12, 3, 9, 5, 6, 10, 9]
export const rotate = (piece: number) => ((piece << 1) & 15) | (piece >> 3)
export const same = (a: number[], b: number[]) => b.length === a.length && a.every((x, i) => x === b[i])

export function startBoard(game: Trial, path: string[]): Board {
  const boards: Record<Trial, number[]> = {
    lamps: [0, 0, 0, 1, 1, 0, 0],
    winch: [5],
    tune: [],
    seal: [4, 2, 1, 6, 0, 8, 3, 7, 5],
    pipes: [path.includes('miner') ? 12 : 9, 12, 3, 9, 3, 10, 6, 5, 12],
    dial: [path.includes('keeper') ? 9 : 6, 1],
  }
  return { v: boards[game], selected: -1, misses: 0, turns: 0 }
}

// 四个方向分别为上 1、右 2、下 4、左 8。从左上方的进水口循管追踪。
export function flow(v: number[]) {
  let tile = 0, incoming = 8
  const wet: number[] = []
  while (tile >= 0 && tile < 9 && !wet.includes(tile) && (v[tile] & incoming)) {
    wet.push(tile)
    const out = v[tile] ^ incoming
    if (tile === 6 && out === 4) return { wet, open: wet.length === 9 }
    if ((out === 2 && tile % 3 === 2) || (out === 8 && tile % 3 === 0)) break
    tile += out === 2 ? 1 : out === 4 ? 3 : out === 8 ? -1 : -3
    incoming = ((out << 2) | (out >> 2)) & 15
  }
  return { wet, open: false }
}

export function solved(game: Trial, { v }: Board) {
  switch (game) {
    case 'lamps': return same(v, [1, 1, 1, 1, 1, 1, 0])
    case 'winch': return v[0] === 0
    case 'tune': return same(v, tune)
    case 'seal': return v.every((p, i) => p === i)
    case 'pipes': return flow(v).open
    case 'dial': return same(v, [9, 3])
  }
}

export function move(game: Trial, board: Board, action: number): Board {
  if (solved(game, board)) return board
  const v = [...board.v]
  let { selected, misses } = board
  switch (game) {
    case 'lamps':
      for (let i = Math.max(0, action - 1); i <= Math.min(6, action + 1); i++) v[i] ^= 1
      break
    case 'winch': v[0] = (v[0] + (action === 0 ? 3 : -2) + 12) % 12; break
    case 'tune':
      if (tune[v.length] === action) v.push(action)
      else { misses++; v.length = 0 }
      break
    case 'seal':
      if (selected === -1) selected = action
      else {
        const a = v[selected]
        v[selected] = v[action]
        v[action] = a
        selected = -1
      }
      break
    case 'pipes': v[action] = rotate(v[action]); break
    case 'dial': {
      const k = action < 2 ? 0 : 1
      const range = k === 0 ? 12 : 10
      v[k] = (v[k] - 1 + (action % 2 ? 1 : -1) + range) % range + 1
      break
    }
  }
  return { v, selected, misses, turns: board.turns + 1 }
}

export function isBoard(game: Trial, b: Board) {
  if (!b || ![b.turns, b.misses, b.selected].every(Number.isInteger) || b.turns < 0 || b.misses < 0 ||
    b.selected < -1 || b.selected >= (game === 'seal' ? 9 : 0) || !Array.isArray(b.v) || !b.v.every(Number.isInteger)) return false
  const v = b.v
  if (game === 'tune') return v.length <= tune.length && v.every((n, i) => n === tune[i])
  if (v.length !== startBoard(game, []).v.length) return false
  switch (game) {
    case 'lamps': return v.every(n => n === 0 || n === 1)
    case 'winch': return v[0] >= 0 && v[0] < 12
    case 'seal': return new Set(v).size === 9 && v.every(n => n >= 0 && n < 9)
    case 'pipes': return v.every((n, i) => ([5, 10].includes(pipes[i]) ? [5, 10] : [3, 6, 9, 12]).includes(n))
    case 'dial': return v[0] >= 1 && v[0] <= 12 && v[1] >= 1 && v[1] <= 10
  }
}

export const rules: Record<Trial, [string, string, string]> = {
  lamps: ['拨一盏灯，左右的灯也会跟着翻。点亮前六盏，第七盏留着不点。', '从头来一遍。先拨第一盏，再看第四盏和第五盏。第七盏一直留着别动。', '六盏灯重新亮了。地板底下也不敲了。'],
  winch: ['顺着摇一次走三齿，反着摇一次退两齿。把红记号对准正上方的铜钩。', '如果已经转乱了，先重置。点三次「顺转三齿」，再点一次「逆转两齿」。', '绞盘卡住了。快，拉他上来！'],
  tune: ['先听四声，再照着敲一遍。也可以看三只铜铃亮起的顺序。', '先敲低音，再敲高音，接着敲中音，最后回到低音。', '最后一声落下，小姑娘笑了。费恩夫人也跟着打起了拍子。'],
  seal: ['先后点两块铜片，它们就会交换位置。把那艘双桅船拼完整。', '点「查看原印」。先照着外圈的弧度放好四角，再对齐两根桅杆。', '双桅船拼好了。账本的暗扣啪嗒一声弹开了。'],
  pipes: ['点一下，铜管就顺时针转一格。让水从左上流进，经过全部九节，再从左下流出。', '先往下接，再经过正中间往上接。沿右边绕到底，最后一排从右往左接。', '最后一截管子里传来一声喘息，门后的水开始往下退。'],
  dial: ['照着刚才听到的预言，调好内圈的船期和外圈的粮价。', '北边的船要晚九天，粮价要涨三成。内圈调天数，外圈调成数。', '那句预言已经封在晶体里了。'],
}
