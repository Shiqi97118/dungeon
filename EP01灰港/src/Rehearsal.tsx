// Separate local review entry, never mounted by the player build.
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Art, Icon, Masthead } from './theatre/Decor.tsx'
import { asset } from './theatre/art.ts'
import { sheet } from './theatre/direction.ts'
import { listen } from './theatre/sound.ts'
import type { Shelf } from './theatre/state.ts'
import Theatre from './theatre/Theatre.tsx'
import './rehearsal.css'

declare const __SAMPLES__:Record<string,Shelf>
const samples = [
  ['arrival','七灯酒馆','罗莎','rosa'],
  ['nellaBack','过磅棚','内拉','nella'],
  ['martaBack','免费诊所','玛妲','marta'],
  ['printer','拾名印铺','阿佳莎','agatha'],
  ['flat','费恩家','调查现场','flat'],
  ['meal','晚饭以后','三种选择','memory'],
  ['homeward','火炉旁','卢多','P-LUDO'],
]

function Screening() {
  const [screen,choose]=useState('')
  const [original,compare]=useState(false)
  function select() {
    listen(true)
    compare(false)
    choose('')
  }
  if (screen) {
    const clip=__SAMPLES__[screen]
    const controls=clip && <nav className="comparison glass" aria-label="画面对照">
      <button aria-pressed={original} onClick={()=>compare(true)}>原版</button>
      <button aria-pressed={!original} onClick={()=>compare(false)}>新版</button>
      <button aria-label="返回选段" title="返回选段" onClick={select}><Icon name="list"/></button>
    </nav>
    return <Theatre key={screen} select={select} clip={clip} comparison={controls} original={original}/>
  }
  return <main className="screening">
    <div className="still" aria-hidden="true"><img alt="" src={asset(sheet('home'))}/></div>
    <header><Masthead/><button className="glass preview-full" onClick={()=>choose('full')}>完整试玩<Icon name="next"/></button></header>
    <div className="feature">
      <h2>桥洞</h2>
      <p>费恩夫人和她的小船</p>
      <button className="primary" data-clip="repair" onClick={()=>choose('repair')}><Icon name="play"/>试玩这一段</button>
    </div>
    <section className="program">
      <h3>其他片段</h3>
      <div>{samples.map(([id,name,person,image])=>
        <button data-clip={id} key={id} onClick={()=>choose(id)}>
          <span><Art id={image}/></span>
          <strong>{name}</strong><small>{person}</small><Icon name="right"/>
        </button>
      )}</div>
      <p>片段内可随时切换新旧画面，不写入存档。</p>
    </section>
  </main>
}

createRoot(document.getElementById('root')!).render(<Screening/>)
