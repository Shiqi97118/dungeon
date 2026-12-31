import { useEffect, useState } from 'react'
import { names, type Trial } from './story.ts'
import { flow, move, rules, solved, startBoard, tune, type Board } from './trials.ts'
import { Icon } from './Decor.tsx'
import { bell, note, tap } from './sound.ts'
import './mechanism.css'

// Shared metal and glass belong to the mechanism itself, never to the surrounding controls.
function Brass() {
  return <svg width="0" height="0" aria-hidden="true" className="materials">
    <defs>
      <linearGradient id="brass">
        <stop stopColor="#523525"/><stop offset=".14" stopColor="#b58343"/>
        <stop offset=".28" stopColor="#f4cc87"/><stop offset=".45" stopColor="#9f6234"/>
        <stop offset=".78" stopColor="#48291c"/><stop offset="1" stopColor="#d1a46b"/>
      </linearGradient>
      <radialGradient id="lamp-light" cy=".72" r=".74">
        <stop stopColor="#fff6b6"/><stop offset=".5" stopColor="#ffb431"/>
        <stop offset="1" stopColor="#903d13"/>
      </radialGradient>
      <linearGradient id="lamp-glass" x2=".85" y2="1">
        <stop stopColor="#18252a"/><stop offset=".45" stopColor="#425057"/><stop offset="1" stopColor="#0a1114"/>
      </linearGradient>
    </defs>
  </svg>
}
function Lantern({ lit }: { lit: boolean }) {
  return <svg viewBox="0 0 70 150" fill="url(#brass)" stroke="#704523" strokeWidth=".75" aria-hidden="true">
    <path stroke="#daaa71" d="M35 0v25" strokeWidth="1.8"/>
    <circle cx="35" cy="29" r="6" fill="none" strokeWidth="2" stroke="#ca995d"/>
    <path d="M27 40v-7h16v7l20 17v4H7v-4z"/>
    <path d="M7 57h56M27 40h16m-11 0-9 17m15-17 9 17" stroke="#f0cd85" fill="none"/>
    <path d="M8 62h54l-5 53H13z" fill={lit?'url(#lamp-light)':'url(#lamp-glass)'} stroke="#f4be78"/>
    <path d="M13 67h11l-7 22zM29 66h12L30 79Z" fill="#fff" opacity=".21" stroke="none"/>
    {lit ? <path d="M37 78c4 17-13 15-9 27s20 2 12-10l-1 5c-3-7 6-10-2-22" fill="#fffde7" stroke="none"/> :
      <path d="M30 114v-8h10v8m-5-8v-5" stroke="#b4834c" fill="#855731"/>}
    <path d="M6 59h58v5H6zM9 63h3l4 51h-4zm49 0h3l-3 51h-4zm-36 0h3l2 51h-3zm23 0h3l-2 51h-3zM9 114h52v4l-15 10H24L9 118zM30 128h10v5h-10zm2 6h6l-3 5z"/>
    <path d="M10 115h50M26 128h18" stroke="#ffda99"/>
  </svg>
}
function Chime() {
  return <svg viewBox="0 0 80 86" fill="url(#brass)" stroke="#c39664" strokeWidth="1.2" aria-hidden="true">
    <circle cx="40" cy="10" r="6" fill="none" strokeWidth="2.5"/>
    <circle cx="40" cy="70" r="7"/>
    <path d="M9 64c16-10-2-48 31-48s15 38 31 48zM8 64h64v5H8Z"/>
    <path d="M19 53h42M29 23h22M22 49h36M40 35l5 7-5 7-5-7z" stroke="#f7ce7c" fill="none" />
  </svg>
}
function Ship({ n }: { n?: number }) {
  const box = n === undefined ? '0 0 300 300' : [n % 3 * 100, Math.floor(n / 3) * 100, 100, 100].join(' ')
  return <svg viewBox={box} fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
    <circle cx="150" cy="150" r="140" strokeWidth="7"/>
    <circle cx="150" cy="150" r="128" strokeDasharray="2 9" />
    <path d="M40 184c56 15 133 22 220-4l-37 46H81zM49 188q94 44 199 5m-178 14 147 11M120 49v148m61-115v115M120 64 42 183m139-84 64 85M70 102h90m-83 41h83m-91 37h86m-73-76q16 16 0 37m8 5q11 18-3 31m66-73q14 17-2 37m0 3q13 17-5 35M177 104q-10 36-15 69 22-10 56-3-25-25-41-66z"/>
    <path d="M122 51l39 10-39 11zm61 29 27 10-27 5z" fill="currentColor" />
    <path d="M78 234q12 10 24 0 12 10 24 0 12 10 24 0 12 10 24 0 12 10 24 0 12 10 24 0M103 247q10 9 20 0 10 9 20 0 10 9 20 0 10 9 20 0 10 9 20 0" />
    <path d="M58 77l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM224 64v23m-11-12h22M39 151h22m-11-11v22M151 268h1"/>
  </svg>
}

