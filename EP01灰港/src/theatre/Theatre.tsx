import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from 'react'
import { Art, Icon, Masthead, type SymbolName } from './Decor.tsx'
import { Album, Itinerary, Notes } from './Album.tsx'
import { Curtain, Mail, Reel, Resolution } from './After.tsx'
import Mechanism from './Mechanism.tsx'
import { acts, items, names, type Scene } from './story.ts'
import { exhibits } from './casebook.ts'
import { Transfer } from './Transfer.tsx'
import { Survey, Proof } from './Investigation.tsx'
import { sites } from './sites.ts'
import { begin, startCase, choices, emptyShelf, finishTrial, last, previous, proceed, record, restore, rewind, scene, storageKey, type Run, type Shelf } from './state.ts'
import { bell, listen, musicFor, setTheme } from './sound.ts'
import { asset, painting } from './art.ts'
import { Display, Fullscreen, Panel, useDisplay, type Modal } from './Surface.tsx'
import { Share, Feedback } from './Publication.tsx'
import metadata from '../../package.json'
import { SceneArt } from './SceneArt.tsx'
import { directing, sheet } from './direction.ts'
import './theatre.css'
import './album.css'

type Open = (id: Modal | null) => void

function SoundButton({ muted, toggle }: { muted: boolean, toggle: () => void }) {
  const label=muted ? '打开声音' : '关闭声音'
  return <button className="round sound" aria-label={label} title={label} onClick={toggle}><Icon name={muted ? 'silent' : 'sound'}/></button>
}

function Cover({ open, run, enter, sound }: { open: Open, run?: Run, enter: () => void, sound: ReactNode }) {
  return <section className="cover">
    <Art id="front"/>
    <nav className="switches glass" aria-label="游戏设置">
      {sound}
      <button className="round menu-btn" aria-label="菜单" title="菜单" onClick={()=>open('menu')}><Icon name="more"/></button>
    </nav>
    <div className="cover-stack">
      <div className="series-name">伊瑟兰<span>第一章</span></div>
      <Masthead/>
      <p className="tagline">潮井之下</p>
      <nav className="cover-links">
        <button className="primary start" onClick={enter}>{run ? (run.phase === 'done' ? '查看结局' : '继续故事') : '开始故事'}<Icon name="next"/></button>
        <button className="glass round library" title="灰港图鉴" aria-label="灰港图鉴" onClick={()=>open('album')}><Icon name="album"/></button>
      </nav>
      {run?.path[0]==='rain' && <button className="classic-start text-link" onClick={()=>open('restart')}>开始完整版</button>}
    </div>
  </section>
}

// Keep short clauses intact, particularly on the opening page. Long clauses can still wrap.
function Line({ text }: { text:string }) {
  return <p>{text.split(/(?<=[，。？！；][」』”’）]?)(?![」』”’）])/u).map((part,i)=>
    <span key={i} className={part.length<=10?'phrase':part.length<=14?'clause':undefined}>{part}</span>)}</p>
}
function Page({ run, sc, open, next }: { run: Run, sc: Scene, open: Open, next: (to?: string) => void }) {
  const [art, who, line] = sc.pages[run.page]
  const options = choices(run, sc)
  const gain = last(run, sc) && sc.item
  const game = sc.game && last(run, sc) && sc.game
  const narrator = who === '旁白'
  const text = !narrator && line.startsWith('「') && line.endsWith('」') ? line.slice(1,-1) : line
  useEffect(() => {
    const p=sc.pages[run.page+1]?.[0]
    if (!p) return
    if (p!==art) new Image().src=asset(painting(p).path)
    const insert=directing(run.path,run.page+1,p)?.insert
    if (insert) new Image().src=asset(sheet(insert))
  }, [art, sc, run])
  return <>
    {!options.length && <button className="touch-page" aria-label="点按画面继续" tabIndex={-1} onClick={() => next()}/>}
    <article onClick={e=>{ if (!options.length && !(e.target as Element).closest('button')) next() }}
      className={'reader ' + (options.length ? 'deciding options-' + options.length : '')}>
      <div className="line" key={run.path.length + '/' + run.page} aria-live="polite">
        {!narrator && <h3 className={'speaker' + (who === '你' ? ' player' : '')}>{who}</h3>}
        <Line text={text}/>
        {gain && <button className="gain" onClick={() => open('notes')}><Icon name="record"/>{(run.path[0]==='arrival'?exhibits:items)[gain][0]}<Icon name="right"/></button>}
      </div>
      {options.length ? <div className="choices option-list">{options.map(([id, label]) =>
        <button className={'option' + (id === 'cut' ? ' danger' : '')} key={id} onClick={() => next(id)}>{label}<Icon name="right"/></button>)}</div> :
        <button className={'advance' + (game ? ' primary action' : ' round glass')} aria-label={game ? names[game] : '继续'} onClick={() => next()}>
          {game && names[game]}<Icon name="next"/>
        </button>}
    </article>
  </>
}

