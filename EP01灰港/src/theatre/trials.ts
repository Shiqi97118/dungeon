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
  lamps: ['点一盏灯，左右的灯也会翻转。点亮前六盏，让最后一盏熄着。', '从左端开始。要改正第一盏，拨第二盏。若行不通，先拨第一盏再试。', '六盏灯亮了，地板下的敲击停了。'],
  winch: ['绞盘有十二齿。顺转三齿，逆转两齿。把红标摇到正上方的铜钩。', '从初始位置出发，顺转三次以后再逆转一次。', '棘爪扣住了。快，抓紧他的手！'],
  tune: ['先听一遍。按亮起的顺序敲响三只铜铃，共四声。', '由低起，跳到最高，经过中音，最后回到起点。', '小姑娘笑了。空着的那一拍，她留给了你。'],
  seal: ['依次触碰两片铜印交换位置，拼回双桅帆船。', '先看铜印原样。沿着外圈的弧线放好四角，再拼两根桅杆。', '两根桅杆合拢了。账本的暗扣应声弹开。'],
  pipes: ['轻触管节顺时针转动。让水流从左上经过全部九节，从左下流出。', '先向下，经过中央再向上。沿右侧绕到最底下一排，从右往左回到出口。', '最后一节铜管里传来呼吸声。水开始退了。'],
  dial: ['转动内外圈，复原井中人预言的船期与粮价。', '“粮价涨三成，北方的船会晚到九天。”内圈记录天数。', '声音封进晶体。这一次，井没有学你说话。'],
}
