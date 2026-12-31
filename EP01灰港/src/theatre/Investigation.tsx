import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import { Art, Icon } from './Decor.tsx'
import { observations } from './observations.ts'
import { exhibits } from './casebook.ts'
import { sites, stopId } from './sites.ts'
import { evidence, infer, previous, type Run } from './state.ts'
import { matched, proved, theories, type InquiryAction } from './theories.ts'
import type { Choice, Scene } from './story.ts'
import './investigation.css'

const places: Record<string,[string,number,number]> = {
  quay:['第七码头',15,66],lane:['低潮街',80,74],hall:['议会档案室',15,15],
  auction:['银舌拍卖行',88,28],works:['旧钟楼',54,23],
  backQuay:['过磅棚',15,66],backWard:['免费诊所',80,74],
}
type Visit = {run:Run, sc:Scene, next:(to?:string)=>void}
type Pin = { id:string, name:string, x:number, y:number, hint:string, done:boolean, clue:string }

export function Survey({run,sc,next}: Visit) {
  const [focus,inspect]=useState<Pin>()
  const [expanded,list]=useState(false)
  const [large,zoom]=useState(true)
  const [edges,showEdges]=useState({left:false,right:false})
  const gauge=useRef<HTMLDivElement>(null)
  const frame=useRef<HTMLDivElement>(null)
  const options=sc.next as Choice[]
  const site=sc.field ? sites[sc.field] : undefined
  const pins:Pin[]=site ? site.points.map(p=>({
    id:stopId(sc.field!,p.key), name:p.label, x:p.x, y:p.y,
    hint:p.optional?'旁证':'', done:run.path.includes(stopId(sc.field!,p.key)), clue:p.key,
  })) : options.map(([id,hint])=>{
    const [name,x,y]=places[id]
    return {id,name,x,y,hint,done:false,clue:''}
  })
  const ready=site && options.some(([id])=>id===site.exit)
  const count=pins.filter(p=>p.done).length
  const image=sc.pages[0][0]

  const first=pins.filter(p=>!p.done).sort((a,b)=>Number(!!a.hint)-Number(!!b.hint) || a.x-b.x)[0]
  const center=first?.x ?? 50
  useLayoutEffect(()=>{
    const el=frame.current!
    if (!site) return
    function refresh() {
      const width=el.scrollWidth, viewport=el.clientWidth, scroll=el.scrollLeft
      const left=scroll>3, right=width-scroll-viewport>3
      showEdges(e=>e.left===left && e.right===right?e:{left,right})
      if (gauge.current) {
        gauge.current.style.width=100*viewport/width+'%'
        gauge.current.style.transform='translateX('+100*scroll/viewport+'%)'
      }
    }
    const place=()=>{
      el.scrollLeft=large?center/100*el.scrollWidth-el.clientWidth/2:0
      refresh()
    }
    place()
    const resize=new ResizeObserver(place)
    resize.observe(el)
    el.addEventListener('scroll',refresh,{passive:true})
    return ()=>{resize.disconnect();el.removeEventListener('scroll',refresh)}
  },[large,site,center])
  function pan(direction:number) {
    const el=frame.current!
    el.scrollBy({left:direction*el.clientWidth*.75,behavior:el.closest('.quiet')?'instant':'smooth'})
  }

  function visit(pin:Pin) {
    list(false)
    if (!site) inspect(pin)
    else if (!pin.done) next(pin.id)
    else inspect(pin.id===focus?.id ? undefined : pin)
  }
  // Preview destinations with number keys as well. Only Enter or the departure button commits a trip.
  const chartKey=useEffectEvent((e:KeyboardEvent)=>{
    if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return
    const pin=pins[Number(e.key)-1]
    if (pin) { e.preventDefault(); inspect(pin) }
    if (e.key==='Enter' && focus && !(e.target instanceof HTMLButtonElement)) {
      e.preventDefault()
      next(focus.id)
    }
  })
  useEffect(()=>{
    if (site) return
    const key=(e:KeyboardEvent)=>chartKey(e)
    document.addEventListener('keydown',key)
    return ()=>document.removeEventListener('keydown',key)
  },[site])
  const question=sc.pages[0][2]
  const selected=site ? focus : focus ?? pins[0]
  return <section className={'survey'+(site?'':' sea-chart')+(site && large?' enlarged':'')} aria-label={site?'现场调查':'灰港地图'}>
    <Art id={image} className="mist"/>
    <div className="finder" ref={frame}>
      <div className="site-picture">
        <Art id={image}/>
        {pins.map((pin,index)=>{
          const active=pin.id===selected?.id
          const optional=!!site && !!pin.hint
          const label=(site ? pin.done?'重看':'查看' : '')+pin.name+(optional?'，旁证':'')
          return <button type="button" key={pin.id} data-to={pin.id} aria-label={label}
            aria-pressed={site && !pin.done ? undefined : active} aria-keyshortcuts={String(index+1)}
            style={{left:pin.x+'%',top:pin.y+'%'}} onClick={()=>visit(pin)}
            className={'pin'+(pin.done?' found':'')+(active?' focused':'')+(optional?' optional':'')}>
            {site ? <>
              <span className="lens"><Icon name={pin.done?'check':'plus'}/></span>
              <span className={'pin-label'+(pin.x>80?' west':'')}>{pin.name}{optional && ' · 旁证'}</span>
              {optional && ready && !pin.done && <small>旁证</small>}
            </> : <span className="destination glass">{pin.name}</span>}
          </button>
        })}
      </div>
    </div>
    {!site && <h2 className="map-title">{question}</h2>}
    {site && <nav className="panning" aria-label="平移现场">
      <button className="round" disabled={!edges.left} aria-label="向左查看" onClick={()=>pan(-1)}><Icon name="back"/></button>
      <div className="track" aria-hidden="true"><div ref={gauge} className="viewport"/>
        {pins.map(p=><i key={p.id} className={p.done?'seen':''} style={{left:p.x+'%'}}/>)}
      </div>
      <button className="round" disabled={!edges.right} aria-label="向右查看" onClick={()=>pan(1)}><Icon name="right"/></button>
    </nav>}
    <footer className={'investigate'+(expanded?' listing':'')+(focus?' inspecting':'')}>
      {selected ? site ?
        <article className="found-note" aria-live="polite">
          <h2>{exhibits[selected.clue][0]}</h2><p>{exhibits[selected.clue][2]}</p>
          <button className="round" aria-label="返回现场" onClick={()=>inspect(undefined)}><Icon name="close"/></button>
        </article> :
        <h2 aria-live="polite">{selected.hint}</h2> :
        <h2>{question}</h2>}
      {site && expanded && <div className="pin-list option-list" aria-label="可调查的物件">
        {pins.map(pin=><button key={pin.id} data-to={pin.id} className={'option pin-link'+(pin.done?' found':'')} onClick={()=>visit(pin)}>
          <span>{pin.name}{pin.hint && <small>{pin.hint}</small>}</span>
          <Icon name={pin.done?'check':'right'}/>
        </button>)}
      </div>}
      {site && !focus && <nav className="survey-tools" aria-label="调查工具">
        <div className="glass">
          <button className="progress" aria-label={'调查清单，已查 '+count+' / '+pins.length} title="调查清单"
            aria-expanded={expanded} onClick={()=>list(!expanded)}>
            <Icon name={expanded?'close':'list'}/>{count} / {pins.length}
          </button>
          <button className="round magnify" aria-label={large?'查看全景':'放大现场'} aria-pressed={large}
            onClick={()=>{list(false);zoom(!large)}}><Icon name={large?'exit':'zoom'}/></button>
        </div>
        {ready && <button type="button" className="primary examine" onClick={()=>next(site.exit)}>
          核对证据<Icon name="next"/>
        </button>}
      </nav>}
      {!site && selected && <button className="primary depart" onClick={()=>next(selected.id)}>前往{selected.name}<Icon name="next"/></button>}
    </footer>
  </section>
}