function MenuItem({ id, icon, label, open }: { id: Modal, icon: SymbolName, label:string, open: Open }) {
  return <button className="row" data-action={id} onClick={()=>open(id)}><Icon name={icon}/>{label}<Icon name="right"/></button>
}

function locationName(run: Run, sc: Scene) {
  const current = run.path.at(-1)
  if (current==='rain' && run.page>1 || current==='arrival' && run.page>5) return '七灯酒馆'
  if (sc.theory) return '核对证据'
  if (sc.chart) return '灰港'
  return sc.place
}

function readLocal(key:string) {
  try { return restore(localStorage.getItem(key)) } catch { return emptyShelf() }
}

// Only the local screening entry supplies these props. A clip lives entirely in memory.
type Player = {select?:()=>void, clip?:Shelf, comparison?:ReactNode, original?:boolean}
export default function Theatre(player:Player) {
  const candidate=import.meta.env.MODE==='candidate'
  const preview=import.meta.env.MODE==='rehearsal' ? player : undefined
  const clip=preview?.clip
  const saveKey=preview?'iselan.ep01.preview.run':candidate?'iselan.ep01.candidate.run':storageKey
  const [shelf, save] = useState(()=>clip??readLocal(saveKey))
  const [home, setHome] = useState(!clip)
  const [modal, open] = useState<Modal | null>(null)
  const display = useDisplay(preview?'iselan.ep01.preview.display':candidate?'iselan.ep01.candidate.display':undefined)
  const [fromMenu, returnToMenu] = useState(false)
  const [replay, watch] = useState<Run>()
  const [offline, storageError] = useState(false)
  const [hidden, hide] = useState(document.hidden)
  const soundStarted = useRef(false)
  const run = replay ?? (home ? undefined : shelf.run)
  const sc = run && scene(run)
  const phase = run?.phase
  const custom = !!(sc?.theory || sc?.field || sc?.chart)
  const music = musicFor(sc?.act,run?.path.at(-1))
  useEffect(()=>{ setTheme(music) },[music])
  const blocked = !!modal || hidden
  const apply = (r: Run) => replay ? watch(r) : save(s => record(s, r))
  const start = () => {
    const r = startCase()
    save(s => record(s, r)); watch(undefined); setHome(false); open(null); bell(174, 3, .16)
  }
  function leave() {
    if (replay) { watch(undefined); open('album') }
    else if (clip && preview?.select) preview.select()
    else { setHome(true); open(null) }
  }
  function showFilm(path: string[]) {
    watch({ ...begin(), phase: 'film', path })
    open(null)
  }
  function advance(to?: string) {
    if (!run || blocked) return
    const r = proceed(run, to)
    if (r === run) return
    if (r.phase === 'curtain') bell(132, 3, .17)
    else if (to || r.phase === 'board') bell(368, .6)
    apply(r)
  }
  function toggle() {
    listen(!shelf.muted)
    save(s => ({ ...s, muted: !s.muted }))
  }
  const sound = <SoundButton muted={shelf.muted} toggle={toggle} />
  const activate = () => {
    if (!soundStarted.current) { listen(shelf.muted); soundStarted.current = true }
  }
  useEffect(() => {
    if (clip) return
    try { localStorage.setItem(saveKey, JSON.stringify(shelf)) }
    catch { storageError(true) }
  }, [shelf,saveKey,clip])
  const handleKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || modal || e.target instanceof HTMLInputElement) return
    activate()
    if (e.key === 'Escape' && run) {
      e.preventDefault()
      open('menu')
      return
    }
    if ((e.key === ' ' || e.key === 'Enter') && e.target instanceof HTMLButtonElement) return
    if (phase === 'read' || phase === 'curtain') {
      if (phase === 'read' && (sc?.theory || sc?.chart)) return
      if (phase === 'read' && sc?.field && run) {
        const area=sites[sc.field]
        const spot=area.points[Number(e.key)-1]
        if (spot) advance(sc.field+'/'+spot.key)
        else if (e.key==='Enter') advance(area.exit)
        return
      }
      if (['ArrowRight','Enter',' '].includes(e.key)) { e.preventDefault(); advance() }
      if (e.key === 'ArrowLeft' && phase === 'read' && run) apply(previous(run))
      if (run && sc && /^[1-4]$/.test(e.key)) {
        const pick = choices(run, sc)[Number(e.key)-1]
        if (pick) advance(pick[0])
      }
    }
  })
  const visibility = useEffectEvent(() => {
    hide(document.hidden)
    if (soundStarted.current) listen(shelf.muted)
  })
  useEffect(() => {
    const key = (e: KeyboardEvent) => handleKey(e)
    const see = () => visibility()
    document.addEventListener('keydown', key)
    document.addEventListener('visibilitychange', see)
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('visibilitychange', see) }
  }, [])
  const reading = phase === 'read' || phase === 'board'
  const art = sc && run ? sc.pages[run.page][0] : 'front'
  const menuItem = (id:Modal,icon:SymbolName,label:string) =>
    <MenuItem id={id} icon={icon} label={label} open={to=>{returnToMenu(true);open(to)}}/>
  useEffect(()=>{ if (!modal || modal==='menu') returnToMenu(false) },[modal])
  return <main className={['theatre','size-'+display.prefs.size,!run?'at-home':'',...display.flags].join(' ')}
    onPointerDownCapture={activate} onClickCapture={activate}>
    {!run || !sc ? <Cover open={open} run={shelf.run} sound={sound} enter={() => {
      if (shelf.run) { setHome(false); bell() } else start()
    }}/> : <>
      {reading && !custom && <div className="panorama">
        <Art id={art} className="mist"/><SceneArt art={art} path={run.path} page={run.page} paused={blocked} original={preview?.original}/>
      </div>}
      {phase !== 'curtain' && <header className={'bar ' + (reading ? '' : 'simple')}>
        <button className="glass menu-btn" aria-label="菜单" title="菜单" aria-describedby={reading?'current-location':undefined} onClick={()=>open('menu')}>
          <Icon name="menu"/>
          {reading && <span id="current-location" className="where">{locationName(run,sc)}</span>}
        </button>
        {preview?.comparison}
        {reading && <nav className="glass tools" aria-label="行程">
          <button className="round route-btn" aria-label="路线" title="路线" onClick={() => open('route')}><Icon name="route"/></button>
          <button className="round" aria-label="随身手记" title="随身手记" onClick={() => open('notes')}><Icon name="record"/></button>
        </nav>}
        {!reading && <nav className="glass tools">{sound}</nav>}
      </header>}
      {phase === 'read' && (sc.theory ?
        <Proof run={run} sc={sc} apply={apply} next={advance}/> :
        sc.field || sc.chart ? <Survey key={run.path.length} run={run} sc={sc} next={advance}/> :
        <Page run={run} sc={sc} open={open} next={advance}/>)}
      {phase === 'board' && sc.game && run.board && <Mechanism game={sc.game} board={run.board} path={run.path}
        paused={blocked} update={board => apply({ ...run, board })} finish={assisted => apply(finishTrial(run, assisted))}/>}
      {phase === 'curtain' && <Curtain line={sc.curtain!} next={advance} paused={blocked} />}
      {phase === 'film' && <Reel run={run} set={apply} paused={blocked}/>}
      {phase === 'done' && <Resolution path={run.path} count={Object.keys(shelf.reels).length} carry={shelf.carry} replaying={!!replay}
        choose={() => save({ ...shelf, carry: run.path })} back={leave} mail={() => open('mail')} route={() => open('route')}
        play={() => apply({ ...run, phase: 'film', position: 0 })}/>}
    </>}
    {offline && <div role="alert" className="storage-alert">浏览器无法自动保存，请在本机存档导出进度</div>}
    {modal && <Panel key={modal} type={modal} close={()=>open(null)} quiet={display.flags.includes('quiet')}
      back={modal==='feedback'||modal==='share' ? ()=>open('display') :
        fromMenu && modal!=='menu' && modal!=='art' ? ()=>open('menu') : undefined}>
      {modal === 'storage' && <Transfer shelf={shelf} load={s=>{save(s);setHome(false);watch(undefined);open(null)}}/>}
      {modal === 'display' && <>
        <Display {...display}/>
        {!preview && <div className="publication-links">
          {menuItem('share','share','分享灰港')}
          {menuItem('feedback','letter','意见反馈')}
        </div>}
      </>}
      {!preview && modal === 'share' && <Share/>}
      {!preview && modal === 'feedback' && <Feedback/>}
      {modal === 'info' && <div className="prompt about">
        <h3>伊瑟兰 第一章《灰港》</h3>
        <p>点画面翻页，到了现场就点物件调查。打开手记，可以查物证、人物和对白。想试试别的选择，点「路线」回到分岔处。</p>
        <p>一个人就能玩，全程可以离线。进度保存在当前浏览器里，换设备前请先导出存档。</p>
        <p>方向键翻页，数字键选择，Esc 打开菜单。</p>
        <small>v{metadata.version} · 原创互动剧本。插画与配乐由 AI 辅助制作。</small>
      </div>}
      {modal === 'art' && <button className="original" aria-label="返回剧情" onClick={() => open(null)}><Art id={art}/></button>}
      {modal === 'menu' && <div className="menu">
        {run && sc && <p className="resume">{acts[sc.act]}<small>{replay ? '回看中' : clip ? '片段试玩' : offline ? '未保存' : '已自动保存'}</small></p>}
        {run && <button className="row" onClick={toggle}><Icon name={shelf.muted?'silent':'sound'}/>{shelf.muted?'打开声音':'关闭声音'}</button>}
        {phase==='read' && menuItem('art','art','欣赏原画')}
        {menuItem('display','display',preview?'阅读与显示':'设置')}
        <Fullscreen/>
        {run && !replay && menuItem('album','album','灰港图鉴')}
        {!clip && !replay && menuItem('storage','save','本机存档')}
        {!run && menuItem('info','info','关于本作')}
        {!clip && shelf.run && !replay && menuItem('restart','start','重新开始')}
        {preview?.select && <button className="row select-clip" onClick={preview.select}><Icon name="play"/>返回选段</button>}
        {run && (!clip || replay) && <button className="row leave" onClick={leave}><Icon name={replay?'album':'home'}/>{replay?'返回图鉴':'返回封面'}</button>}
      </div>}
      {modal === 'restart' && <div className="prompt">
        <p>重新开始会替换这一轮的进度。已经收集的图鉴、结局和续章记录都会保留。</p>
        <button className="primary" onClick={start}>重新开始</button>
        <button className="text-link" onClick={() => open(null)}>保留进度</button>
      </div>}
      {modal === 'route' && run && <Itinerary run={run} go={(i, p) => { apply(rewind(run,i,p)); open(null) }}/>}
      {modal === 'notes' && run && <Notes run={run}/>}
      {modal === 'album' && <Album shelf={shelf} replay={showFilm}/>}
      {modal === 'mail' && run && <Mail path={run.path}/>}
    </Panel>}
  </main>
}
