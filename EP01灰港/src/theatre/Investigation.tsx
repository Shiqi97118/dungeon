import { useEffect, useRef, useState } from 'react'
import { Art, Icon } from './Decor.tsx'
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
const number = (n:number) => String(n).padStart(2,'0')
type Visit = {run:Run, sc:Scene, next:(to?:string)=>void}
function portTitle(run:Run) {
  return run.path.at(-1)==='returnMap' ? '带证回访' : run.path.at(-1)==='secondMap' ? '午后的封河令' : '雨夜的去处'
}

export function Survey({run,sc,next}: Visit) {
  const [focus,inspect]=useState<string>()
  const options=sc.next as Choice[]
  const site=sc.field && sites[sc.field]
  const pins=site ? site.points.map(p=>({
    id:stopId(sc.field!,p.key), name:p.label, x:p.x, y:p.y,
    hint:p.optional?'旁证':'', done:run.path.includes(stopId(sc.field!,p.key)), clue:p.key,
  })) : options.map(([id,label])=>{
    const [name,x,y]=places[id]
    return { id,name,x,y,hint:label,done:false,clue:'' }
  })
  const ready=site && options.some(([id])=>id===site.exit)
  const count=pins.filter(p=>p.done).length
  const remain=pins.filter(p=>!p.done&&!p.hint).length
  const visit=(pin:typeof pins[number]) => pin.done ? inspect(pin.clue) : next(pin.id)
  const title=site?'现场调查':portTitle(run)
  return <div className="case-stage">
    <section className={'survey'+(site?'':' sea-chart')} aria-label={title}>
      <div className="site-picture"><Art id={sc.pages[0][0]}/>
        <div className="plate-rule"/>
        {pins.map((pin,n)=><button key={pin.id} type="button" aria-label={(pin.done?'重看':'查看')+pin.name} title={pin.name}
          style={{left:pin.x+'%',top:pin.y+'%'}} onClick={()=>visit(pin)}
          className={'brass-pin'+(pin.done?' found':'')+(pin.clue&&pin.clue===focus?' focused':'')}>
          <span>{pin.done?<Icon name="check"/>:n+1}</span>
          {!site && <strong>{pin.name}</strong>}
        </button>)}
      </div>
      <div className="survey-ledger">
        <div className="case-kicker"><span>{title}</span><i/>{site ? number(count)+' / 04' : '灰港'}</div>
        <h2>{sc.pages[0][2]}</h2>
        {site && <p className="field-guide">{ready?'主证已齐。可先补查旁证或重看已查物证。':'点画上的编号或下方条目，旁证能打开新的追问。'}</p>}
        {focus ? <article className="found-note" aria-live="polite">
          <h3>{exhibits[focus][0]}</h3><p>{exhibits[focus][2]}</p>
          <button className="text-link" onClick={()=>inspect(undefined)}><Icon name="prev"/>返回现场</button>
        </article> : <div className="pin-list">
          {pins.map((pin,n)=><button key={pin.id} data-to={pin.id} className={'pin-link'+(pin.done?' found':'')} onClick={()=>visit(pin)}>
            <b>{number(n+1)}</b>
            <span>{pin.name}{!site && <small>{pin.hint}</small>}</span>
            {pin.done?<Icon name="check"/>:site&&pin.hint?<i>旁证</i>:<Icon name="next"/>}
          </button>)}
        </div>}
        {site && <button type="button" className={'foil examine'+(ready?' red':'')} disabled={!ready} onClick={()=>next(site.exit)}>
          {ready?<><Icon name="record"/>核对证据<Icon name="next"/></>:'还需调查 '+remain+' 处'}
        </button>}
      </div>
    </section>
  </div>
}