function Disc({ gear, v }: { gear: boolean, v: number[] }) {
  return <svg viewBox="-140 -140 280 280" className="instrument" aria-hidden="true" fill="none" stroke="currentColor">
    {[128, 124, 109, 105, 69, 65, 39, 35, 17, 12].map(r => <circle key={r} r={r} fill={r === 65 || r === 12 ? '#392918' : 'none'}/>)}
    {Array.from({ length: 60 }, (_, i) => <path key={i} transform={'rotate(' + i * 6 + ')'} d={i % 5 ? 'M0-123v6' : 'M0-123v13'} strokeWidth={i % 5 ? 1 : 3}/>)}
    {gear && <g className="needle" style={{ transform: 'rotate(' + v[0] * 30 + 'deg)' }}>
      {Array.from({ length: 12 }, (_, i) => <g key={i} transform={'rotate(' + i * 30 + ')'}>
        <path d="M-7-105 0-113 7-105 3-35 0-26-3-35Z" fill={i ? '#765630' : '#ec634b'}/>
        <circle cy="-91" r="3.5" fill="#ffde97"/>
      </g>)}
      <path d="M-9-106 0-123 9-106 0-92Z" stroke="#ffccb0" fill="#ff513a" />
    </g>}
    {!gear && [10, 12].map((n, ring) => <g key={n} className="needle" style={{ transform: 'rotate(' + -v[1-ring] * (360/n) + 'deg)' }}>
      {Array.from({ length: n }, (_, i) => <text key={i} transform={'rotate(' + (i+1) * 360/n + ')'} y={ring ? -43 : -80} textAnchor="middle" fontSize={ring ? 16 : 21} fill="#f5d59c" stroke="none">{i+1}</text>)}
    </g>)}
    <path d="M0-33 6-6 31 0 6 6 0 33-6 6-31 0-6-6Z" fill="#d8ae62" />
    <path d="M-11-139 0-123 11-139Z" fill="#f0d18b"/>
    {!gear && <path d="M-14-106h28v71h-28z" stroke="#ff865e" strokeWidth="2"/>}
  </svg>
}

