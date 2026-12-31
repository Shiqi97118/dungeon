import { useEffect, useEffectEvent, useMemo, useState } from 'react'
import { film, inheritance, letter } from './epilogue.ts'
import { endings } from './story.ts'
import { frameSeconds, type Run } from './state.ts'
import { exportCarry } from './Album.tsx'
import { Art, Icon } from './Decor.tsx'
import './after.css'

export function Curtain({ line, paused, next }: { line: string, paused: boolean, next: () => void }) {
  const end = useEffectEvent(next)
  useEffect(() => {
    if (paused) return
    const id = window.setTimeout(() => end(), 5400)
    return () => clearTimeout(id)
  }, [paused])
  return <button className="curtain" onClick={next}><span>{line}</span><Icon name="chevron"/></button>
}

function time(seconds: number) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2,'0')
}

export function Reel({ run, set, paused }: { run: Run, set: (r: Run) => void, paused: boolean }) {
  const frames = useMemo(() => film(run.path), [run.path])
  const title = endings[run.path.at(-1)!][0]
  const duration = frames.length * frameSeconds
  const [playing, play] = useState(true)
  const index = Math.min(frames.length-1, Math.floor(run.position / frameSeconds))
  const seek = (t: number) => set({ ...run, position: Math.min(t, duration), phase: t >= duration ? 'done' : 'film' })
  const tick = useEffectEvent((dt: number) => seek(run.position + dt))
  useEffect(() => {
    if (paused || !playing) return
    let t = performance.now()
    const id = window.setInterval(() => {
      const now = performance.now()
      if (!document.hidden) tick(Math.min((now-t) / 1000, 0.5))
      t = now
    }, 250)
    return () => clearInterval(id)
  }, [paused, playing])
  return <div className="reel">
    <Art id={frames[index][0]} className="mist"/>
    <Art key={frames[index][0]} id={frames[index][0]} className="film-art"/>
    <div className="film-script">
      <h2 className="film-heading">{title}</h2>
      <div className="credits" key={index}>
        <p aria-live="polite">{frames[index][1]}</p>
      </div>
      <div className="transport glass">
        <button aria-label={playing ? '暂停终幕' : '播放终幕'} onClick={() => play(!playing)}><Icon name={playing ? 'pause' : 'play'}/></button>
        <time>{time(run.position)}</time>
        <input type="range" aria-label="终幕进度" aria-valuetext={time(run.position)} min={0} max={duration} value={run.position} step="0.1" onChange={e => seek(+e.target.value)} />
        <time>{time(duration)}</time>
        <button onClick={() => seek(duration)} aria-label="跳至结局" className="skip"><Icon name="skip"/></button>
      </div>
    </div>
  </div>
}

export function Mail({ path }: { path: string[] }) {
  return <article className="letter">
    <div className="postmark"><Art id="KV-01"/><span>卡尔维斯</span></div>
    {letter(path).map((p, i) => <p key={i}>{p}</p>)}
    <footer>玛琳修女　亲笔</footer>
  </article>
}

type DoneProps = {
  path: string[], carry?: string[], count: number, replaying: boolean, choose: () => void,
  back: () => void, mail: () => void, route: () => void, play: () => void
}
export function Resolution({ path, carry, count, replaying, choose, back, mail, route, play }: DoneProps) {
  const { ending, title, paper, ludo } = inheritance(path)
  const selected = path.join('/') === carry?.join('/')
  const [confirm, ask] = useState(false)
  return <div className="ending">
    <Art id={endings[ending][1]} className="mist"/>
    <Art id={endings[ending][1]} className="ending-art"/>
    <div className="ending-inner">
      <small>灰港　结局 {count} / {Object.keys(endings).length}</small>
      <h1>{title}</h1>
      <p>{ludo === 'lost' ? '卢多沉入暗流' : ludo === 'rescued' ? '卢多被你救下' : '卢多获救归来'}　·　{paper === 'keeper' ? '借据托给伊芙琳' : paper === 'miner' ? '借据锁入铁箱' : '借据留在酒馆'}</p>
      <button className="primary mail-btn" onClick={mail}><Icon name="letter"/>拆开来信</button>
      {selected ? <button className="text-link chosen" onClick={() => exportCarry(path)}><Icon name="download"/>保存已选的续章记录</button> :
        confirm ? <div className="replacement"><p>替换续章记录《{carry && inheritance(carry).title}》？</p>
          <div><button onClick={() => { choose(); ask(false) }}>确定替换</button><button onClick={() => ask(false)}>取消</button></div></div> :
          <button className="text-link" onClick={() => ask(true)}>选作续章记录</button>}
      <nav>
        <button onClick={play}>重看终幕</button>
        {!replaying && <button onClick={route}>回溯选择</button>}
        <button onClick={back}>{replaying ? '返回图鉴' : '返回封面'}</button>
      </nav>
    </div>
  </div>
}
