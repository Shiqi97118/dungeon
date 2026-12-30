import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { painting, pictures } from '../src/theatre/art.ts'
import { endings, items, names } from '../src/theatre/story.ts'
import { begin, choices, emptyShelf, evidence, finishTrial, last, previous, proceed, record, restore, rewind, scene } from '../src/theatre/state.ts'
import { flow, isBoard, move, pipes, solved, startBoard } from '../src/theatre/trials.ts'
import { film, inheritance, letter } from '../src/theatre/epilogue.ts'

const solutions = {
  lamps: [0, 3, 4], winch: [0, 0, 0, 1], tune: [0, 2, 1, 0], seal: [0, 4, 1, 2, 3, 6, 5, 8],
  pipes: [0, 0, 0, 1, 1, 1, 2, 2, 3, 4, 4, 4, 5, 7, 8], dial: [1, 1, 1, 3, 3],
}
function play(r) {
  const game = scene(r).game
  const seq = solutions[game].filter(n => !(game === 'pipes' && r.path.includes('miner') && n === 0)
    && !(game === 'dial' && r.path.includes('keeper') && n === 1))
  for (const n of seq) {
    assert.ok(!solved(game, r.board))
    r = { ...r, board: move(game, r.board, n) }
  }
  return r
}

test('六道机关需要操作，解法覆盖守井人、镇长和留港路线', () => {
  for (const key of Object.keys(names)) for (const branch of ['harbor', 'miner', 'keeper']) {
    const r = { path: [branch, { lamps: 'lantern', winch: 'wind', tune: 'child', pipes: 'gate', seal: 'seal', dial: 'dial' }[key]], board: startBoard(key, [branch]) }
    assert.equal(solved(key, r.board), false)
    const final = play(r).board
    assert.ok(isBoard(key, final))
    assert.ok(solved(key, final), key + '/' + branch)
  }
  assert.equal(startBoard('pipes', ['miner']).v[0], pipes[0])
  assert.equal(startBoard('dial', ['keeper']).v[0], 9)
  assert.equal(flow([12, 6, 12, 5, 9, 5, 5, 10, 9]).open, false, '禁止只接通最左三格的捷径')
  assert.equal(flow(pipes).wet.length, 9)
  assert.equal(move('tune', startBoard('tune', []), 1).misses, 1)
})

function arrive(to) {
  const choices = to.split(' ')
  let r = begin()
  while (r.path.length <= 55) {
    const sc = scene(r)
    if (r.phase === 'curtain') r = proceed(r)
    while (!last(r, sc)) r = proceed(r)
    if (!sc.next) { assert.equal(choices.length, 0); return r }
    if (sc.game) r = proceed(play(proceed(r)))
    else if (typeof sc.next === 'string') r = proceed(r)
    else {
      const id = choices.shift()
      assert.ok(id && sc.next.some(([to]) => to === id))
      r = proceed(r, id)
    }
  }
  throw Error('Encountered a loop')
}
const savedRoute = 'songbird quay wind lane child hall printer north keeper trust valve returning'
const lostRoute = 'landlady quay blade cut lane wall hall printer north miner witness publish'