type Props = {
  game: Trial, path: string[], board: Board, update: (b: Board) => void,
  finish: (assisted: boolean) => void, paused: boolean,
}
export default function Mechanism({ game, path, board, update, finish, paused }: Props) {
  const [hint, setHint] = useState(false)
  const [assist, setAssist] = useState(false)
  const [demo, setDemo] = useState<number | null>(null)
  const [showSeal, setShowSeal] = useState(false)
  const { v, selected, misses, turns } = board
  // Keep the physical direction when the pointer passes twelve or the last tick.
  const [rotation, turn] = useState(v)
  const done = solved(game, board)
  const [instruction, tip, success] = rules[game]
  const active = demo !== null && demo % 2 === 0 ? tune[demo / 2] : -1
  useEffect(() => {
    if (demo === null || paused) return
    if (active >= 0) note(active)
    const t = window.setTimeout(() => setDemo(demo < tune.length * 2 - 1 ? demo + 1 : null), active < 0 ? 190 : 510)
    return () => clearTimeout(t)
  }, [active, demo, paused])
  const act = (n: number) => {
    if (done || demo !== null) return
    const next = move(game, board, n)
    if (game === 'winch') turn(([x]) => [x + (n === 0 ? 3 : -2)])
    if (game === 'dial') turn(a => a.map((x, i) => i === Math.floor(n / 2) ? x + (n % 2 ? 1 : -1) : x))
    if (game === 'tune') note(n)
    else if (game === 'lamps') bell(next.v[n] ? 392 : 164, 0.35)
    else tap()
    update(next)
    if (solved(game, next)) { setHint(false); setAssist(false); bell(659, 2) }
  }
  const wet = game === 'pipes' ? flow(v).wet : []
  return <section className={'machine m-' + game} role="group" aria-label={names[game]}>
    <div className="machine-content">
      {(game==='lamps' || game==='tune') && <Brass/>}
      <h2>{names[game]}</h2>
      <p className="goal" aria-live="polite">{done ? success : assist ? '让同伴解开？这次不会计入亲手解开的机关。' : hint ? tip : instruction}</p>
      <fieldset className="objects" disabled={done || assist || demo !== null}>
        {game === 'lamps' && <div className="lanterns">{v.map((n, i) =>
          <button key={i} onClick={() => act(i)} aria-label={'第' + (i+1) + '盏'} aria-pressed={!!n} className={n ? 'lit' : ''}>
            <Lantern lit={!!n} />
          </button>)}</div>}
        {game === 'winch' && <>
          <Disc gear v={rotation}/>
          <div className="readout">红标位于 {v[0] || 12} 点</div>
          <div className="machine-controls"><button onClick={() => act(1)}>逆转两齿</button><button onClick={() => act(0)}>顺转三齿</button></div>
        </>}
        {game === 'tune' && <>
          <div className="rhythm">{tune.map((_, i) => <b key={i} className={i < v.length ? 'hit' : ''}>{['低','中','高'][v[i]]}</b>)}</div>
          <div className="chimes">{['低','中','高'].map((pitch, i) =>
            <button key={pitch} onClick={() => act(i)} className={active === i ? 'lit' : ''}><Chime/>{pitch}</button>)}</div>
          <div className="machine-controls"><button onClick={() => { update(startBoard(game, path)); setDemo(0) }}>{demo !== null ? '仔细听…' : '听一遍'}</button>
            <span role="status">{misses && !v.length ? '走音了，从头再来' : demo !== null ? (active >= 0 ? ['低','中','高'][active] : '') : v.length + ' / 4'}</span></div>
        </>}
        {game === 'seal' && <>
          <div className="mosaic">{showSeal ? <Ship/> : v.map((n, i) =>
            <button key={i} className={selected === i ? 'selected' : ''} onClick={() => act(i)} aria-label={'铜片' + (i+1)} aria-pressed={i === selected}><Ship n={n}/></button>)}</div>
          <button className="reference" aria-pressed={showSeal} onClick={() => setShowSeal(!showSeal)}>{showSeal ? '收起原印' : '查看原印'}</button>
        </>}
        {game === 'pipes' && <>
          <div className="pipe-grid">{v.map((n, i) =>
            <button key={i} className={wet.includes(i) ? 'wet' : ''} onClick={() => act(i)} aria-label={'管节' + (i+1) + (wet.includes(i) ? ' 已通水' : '')}>
              <svg viewBox="0 0 100 100" fill="none">{[1,2,4,8].map((dir,j)=>!!(n & dir) &&
                <g key={dir} transform={'rotate(' + 90*j + ' 50 50)'}>
                  <path stroke="#59402b" strokeWidth="31" d="M50 0v50"/>
                  <path stroke="#b68550" strokeWidth="26" d="M50 0v50"/>
                  <path stroke="currentColor" strokeWidth="16" d="M50 0v50"/>
                  <path stroke="#e0af68" strokeWidth="5" d="M32 9h36" />
                </g>)}
                <circle r="16" cx="50" cy="50" fill="currentColor" stroke="#d3a362" strokeWidth="4"/>
                <circle r="7" cx="50" cy="50" stroke="#edd3a3" strokeOpacity=".6"/>
              </svg>
            </button>)}</div>
          <div className="readout" aria-live="polite">水流经过 {wet.length} / 9 节</div>
        </>}
        {game === 'dial' && <>
          <Disc gear={false} v={rotation}/>
          <div className="machine-controls rings">{['船期','粮价'].map((kind,i) => <div key={kind}>
            <button aria-label={kind+'减少'} onClick={()=>act(i*2)}>−</button>
            <span>{kind} {v[i]}{i ? '成' : '天'}</span>
            <button aria-label={kind+'增加'} onClick={()=>act(i*2+1)}>＋</button>
          </div>)}</div>
        </>}
      </fieldset>
      {done ? <button className="primary" onClick={() => finish(false)}>继续 <Icon name="next" /></button> :
        assist ? <div className="machine-controls"><button onClick={() => setAssist(false)}>继续尝试</button><button onClick={() => finish(true)}>请同伴帮忙</button></div> :
        <div className="machine-tools glass">
          <button onClick={() => { setDemo(null); setShowSeal(false); const fresh = startBoard(game, path); turn(fresh.v); update(fresh) }} disabled={!turns && demo === null}>重置</button>
          <button onClick={() => setHint(!hint)}>{hint ? '看规则' : '看提示'}</button>
          <button onClick={() => { setDemo(null); setAssist(true) }}>求助</button>
        </div>}
    </div>
  </section>
}
