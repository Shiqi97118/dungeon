import { endings, names, type Scene, type Trial } from './story.ts'
import { exhibits, resolveScene } from './casebook.ts'
import { gallery } from './art.ts'
import { blankInquiry, proved, reason, theories, validInquiry, type Inquiry, type InquiryAction } from './theories.ts'
import { film } from './epilogue.ts'
import { isBoard, solved, startBoard, type Board } from './trials.ts'

export const storageKey = 'iselan.ep01.v1'
export const frameSeconds = 4.6
type Phase = 'read' | 'board' | 'curtain' | 'film' | 'done'
export type Run = {
  path: string[]
  page: number
  phase: Phase
  board?: Board
  inquiry?: Inquiry
  manual: Trial[]
  position: number
}
export type Shelf = {
  run?: Run
  plates: string[]
  collection: string[]
  solved: Trial[]
  reels: Record<string, string[]>
  carry?: string[]
  muted: boolean
}

export const emptyShelf = (): Shelf => ({ plates: [], collection: [], solved: [], reels: {}, muted: false })
export const begin = (): Run => ({ path: ['rain'], page: 0, phase: 'read', manual: [], position: 0 })
export const startCase = (): Run => ({ ...begin(), path:['arrival'] })
export const scene = (r: Run) => resolveScene(r.path.at(-1)!, r.path)
export const last = (r: Run, sc: Scene) => r.page === sc.pages.length - 1
export function choices(r: Run, sc: Scene) {
  return r.phase === 'read' && last(r, sc) && Array.isArray(sc.next) ? sc.next : []
}
export function history(r: Run) {
  return r.path.map((id, i) => resolveScene(id, r.path.slice(0, i + 1)))
}
export function evidence(r: Run) {
  return history(r).flatMap((s, i) => s.item && (i < r.path.length - 1 || last(r, s)) ? [s.item] : [])
}

export function infer(r:Run,a:InquiryAction):Run {
  const key = scene(r).theory
  if (r.phase !== 'read' || !key || !r.inquiry) return r
  if (a.type==='pin' && !evidence(r).includes(a.key)) return r
  const inquiry = reason(theories[key],r.inquiry,a)
  return inquiry === r.inquiry ? r : {...r,inquiry}
}

function enter(run: Run, id: string): Run {
  const path = [...run.path, id]
  const extras = Object.hasOwn(theories,id) ? {inquiry:blankInquiry()} : {}
  return { ...begin(), path, ...extras, phase: id === 'cut' ? 'curtain' : 'read', manual: run.manual }
}

export function proceed(r: Run, choice?: string): Run {
  const sc = scene(r)
  if (r.phase === 'curtain') return { ...r, phase: sc.next ? 'read' : 'film' }
  if (r.phase === 'board' && r.board && sc.game && solved(sc.game, r.board)) return finishTrial(r, false)
  if (r.phase !== 'read') return r
  if (sc.theory && (!r.inquiry || !proved(theories[sc.theory],r.inquiry))) return r
  if (choice) return choices(r, sc).some(([to]) => choice === to) ? enter(r, choice) : r
  if (!last(r, sc)) return { ...r, page: r.page + 1 }
  if (sc.game) return { ...r, phase: 'board', board: startBoard(sc.game, r.path) }
  if (!sc.next) return { ...r, phase: 'curtain' }
  return typeof sc.next === 'string' ? enter(r, sc.next) : r
}

export function finishTrial(r: Run, assisted: boolean) {
  const sc = scene(r)
  if (r.phase !== 'board' || !sc.game || !r.board || typeof sc.next !== 'string') return r
  if (!assisted && !solved(sc.game, r.board)) return r
  const next = enter(r, sc.next)
  if (!assisted) next.manual = [...r.manual, sc.game]
  return next
}

export function rewind(r: Run, at: number, page = 0): Run {
  if (at < 0 || at >= r.path.length) return r
  const path = r.path.slice(0, at + 1)
  const s = resolveScene(path[at], path)
  if (page < 0 || page >= s.pages.length) return r
  const prior = history(r).slice(0, at).map(t => t.game)
  return { ...begin(), path, page, ...(s.theory ? {inquiry:blankInquiry()} : {}), manual: r.manual.filter(game => prior.includes(game)) }
}