type ProofProps = Visit & {apply:(r:Run)=>void}
export function Proof({run,sc,apply,next}:ProofProps) {
  const q=theories[sc.theory!], i=run.inquiry!
  const have=evidence(run)
  const prior=run.path.at(-2)
  const mayReturn=prior && Object.hasOwn(sites,prior)
  const pins=i.selected, full=pins.length===q.answer.length
  const accepted=!!i.checked && matched(q,i)
  const done=proved(q,i)
  const wrong=i.checked && !accepted
  const act=(a:InquiryAction)=>apply(infer(run,a))
  const response=i.verdict===undefined?'':q.options[i.verdict][1]
  const guided=i.clue===2
  const stage=useRef<HTMLDivElement>(null)
  const judgment=useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{
    if (stage.current) stage.current.scrollTop=0
  },[sc.theory,accepted])
  useLayoutEffect(()=>{
    const el=stage.current!
    function fade() {
      el.toggleAttribute('data-above',el.scrollTop>4)
      el.toggleAttribute('data-below',el.scrollHeight-el.scrollTop-el.clientHeight>4)
    }
    fade()
    const observer=new ResizeObserver(fade)
    observer.observe(el)
    for (const child of el.children) observer.observe(child)
    el.addEventListener('scroll',fade,{passive:true})
    return ()=>{ observer.disconnect(); el.removeEventListener('scroll',fade) }
  },[accepted])
  useEffect(()=>{
    if (i.verdict!==undefined) judgment.current?.scrollIntoView({block:'nearest'})
  },[i.verdict])
  const all=q.pool.filter(id=>have.includes(id))
  const message=guided ? (q.ordered?'依次选择':'选取')+q.answer.map(k=>exhibits[k][0]).join('、') :
    wrong ? (q.ordered && q.answer.every(k=>pins.includes(k))?'证物齐了，再看看先后次序。':'这组证据还不够。')+q.help :
    i.clue===1 ? q.help : ''
  return <section className={'proof'+(accepted?' answering':'')} aria-label={q.title}>
    <Art id={q.image} className="mist"/>
    <aside className="deposition">
      <div className="witness-picture"><Art id={q.image}/></div>
      <div className="testimony"><h3>{q.voice}</h3><p>{q.line.replace(/^「|」$/g,'')}</p></div>
    </aside>
    <div className="desk">
      <div className="case-scroll" ref={stage}>
        <h2>{accepted?'合起来，能说明什么？':q.ask}</h2>
        {accepted ? <>
          <p className="matched">{pins.map(id=>exhibits[id][0]).join(q.ordered?' → ':' ＋ ')}</p>
          <div className="verdicts option-list">{q.options.map(([label],at)=>
            <button key={at} disabled={!!done} className={'option verdict'+(i.verdict===at?(done?' right':' mistaken'):'')}
              onClick={()=>act({type:'explain',at})}>{label}<Icon name={i.verdict===at?(done?'check':'close'):'right'}/></button>)}</div>
          <div ref={judgment} className={'judgment'+(done?' right':'')} aria-live="polite">{response}</div>
        </> : <div className="clippings">
          {all.map(k=>{
            const pos=pins.indexOf(k), [title,art,note]=exhibits[k]
            const selected=pos!==-1, mark=guided && q.answer.includes(k)
            return <button className={'clipping'+(selected?' pinned':'')+(mark?' recommended':'')}
              key={k} aria-pressed={selected} data-exhibit={k}
              disabled={full&&!selected} onClick={()=>act({type:'pin',key:k})}>
              <span className="specimen"><Art id={art}/></span>
              <span className="clip-text"><strong>{title}</strong><small>{selected?note:observations[k]}</small></span>
              <b>{selected ? (q.ordered ? pos+1 : <Icon name="check"/>) : mark ? <Icon name="clue"/> : null}</b>
            </button>
          })}
        </div>}
      </div>
      {!accepted && message && <p className={'assessment'+(wrong?' mistaken':'')} aria-live="polite">{message}</p>}
      <div className="proof-actions">
        {accepted ? done ? <button className="primary submit-proof" onClick={()=>next()}>继续<Icon name="next"/></button> :
          <button className="text-link" onClick={()=>act({type:'clear'})}><Icon name="prev"/>重新选证</button> :
          <>
            {pins.length && !wrong ? <button className="text-link" onClick={()=>act({type:'clear'})}>清空</button> :
              mayReturn && <button className="text-link" onClick={()=>apply(previous(run))}>回现场</button>}
            <button className="text-link hint" disabled={guided} onClick={()=>act({type:'hint'})}>{guided?'已标出':i.clue===1?'标出证物':'提示'}</button>
            {wrong ? <button className="primary" onClick={()=>act({type:'clear'})}>重新选证</button> :
              <button className="primary" disabled={!full} onClick={()=>act({type:'check'})}>
                {full?'核对证据':pins.length?'再选 '+(q.answer.length-pins.length)+' 件':q.ordered?'依次选三件':'选两件互证'}
              </button>}
          </>}
      </div>
    </div>
  </section>
}
