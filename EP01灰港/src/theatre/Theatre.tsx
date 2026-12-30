import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from 'react'
import { Art, Crest, Icon, Rain } from './Decor.tsx'
import { Album, Itinerary, Notes } from './Album.tsx'
import { Curtain, Mail, Reel, Resolution } from './After.tsx'
import Mechanism from './Mechanism.tsx'
import { acts, items, names, type Scene } from './story.ts'
import { exhibits } from './casebook.ts'
import { Transfer } from './Transfer.tsx'
import { Survey, Proof } from './Investigation.tsx'
import { sites } from './sites.ts'
import { begin, startCase, choices, emptyShelf, finishTrial, last, previous, proceed, record, restore, rewind, scene, storageKey, type Run } from './state.ts'
import { bell, listen, tap, musicFor, setTheme } from './sound.ts'
import { asset, painting } from './art.ts'
import './theatre.css'
import './album.css'

type Modal = 'menu' | 'route' | 'notes' | 'album' | 'restart' | 'art' | 'mail' | 'info' | 'storage'
type Open = (id: Modal | null) => void

function Panel({ type, children, close }: { type: Modal, children: ReactNode, close: () => void }) {
  const dlg = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = dlg.current!
    el.showModal()
    return () => el.close()
  }, [])
  return <dialog ref={dlg} aria-label={{ menu:'菜单', route:'行程回溯', notes:'手记', album:'图鉴', restart:'重新开始', art:'原画', mail:'信件', info:'关于', storage:'本机存档' }[type]}
    className={'panel panel-' + type} onCancel={e => { e.preventDefault(); close() }}
    onClick={e => { if (e.target === dlg.current) close() }}>
    <div className="sheet">
      <button className="round close" aria-label="关闭" onClick={close}><Icon name="close"/></button>
      {children}
    </div>
  </dialog>
}

function SoundButton({ muted, toggle }: { muted: boolean, toggle: () => void }) {
  return <button className="round" aria-label={muted ? '打开声音' : '关闭声音'} onClick={toggle}><Icon name={muted ? 'silent' : 'sound'}/></button>
}

