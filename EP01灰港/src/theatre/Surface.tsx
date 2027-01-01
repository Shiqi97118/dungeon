import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from './Decor.tsx'
import './surface.css'

const options = {
  quiet: ['减少动态效果', '(prefers-reduced-motion: reduce)'],
  solid: ['降低透明度', '(prefers-reduced-transparency: reduce)'],
  contrast: ['增强对比度', '(prefers-contrast: more)'],
}
type Switch = keyof typeof options
const switches = Object.keys(options) as Switch[]
type Settings = { size: number } & Record<Switch, boolean>
const defaults: Settings = { size: 1, quiet: false, solid: false, contrast: false }
function initial(key:string): Settings {
  const value = {...defaults}
  try {
    const raw = JSON.parse(localStorage.getItem(key) || '{}')
    if ([0,1,2].includes(raw.size)) value.size = raw.size
    for (const id of switches) value[id] = raw[id] === true
  } catch { /* Reading and playing are independent of preference storage. */ }
  return value
}
function system() {
  return {
    quiet: matchMedia(options.quiet[1]).matches,
    solid: matchMedia(options.solid[1]).matches,
    contrast: matchMedia(options.contrast[1]).matches,
  }
}
export function useDisplay(key='iselan.ep01.display') {
  const [prefs, set] = useState(()=>initial(key))
  const [os, update] = useState(system)
  useEffect(() => {
    const queries = switches.map(k => matchMedia(options[k][1]))
    const onChange = () => update(system())
    queries.forEach(m => m.addEventListener('change', onChange))
    return () => queries.forEach(m => m.removeEventListener('change', onChange))
  }, [])
  const flags = switches.filter(k => os[k] || prefs[k])
  function change(value: Settings) {
    set(value)
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* In-memory only. */ }
  }
  return { prefs, os, flags, change }
}

export function Display({ prefs, os, change }: ReturnType<typeof useDisplay>) {
  return <div className="display-options">
    <p className="reading-sample">渡船一晃，你习惯性地伸手去扶身边的人。手伸出去才发现，旁边的座位空着。</p>
    <nav className="tabs" aria-label="剧情字号">{['小号','标准','大号'].map((size,i) =>
      <button key={size} aria-pressed={prefs.size===i} onClick={()=>change({...prefs,size:i})}>{size}</button>
    )}</nav>
    {switches.map(id=><button key={id} role="switch" className="row" aria-checked={prefs[id]||os[id]}
      onClick={()=>change({...prefs,[id]:!prefs[id]})} disabled={os[id]}>
      {options[id][0]}{os[id] && <small>跟随系统</small>}<i className="toggle"/>
    </button>)}
  </div>
}