type ProofProps = Visit & {apply:(r:Run)=>void, review:()=>void}
export function Proof({run,sc,apply,next,review}:ProofProps) {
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
  const stage=useRef<HTMLElement>(null)
  const notice=useRef<HTMLParagraphElement>(null)
  const judgment=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    if (stage.current) stage.current.scrollTop=0
  },[sc.theory,accepted])
  useEffect(()=>{
    if (wrong || i.clue) notice.current?.scrollIntoView({block:'nearest'})
  },[wrong,i.clue])
  useEffect(()=>{
    if (i.verdict!==undefined) judgment.current?.scrollIntoView({block:'end'})
  },[i.verdict])
  const picked=pins.map(id=>exhibits[id][0]).join(q.ordered?' → ':' ＋ ')
  const all=accepted?pins:q.pool.filter(id=>have.includes(id))
  return <div className="case-stage">
    <section ref={stage} className={'proof'+(accepted?' answering':'')} aria-label={'核证 · '+q.title}>
      <aside className="deposition">
        <div className="witness-picture"><Art id={q.image}/></div>
        <div className="testimony"><h3>{q.voice}</h3><p>{q.line}</p></div>
      </aside>
      <div className="desk">
        <div className="case-kicker"><span>{done?'推断成立':accepted?'作出推断':q.ordered?'排列证词':'比对物证'}</span><i/>{accepted?'02':'01'} / 02</div>
        <h2>{q.ask}</h2>
        {!accepted && <div className="proof-info">
          <span>{q.ordered?'依次选三件':'选两件互证'}　{pins.length} / {q.answer.length}</span>
          {mayReturn && <button className="text-link" onClick={()=>apply(previous(run))}>回现场</button>}
          <button className="text-link" onClick={review}>查手记</button>
          <button className="text-link" disabled={!pins.length} onClick={()=>act({type:'clear'})}>清空</button>
        </div>}
        <div className={'clippings'+(q.ordered?' triple':'')}>
          {all.map(k=>{
            const pos=pins.indexOf(k), [title,art,note]=exhibits[k]
            const selected=pos!==-1
            return <button className={'clipping'+(selected?' pinned':'')+(guided&&q.answer.includes(k)?' recommended':'')}
              key={k} aria-pressed={selected} data-exhibit={k}
              disabled={accepted || (full&&!selected)} onClick={()=>act({type:'pin',key:k})}>
              <span className="sample"><Art id={art}/></span>
              <span className="clip-text"><strong>{title}</strong><small>{note}</small></span>
              <b>{selected?pos+1:guided&&q.answer.includes(k)?'✧':''}</b>
            </button>
          })}
        </div>
        {accepted ? <>
          <div className="verdicts">{q.options.map(([label],at)=>
            <button key={at} disabled={!!done} className={'verdict'+(i.verdict===at?(done?' right':' mistaken'):'')}
              onClick={()=>act({type:'explain',at})}><b>{String.fromCharCode(65+at)}</b>{label}</button>)}</div>
          <div ref={judgment} className="judgment-area"><div className={'judgment'+(done?' right':'')} aria-live="polite">{response || '这几件物证合在一起，能说明什么？'}</div>
          {done ? <button className="foil red submit-proof" onClick={()=>next()}>带着结论继续<Icon name="next"/></button> :
            <button className="text-link" onClick={()=>act({type:'clear'})}><Icon name="prev"/>重新选证</button>}</div>
        </> : <>
          <p ref={notice} className={'assessment'+(wrong?' mistaken':'')} aria-live="polite">
            {guided?'依次找出 '+q.answer.map(k=>exhibits[k][0]).join('、') :
              wrong?(q.ordered&&q.answer.every(k=>pins.includes(k))?'三件都在，先后次序还不对。':'这组还不能证明。')+' '+q.help:
              i.clue===1?q.help:
                picked || '按下物证选取，再按一次可以取回。'}
          </p>
          <div className="proof-actions">
            <button className="text-link" disabled={guided} onClick={()=>act({type:'hint'})}>{guided?'线索已标出':i.clue===1?'标出证物':'给我提示'}</button>
            {wrong ? <button className="foil" onClick={()=>act({type:'clear'})}>重新选证<Icon name="start"/></button> :
              <button className="foil red" disabled={!full} onClick={()=>act({type:'check'})}>{full?'核对证据':'还需选 '+(q.answer.length-pins.length)+' 件'}<Icon name="next"/></button>}
          </div>
        </>}
      </div>
    </section>
  </div>
}