test('从首句枚举全部可选路线，验证每种结局的因果条件和沿途证据', t => {
  let count = 0
  const found = new Set(), games = new Set(), endingsSeen = new Set()
  function walk(r) {
    const s = scene(r)
    assert.ok(s, r.path.at(-1))
    assert.equal(new Set(r.path).size, r.path.length, '不得重复造访而卡死')
    if (r.phase === 'curtain') r = proceed(r)
    for (const [art, speaker, line] of s.pages) {
      assert.ok(art && speaker && line)
      assert.ok(pictures.includes(art), art)
      if (r.path.includes('cut')) assert.notEqual(speaker, '卢多')
    }
    if (s.item) { assert.ok(items[s.item]); found.add(s.item) }
    while (!last(r, s)) r = proceed(r)
    if (s.game) {
      games.add(s.game)
      const b = proceed(r)
      assert.equal(b.phase, 'board')
      assert.equal(finishTrial(b, false), b)
      const n = proceed(play(b))
      assert.equal(n.path.at(-1), s.next)
      return walk(n)
    }
    if (s.next) {
      if (typeof s.next === 'string') return walk(proceed(r))
      assert.ok(choices(r, s).length)
      assert.equal(proceed(r), r, '选项不允许误点剧情直接跳过')
      const exits = choices(r, s).map(([id]) => id)
      if (r.path.at(-1) === 'valve') assert.equal(exits.includes('returning'), r.path.includes('kept') && r.path.includes('trust'))
      if (r.path.at(-1) === 'witness') {
        assert.equal(exits.includes('register'), r.path.includes('printer'))
        assert.equal(exits.includes('dinner'), r.path.includes('auction'))
      }
      for (const [to] of s.next) walk(proceed(r, to))
      return
    }
    const ending = r.path.at(-1)
    const carry = inheritance(r.path)
    assert.equal(carry.ending, ending)
    if (carry.ludo === 'lost') assert.ok(!carry.wentBelowTogether && ending !== 'returning')
    if (r.path.includes('north')) assert.ok(r.path.indexOf('roadback') < r.path.indexOf('homeward') && r.path.includes('roadback'))
    assert.ok(film(r.path).length > 15 && letter(r.path).length >= 4)
    assert.equal(proceed(proceed(r)).phase, 'film')
    endingsSeen.add(ending)
    for (const [art] of film(r.path)) assert.ok(pictures.includes(art), art)
    count++
  }
  walk(begin())
  t.diagnostic(count + ' 条可完成路径')
  assert.deepEqual(endingsSeen, new Set(Object.keys(endings)))
  assert.deepEqual(found, new Set(Object.keys(items)))
  assert.deepEqual(games, new Set(Object.keys(names)))
})

test('回溯只撤回本轮事实，解锁保留。另一种结局不会覆盖已选续章记录', () => {
  const saved = arrive(savedRoute)
  const lost = arrive(lostRoute)
  const s = record(record(emptyShelf(), saved), { ...saved, phase: 'done' })
  const t = record(s, { ...lost, phase: 'done' })
  const back = rewind(saved, saved.path.indexOf('crossing'), 1)
  assert.equal(evidence(back).includes('home'), false)
  assert.equal(evidence(back).includes('badge'), false)
  assert.deepEqual(back.manual, ['lamps'])
  assert.equal(proceed(back, 'returning'), back)
  assert.equal(previous(begin()).path[0], 'rain')
  assert.deepEqual(restore(JSON.stringify(t)).carry, saved.path)
  assert.deepEqual(Object.keys(t.reels), ['returning', 'publish'])
  assert.deepEqual(record(t, back).carry, saved.path)
})

test('半途的铜印和已选碎片能恢复。损坏的进度不冒充结局，也不销毁图鉴', () => {
  const full = arrive(savedRoute.replace('valve returning', 'witness publish'))
  let r = proceed(rewind(full, full.path.indexOf('seal')))
  r = { ...r, board: move('seal', r.board, 4) }
  const s = record({ ...emptyShelf(), collection: ['bill'] }, r)
  assert.deepEqual(restore(JSON.stringify(s)).run, r)
  assert.ok(!finishTrial(r, true).manual.includes('seal'))
  s.run.board.v[0] = 99
  assert.equal(restore(JSON.stringify(s)).run, undefined)
  s.run = { ...begin(), path: ['rain', 'publish'] }
  assert.deepEqual(restore(JSON.stringify(s)).collection, ['bill'])
  assert.equal(restore(JSON.stringify(s)).run, undefined)
  assert.deepEqual(restore('{'), emptyShelf())
})

test('图鉴与卷末回放均有实际图片和配乐，不依赖远端', () => {
  const all = [savedRoute, lostRoute,
    'landlady lane wall auction spy printer harbor silence witness register',
    'songbird quay wind auction seal harbor trust witness dinner deal',
    'songbird quay blade cut hall harbor valve oracle',
    'songbird quay wind lane child hall printer north keeper trust valve break',
  ]
  const unlocked = new Set()
  for (const to of all) {
    const r = arrive(to)
    for (const [art] of film(r.path)) unlocked.add(art)
    r.path.forEach((_, i) => scene(rewind(r, i)).pages.forEach(([art]) => unlocked.add(art)))
  }
  unlocked.add('KV-01')
  assert.deepEqual(new Set(pictures), unlocked)
  assert.equal(pictures.length, new Set(pictures).size)
  for (const p of [...pictures, 'front']) assert.ok(existsSync('public/' + painting(p).path), p)
  for (const [, art] of Object.values(items)) assert.ok(unlocked.has(art), art)
  assert.ok(existsSync('public/audio/undertow.mp3'))
})
