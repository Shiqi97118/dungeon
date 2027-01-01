import type { CSSProperties } from 'react'
import { Art } from './Decor.tsx'
import { painting, asset } from './art.ts'
import { directing, quadrant, sheet, type Shot } from './direction.ts'
import './direction.css'

// Streaks fall in two planes at different speeds. The foreground stays clear of indoor portraits.
function Rain({far=false}:{far?:boolean}) {
  return <svg className={'rainfall'+(far?' distant':'')} viewBox="0 0 600 600" preserveAspectRatio="none">
    {[0,1].map(n=><g key={n}>
      {Array.from({length:n?22:48},(_,i)=>{
        const x=(i*307+n*41)%654
        const y=((i*i*51+i*53+n*5)%466)-93
        return <path key={i} d={'M'+x+' '+y+'l-3 '+(n?24:13)} opacity={.35+(i%7)/13}/>
      })}
    </g>)}
  </svg>
}

function Water() {
  return <svg className="ripples" viewBox="0 0 627 627" fill="none" strokeLinecap="round">
    <g className="wake">
      <path d="M456 277q68 26 18 65M428 335c-59 45-158 67-215 52M162 373q-38-28-7-54"/>
      <path d="M474 269q96 40-3 93M445 353Q327 429 188 390M135 368q-23-32 14-59"/>
    </g>
    <g className="glints">
      <path d="M194 238l28-7m-20 27l13-3m-34 43 21-9m-53 75 17 7m179 37 17-2m6-9 14-3m-203-118 46-10"/>
      <path d="M178 253l46-16m-20 56 16-6M155 386l17 5m201 48 28-5m-55-27 47-6"/>
    </g>
  </svg>
}

function Detail({effect}:Pick<Shot,'effect'>) {
  switch(effect){
    case 'knock': return <svg className="knocks" viewBox="0 0 300 300">
      <path d="M99 207q9-4 21-5m27-1l6 1"/>
      <path d="M115 215q12-3 24-5m14-1l12 1"/>
      <path d="M135 222q22-3 36-3"/>
    </svg>
    case 'crystal': return <><i className="shimmer"/><i className="shimmer reflection"/></>
    case 'release': return <i className="lost-light"/>
    case 'wick': return <i className="warm clerk-light"/>
    case 'rain': return <Rain/>
    case 'storm': return <><Rain far/><i className="warm bell-rim"/></>
    case 'lastLight': return <i className="warm horizon"/>
    case 'lantern': return <i className="warm brass"/>
    case 'bar': return <>
      {[46,52,58,65,72,80].map((x,i)=><i key={i} className="warm bar-lamp"
        style={{left:x+'%',top:27-i*1.6+'%',animationDelay:-.4*i+'s'}}/>)}
    </>
    case 'shutter': return <><i className="warm warehouse"/><Rain far/></>
    case 'water': return <><i className="warm taper"/><Water/></>
    case 'embers': return <i className="warm fire"/>
    case 'stove': return <><i className="warm stove"/><i className="warm wick"/></>
    case 'soup':
    case 'ale': return <>
      <i className={'warm '+effect}/>
      <svg className={'steam '+effect} viewBox="0 0 140 180" fill="none">
        <path d="M48 180C23 151 73 130 52 104S17 74 50 32"/>
        <path d="M84 180Q107 148 71 115T82 47"/>
      </svg>
    </>
  }
}

function Frame({shot, memory=false}:{shot:Shot, memory?:boolean}) {
  const {side,path}=painting(shot.art)
  const insert=shot.insert
  const position={
    '--aspect':shot.aspect??1, '--magnify':shot.size, '--fx':shot.x/100, '--fy':shot.y/100,
  } as CSSProperties
  return <div className={'framed'+(memory?' recollection':'')} style={position}>
    {insert ?
      <img src={asset(sheet(insert))} className="alternate" data-cell={quadrant(insert)} alt="" draggable={false}/> :
      <img src={asset(path)} className={side<0?'single':side===0?'diptych':'diptych second'} alt="" draggable={false}/>}
    <Detail effect={shot.effect}/>
  </div>
}

type Props = {art:string, path:string[], page:number, paused:boolean, original?:boolean}
export function SceneArt({art,path,page,paused,original}:Props) {
  const shot=!original && directing(path,page,art)
  if (!shot) return <Art id={art} key={art} className="scene-art"/>
  return <div className={'art scene-art directed'+(paused?' held':'')} aria-hidden="true"
    data-art={art} key={path.at(-1)+'/'+page} data-move={shot.move} data-insert={shot.insert} data-effect={shot.effect}>
    <Frame shot={shot}/>
    {shot.insert==='plug' && <Frame shot={{art:'model',x:64,y:62,size:1.75}} memory/>}
  </div>
}