export function Fullscreen() {
  const [full, update] = useState(!!document.fullscreenElement)
  useEffect(() => {
    const refresh = () => update(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', refresh)
    return () => document.removeEventListener('fullscreenchange', refresh)
  }, [])
  if (!document.fullscreenEnabled) return null
  return <button className="row" onClick={() => {
    void (full ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {})
  }}><Icon name={full ? 'exit' : 'open'}/>{full ? '退出全屏' : '全屏'}</button>
}

const titles = {
  menu:'菜单', route:'行程回溯', notes:'随身手记', album:'灰港图鉴', restart:'重新开始？',
  art:'原画', mail:'卷末来信', info:'关于灰港', storage:'本机存档',
  display:import.meta.env.MODE==='rehearsal'?'阅读与显示':'设置',feedback:'意见反馈',share:'分享灰港',
}
export type Modal = keyof typeof titles
type Props = { type: Modal, children: ReactNode, close: () => void, quiet: boolean, back?: () => void }

// Only the sheet's title area drags. The body keeps native momentum scrolling.
export function Panel({ type, close, children, quiet, back }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const handle = useRef<HTMLDivElement>(null)
  const closeAction = useRef(close)
  const dismiss = useRef(close)
  const reduced = useRef(quiet)
  useLayoutEffect(()=>{ closeAction.current = close; reduced.current=quiet })
  useLayoutEffect(() => {
    const el = dialog.current!
    const grip = handle.current
    el.showModal()
    const compact = () => !!grip && getComputedStyle(grip).touchAction === 'none'
    let y = 0, speed = 0, height = el.offsetHeight, frame = 0, leaving = false
    let drag: {id:number, x:number, start:number, base:number, moving:boolean} | undefined
    let samples: [number,number][] = []
    let exit: Animation | undefined
    function paint() {
      el.style.transform = 'translate3d(0,'+y+'px,0)'
      el.style.setProperty('--veil',String(Math.min(1,Math.max(0,1-y/height))))
    }
    function settle(out: boolean, velocity = 0) {
      cancelAnimationFrame(frame)
      leaving = out
      el.toggleAttribute('data-falling',out)
      const goal = out ? height + 30 : 0
      speed = velocity
      const w = 23, damping = Math.abs(speed) > 850 ? .88 : 1
      let last = performance.now()
      function tick(now: number) {
        let elapsed = Math.min(.05, (now-last)/1000)
        last = now
        // Integrate in short steps so a dropped frame cannot destabilize a flick.
        while (elapsed > 0) {
          const dt = Math.min(.004, elapsed)
          speed += ((goal-y)*w*w - 2*damping*w*speed)*dt
          y += speed*dt
          elapsed -= dt
        }
        if (Math.abs(goal-y)<.4 && Math.abs(speed)<9 || (out && y>=height)) {
          if (out) closeAction.current()
          else { y=0; speed=0; paint(); el.style.removeProperty('transform') }
        } else { paint(); frame=requestAnimationFrame(tick) }
      }
      frame=requestAnimationFrame(tick)
    }
    dismiss.current = () => {
      if (leaving) return
      if (reduced.current) return closeAction.current()
      if (compact()) { height=el.offsetHeight; settle(true); return }
      leaving = true
      exit = el.animate([{opacity:1,scale:1},{opacity:0,scale:type==='menu' ? .94 : .982}],{duration:140,fill:'forwards'})
      exit.onfinish = () => closeAction.current()
    }
    function down(e: PointerEvent) {
      const target=e.target as Element
      if (!compact() || !e.isPrimary || e.button!==0 || target.closest('button')) return
      if (!grip!.contains(target)) {
        // A flick can move the grip by more than its own height between touch sampling
        // and dispatch. Catch a second finger landing where the top edge just was.
        if (!leaving || target!==el) return
        const distance=el.getBoundingClientRect().top-e.clientY
        if (distance<0 || distance>Math.min(160,32+Math.abs(speed)*.035)) return
      }
      cancelAnimationFrame(frame)
      el.removeAttribute('data-falling')
      leaving=false
      height=el.offsetHeight
      drag={id:e.pointerId,x:e.clientX,start:e.clientY,base:y,moving:false}
      samples=[[e.timeStamp,e.clientY]]
      grip!.setPointerCapture(e.pointerId)
    }
    function move(e: PointerEvent) {
      if (!drag || drag.id!==e.pointerId) return
      const dy=e.clientY-drag.start
      if (!drag.moving && (Math.abs(dy)<9 || Math.abs(e.clientX-drag.x)>Math.abs(dy))) return
      drag.moving=true
      const d=drag.base+dy
      y=d>=0 ? d : .55*d*height/(height-.55*d)
      samples.push([e.timeStamp,e.clientY])
      while (samples.length>2 && samples[1][0]<e.timeStamp-85) samples.shift()
      cancelAnimationFrame(frame)
      frame=requestAnimationFrame(paint)
    }
    function up(e: PointerEvent) {
      if (!drag || drag.id!==e.pointerId) return
      const [t,p]=samples[0]
      const flick=drag.moving && e.type==='pointerup' && e.timeStamp-samples.at(-1)![0]<90
      const velocity=flick ? Math.max(-2600,Math.min(2600,1000*(e.clientY-p)/Math.max(12,e.timeStamp-t))) : 0
      const projected=y+velocity/1000*.998/(1-.998)
      const out=drag.moving && e.type==='pointerup' && y>0 && projected>height*.46
      if (!reduced.current) settle(out,velocity)
      else if (out) dismiss.current()
      else { cancelAnimationFrame(frame); y=0; paint(); el.style.removeProperty('transform') }
      drag=undefined
    }
    if (compact() && !reduced.current) { y=height; paint(); settle(false) }
    if (grip) el.addEventListener('pointerdown',down,true)
    grip?.addEventListener('pointermove',move)
    grip?.addEventListener('pointerup',up)
    grip?.addEventListener('pointercancel',up)
    grip?.addEventListener('lostpointercapture',up)
    return () => {
      cancelAnimationFrame(frame)
      exit?.cancel()
      el.removeEventListener('pointerdown',down,true)
      grip?.removeEventListener('pointermove',move)
      grip?.removeEventListener('pointerup',up)
      grip?.removeEventListener('pointercancel',up)
      grip?.removeEventListener('lostpointercapture',up)
      el.close()
    }
  }, [type])
  return <dialog ref={dialog} aria-label={titles[type]} className={'panel panel-'+type}
    onCancel={e=>{e.preventDefault(); dismiss.current()}} onClick={e=>{if (e.target===dialog.current) dismiss.current()}}>
    <div className="sheet">
      <div className="sheet-head" ref={handle}>
        {back && <button className="round return-menu" aria-label={type==='feedback'||type==='share'?'返回设置':'返回菜单'} onClick={back}><Icon name="back"/></button>}
        <h2>{titles[type]}</h2>
        <button className="round close" aria-label="关闭" onClick={()=>dismiss.current()}><Icon name="close"/></button>
      </div>
      <div className="sheet-body">{children}</div>
    </div>
  </dialog>
}