export function previous(r: Run) {
  if (r.phase === 'board') return { ...r, phase: 'read' as const, board: undefined }
  if (r.page > 0) return { ...r, page: r.page - 1 }
  const prev = history(r).findLastIndex((s, i) => i < r.path.length - 1 && !s.game)
  return prev < 0 ? r : rewind(r, prev, history(r)[prev].pages.length - 1)
}

export function record(shelf: Shelf, run: Run): Shelf {
  const s = { ...shelf, run }
  if (run.phase === 'read') {
    const sc = scene(run)
    const art = sc.pages[run.page][0]
    if (!s.plates.includes(art)) s.plates = [...s.plates, art]
    if (sc.item && last(run, sc) && !s.collection.includes(sc.item)) s.collection = [...s.collection, sc.item]
  }
  if (run.manual.some(k => !s.solved.includes(k))) s.solved = [...new Set([...s.solved, ...run.manual])]
  if (run.phase === 'done') {
    s.plates = [...new Set([...s.plates, ...film(run.path).map(f => f[0]), 'KV-01'])]
    s.reels = { ...s.reels, [run.path.at(-1)!]: run.path }
    s.carry ??= run.path
  }
  return s
}

function validPath(p: string[], completed = false) {
  if (!Array.isArray(p) || p.length > 200 || !['rain','arrival'].includes(p[0])) return false
  for (let i = 1; i < p.length; i++) {
    const next = resolveScene(p[i - 1], p.slice(0, i)).next
    if (Array.isArray(next) ? !next.some(([id]) => id === p[i]) : !next || next !== p[i]) return false
  }
  return !completed || Object.hasOwn(endings, p.at(-1)!)
}

function validRun(r: Run) {
  if (!r || !validPath(r.path) || !Number.isInteger(r.page) || !Array.isArray(r.manual)) return false
  const sc = scene(r)
  if (sc.theory) {
    if (r.phase!=='read' || !r.inquiry || !validInquiry(theories[sc.theory],r.inquiry)) return false
    const found=evidence(r)
    if (!r.inquiry.selected.every(k=>found.includes(k))) return false
  } else if (r.inquiry !== undefined) return false
  if (!sc.pages[r.page] || !Number.isFinite(r.position) || r.position < 0) return false
  const games = history(r).slice(0, -1).map(s => s.game).filter(Boolean)
  if (r.manual.some(k => !games.includes(k)) || new Set(r.manual).size !== r.manual.length) return false
  switch (r.phase) {
    case 'read': return true
    case 'board': return sc.game && last(r, sc) && !!r.board && isBoard(sc.game, r.board)
    case 'curtain': return !!sc.curtain && (sc.next ? r.page === 0 : last(r, sc))
    case 'film': case 'done': return !sc.next && last(r, sc) && r.position <= film(r.path).length * frameSeconds
    default: return false
  }
}

export function restore(data: string | null): Shelf {
  if (!data) return emptyShelf()
  try {
    const s: Shelf = JSON.parse(data)
    const out = emptyShelf()
    out.muted = s.muted === true
    if (Array.isArray(s.plates)) out.plates = gallery.filter(k => s.plates.includes(k))
    if (Array.isArray(s.collection)) out.collection = Object.keys(exhibits).filter(k => s.collection.includes(k))
    if (Array.isArray(s.solved)) out.solved = (Object.keys(names) as Trial[]).filter(k => s.solved.includes(k))
    if (s.carry && validPath(s.carry, true)) out.carry = s.carry
    for (const id of Object.keys(endings)) {
      const p = s.reels?.[id]
      if (p && validPath(p, true) && p.at(-1) === id) out.reels[id] = p
    }
    if (s.run && validRun(s.run)) out.run = s.run
    return out
  } catch {
    return emptyShelf()
  }
}