function Cover({ open, run, enter, sound }: { open: Open, run?: Run, enter: () => void, sound: ReactNode }) {
  const [max, setMax] = useState(!!document.fullscreenElement)
  useEffect(() => {
    const toggle = () => setMax(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', toggle)
    return () => document.removeEventListener('fullscreenchange', toggle)
  }, [])
  return <section className="cover">
    <Art id="front"/><Rain/>
    <nav className="switches">
      {document.fullscreenEnabled && <button aria-label={max ? '退出全屏' : '全屏'} className="round" onClick={() => {
        if (max) void document.exitFullscreen()
        else void document.documentElement.requestFullscreen().catch(() => {})
      }}><Icon name={max ? 'exit' : 'open'}/></button>}
      {sound}
    </nav>
    <div className="cover-stack">
      <Crest/>
      <div className="series-name">伊瑟兰</div>
      <h1>灰港</h1>
      <div className="tagline"><span>EP. 01</span>潮井之下</div>
      <button className="foil red start" onClick={enter}>{run ? (run.phase === 'done' ? '查看结局' : '继续故事') : '开始故事'}<Icon name="next"/></button>
      <nav className="cover-links">
        {run && <button onClick={() => open('restart')}><Icon name="start"/>{run.path[0]==='rain'?'开始完整版':'重新开始'}</button>}
        <button onClick={() => open('album')}><Icon name="album"/>灰港图鉴</button>
      </nav>
    </div>
    <button className="colophon saves" onClick={() => open('storage')}>本机存档</button>
    <button className="colophon" onClick={() => open('info')}>关于本作</button>
  </section>
}

function Page({ run, sc, open, next }: { run: Run, sc: Scene, open: Open, next: (to?: string) => void }) {
  const [art, who, line] = sc.pages[run.page]
  const options = choices(run, sc)
  const gain = last(run, sc) && sc.item
  const game = sc.game && last(run, sc) && sc.game
  useEffect(() => {
    const img = new Image()
    const p = sc.pages[run.page+1]?.[0]
    if (p && p !== art) img.src = asset(painting(p).path)
  }, [art, sc, run.page])
  return <>
    {!options.length && <button className="touch-page" aria-label="点按画面继续" tabIndex={-1} onClick={() => next()}/>}
    <article className={'reader ' + (options.length ? 'deciding options-' + options.length : '')}>
      <div className="line" key={run.path.join('/') + run.page} aria-live="polite">
        <h3 className={'speaker' + (who === '你' ? ' player' : '')}>{who}</h3>
        <p>{line}</p>
        {gain && <button className="gain" onClick={() => open('notes')}><Icon name="record"/>记入手记 · {(run.path[0]==='arrival'?exhibits:items)[gain][0]}</button>}
      </div>
      {options.length ? <div className="choices">{options.map(([id, label]) =>
        <button className={'foil ' + (id === 'cut' ? 'danger' : '')} key={id} onClick={() => next(id)}><i/>{label}</button>)}</div> :
        <button className={'advance' + (game ? ' action' : '')} onClick={() => next()}>
          <span>{game ? names[game] : '点击继续'}</span><Icon name="next"/><Icon name="chevron"/>
        </button>}
    </article>
  </>
}

function readLocal() {
  try { return restore(localStorage.getItem(storageKey)) } catch { return emptyShelf() }
}

export default function Theatre() {
  const [shelf, save] = useState(readLocal)
  const [home, setHome] = useState(true)
  const [modal, open] = useState<Modal | null>(null)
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
    else tap()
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
    try { localStorage.setItem(storageKey, JSON.stringify(shelf)) }
    catch { storageError(true) }
  }, [shelf])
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
      if (phase === 'read' && sc?.theory) return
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
  return <main className="theatre" onPointerDownCapture={activate} onClickCapture={activate}>
    {!run || !sc ? <Cover open={open} run={shelf.run} sound={sound} enter={() => {
      if (shelf.run) { setHome(false); bell() } else start()
    }}/> : <>
      {reading && !custom && <div className="panorama"><Art id={art} key={art}/></div>}
      {phase !== 'curtain' && <header className={'bar ' + (reading ? '' : 'simple')}>
        <button className="foil menu-btn" onClick={() => open('menu')}><Icon name="menu"/>菜单</button>
        {phase === 'read' && <button aria-label="欣赏原画" className="round view-art" onClick={() => open('art')}><Icon name="art"/></button>}
        {reading && <>
          <div className="where">{((run.path.at(-1) === 'rain' && run.page > 1) || (run.path.at(-1)==='arrival' && run.page>5) ? '七灯酒馆' : sc.place).split(' · ').map(t => <span key={t}>{t}</span>)}</div>
          <button className="foil route-btn" onClick={() => open('route')}><Icon name="route"/>路线</button>
          <button className="round" aria-label="随身手记" onClick={() => open('notes')}><Icon name="record"/></button>
        </>}
        {sound}
      </header>}
      {phase === 'read' && (sc.theory ?
        <Proof run={run} sc={sc} apply={apply} next={advance} review={()=>open('notes')}/> :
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
    {modal && <Panel key={modal} type={modal} close={() => open(null)}>
      {modal === 'storage' && <Transfer shelf={shelf} load={s=>{save(s);setHome(false);watch(undefined);open(null)}}/>}
      {modal === 'info' && <div className="prompt">
        <Crest/><h2>伊瑟兰 · 灰港</h2><p>第一章《潮井之下》 · 单机完整版</p>
        <p>点画面翻页。去现场查物证，核对后再下结论。可在手记查人物、物证和对白，在路线回溯选择。机关可以求助。</p>
        <p>可离线游玩，无需账号。浏览器在本机自动存档。通关后可保存续章记录，重玩不会覆盖它。</p>
        <p>键盘　← → 翻页　数字键选择　Esc 菜单</p>
        <small>原创互动剧本　·　插画与配乐由 AI 辅助制作</small>
      </div>}
      {modal === 'art' && <button className="original" aria-label="返回剧情" onClick={() => open(null)}><Art id={art}/></button>}
      {modal === 'menu' && run && sc && <div className="menu">
        <div className="rule-title">灰港 · {acts[sc.act]}</div>
        <button className="foil red" onClick={() => open(null)}>继续{phase === 'film' ? '观看' : '故事'}</button>
        {!replay && <button className="foil" onClick={() => open('album')}>灰港图鉴</button>}
        {!replay && <button className="foil" onClick={() => open('storage')}>本机存档</button>}
        {phase === 'read' && <button className="foil" onClick={() => open('art')}>欣赏原画</button>}
        <button className="foil" onClick={toggle}>声音　{shelf.muted ? '关' : '开'}</button>
        {!replay && <button className="foil" onClick={() => open('restart')}>重新开始</button>}
        <button className="foil" onClick={leave}>{replay ? '返回图鉴' : '返回封面'}</button>
        <small>{replay ? '回看不会改写本次行程' : offline ? '进度暂时保存在内存' : '本次进度已自动保存'}</small>
      </div>}
      {modal === 'restart' && <div className="prompt">
        <h2>重新开始？</h2><p>从第六声钟开始完整版，将替换当前进度。图鉴、结局和续章记录都会保留。</p>
        <button className="foil red" onClick={start}>重新开始</button>
        <button className="text-link" onClick={() => open(null)}>保留进度</button>
      </div>}
      {modal === 'route' && run && <Itinerary run={run} go={(i, p) => { apply(rewind(run,i,p)); open(null) }}/>}
      {modal === 'notes' && run && <Notes run={run}/>}
      {modal === 'album' && <Album shelf={shelf} replay={showFilm}/>}
      {modal === 'mail' && run && <Mail path={run.path}/>}
    </Panel>}
  </main>
}
