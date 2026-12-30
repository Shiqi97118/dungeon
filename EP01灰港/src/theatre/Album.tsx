import { useState } from 'react'
import { Art, Icon } from './Decor.tsx'
import { gallery as pictures } from './art.ts'
import { people } from './people.ts'
import { exhibits } from './casebook.ts'
import { theories } from './theories.ts'
import { acts, endings, items as classic, names, type Trial } from './story.ts'
import { evidence, history, type Run, type Shelf } from './state.ts'
import { inheritance } from './epilogue.ts'

export function exportCarry(path: string[]) {
  const data = JSON.stringify(inheritance(path), null, 2)
  const link = document.createElement('a')
  const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }))
  link.href = url
  link.download = '伊瑟兰-EP01灰港-' + endings[path.at(-1)!][0] + '.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}

export function Itinerary({ run, go }: { run: Run, go: (at: number, page: number) => void }) {
  const visited = history(run)
  const [at, select] = useState<number>()
  const v = at === undefined ? null : visited[at]
  return <>
    <h2>{v ? '回到这里' : '行程回溯'}</h2>
    {v && at !== undefined ? <div className="prompt">
      <div className="small-scene"><Art id={v.pages.at(-1)![0]} /></div>
      <h3>{v.place}</h3>
      <p>回到这个选择后，会改写后面的行程。已收藏的图画、物证和结局都会保留。</p>
      <button className="foil red" onClick={() => go(at, v.pages.length-1)}>回到选择前</button>
      <button className="text-link" onClick={() => select(undefined)}>再想想</button>
    </div> : <>
      <p className="aside">选择一处分岔，重走另一条路。</p>
      <ol className="itinerary">{visited.map((s, i) => {
        const active = i === visited.length - 1
        const option = Array.isArray(s.next) && s.next.find(([id]) => id === run.path[i+1])
        if (!option && !active) return null
        if (s.field && visited[i-1]?.item && !active) return null
        return <li key={i}>
          <button disabled={active} onClick={() => select(i)}>
            <i>{active ? '现在' : '0' + (s.act + 1)}</i>
            <span><strong>{s.place}</strong><small>{s.field ? '现场调查 · '+s.pages[0][2] : option ? option[1] : acts[s.act]}</small></span>
            {option && <Icon name="start"/>}
          </button>
        </li>
      }).reverse()}</ol>
    </>}
  </>
}

export function Notes({ run }: { run: Run }) {
  const [tab, show] = useState('物证')
  const found = evidence(run)
  const visited = history(run)
  const profiles = people(run,visited)
  const items = run.path[0]==='rain' ? classic : exhibits
  const verified = visited.slice(0,-1).flatMap(s=>s.theory?[theories[s.theory]]:[]).reverse()
  const tabs:Record<string,number>={'物证':found.length,'人物':profiles.length,'核证':verified.length,'对白':0}
  return <>
    <h2>随身手记</h2>
    <nav className="tabs journal-tabs">
      {Object.entries(tabs).map(([name,n])=><button key={name} aria-pressed={tab===name} onClick={()=>show(name)}>
        {name}{n>0 ? ' '+n : ''}</button>)}
    </nav>
    {tab==='对白' && <div className="transcript">
      {visited.map((s,i)=>s.field||s.theory||s.chart?null:<section key={i}>
        <h3>{s.place}</h3>{s.pages.slice(0, i === run.path.length-1 ? run.page+1 : undefined).map(([,who,line], j) =>
          <p key={j}><b>{who}</b>{line}</p>)}
      </section>).reverse()}
    </div>}
    {tab==='物证' && (found.length ? <div className="evidence">{found.reverse().map(key => <article key={key}>
      <div><Art id={items[key][1]} /></div>
      <section><h3>{items[key][0]}</h3><p>{items[key][2]}</p></section>
    </article>)}</div> : <p className="aside">手记还是空的。留意身边的人交给你的东西。</p>)}
    {tab==='人物' && (profiles.length ? <div className="evidence profiles">{profiles.map(([who,art,note])=>
      <article key={who}><div><Art id={art}/></div><section><h3>{who}</h3><p>{note}</p></section></article>
    )}</div> : <p className="aside">遇见的人与他们的证言会记在这里。</p>)}
    {tab==='核证' && (verified.length ? <div className="evidence findings">{verified.map(q=>
      <article key={q.title}><div><Art id={q.image}/></div><section><h3>{q.title}</h3>
        <small>{q.answer.map(k=>items[k][0]).join(q.ordered?' → ':' ＋ ')}</small>
        <p>{q.options[q.correct][0]}</p>
      </section></article>)}</div> : <p className="aside">查完第一处现场，核实过的推断会记在这里。</p>)}
  </>
}

type AlbumProps = { shelf: Shelf, replay: (path: string[]) => void, firstTab?: string }
export function Album({ shelf, replay, firstTab = '结局' }: AlbumProps) {
  const [tab, change] = useState(firstTab)
  const [view, focus] = useState<{ art: string, caption?: string, detail?: string }>()
  const { collection, plates, solved, reels, carry } = shelf
  const items = exhibits
  const counts: Record<string, [number, number]> = {
    结局: [Object.keys(reels).length, Object.keys(endings).length],
    物证: [collection.length, Object.keys(items).length],
    画集: [plates.length, pictures.length],
    机关: [solved.length, Object.keys(names).length],
  }
  if (view) return <button className="lightbox" aria-label="收起大图" onClick={() => focus(undefined)}>
    <div className="original"><Art id={view.art}/></div>
    {view.caption && <div><h3>{view.caption}</h3><p>{view.detail}</p></div>}
    <span className="text-link"><Icon name="prev"/> 返回图鉴</span>
  </button>
  return <>
    <h2>灰港图鉴</h2>
    <nav className="tabs">{Object.keys(counts).map(t => <button key={t} aria-pressed={tab === t} onClick={() => change(t)}>{t}</button>)}</nav>
    <p className="aside">{tab === '机关' ? '亲手解开' : '已收集'}　{counts[tab].join(' / ')}</p>
    {tab === '结局' && <>
      <div className="ending-list">{Object.entries(endings).map(([id, [title, art, hint]], i) => {
        const path = reels[id]
        return <button key={id} onClick={() => replay(path)} disabled={!path}>
          <div>{path ? <Art id={art}/> : <Icon name="lock"/>}</div>
          <span><strong>{path ? title : '结局 0' + (i+1)}</strong>
            <small>{path ? '重看终幕与卷末来信' : hint}</small></span>
          {path && <Icon name="play"/>}
        </button>
      })}</div>
      {carry && <button className="carry-note" onClick={() => exportCarry(carry)}><Icon name="download"/>保存续章记录 · {inheritance(carry).title}</button>}
    </>}
    {tab === '物证' && <div className="stamp-list">{Object.entries(items).map(([id, [caption, art, detail]], i) => {
      const owned = collection.includes(id)
      return <button key={id} disabled={!owned} onClick={() => focus({art, caption, detail})}>
        <div>{owned ? <Art id={art}/> : <Icon name="lock"/>}</div><span>{owned ? caption : '物证 ' + String(i+1).padStart(2,'0')}</span>
      </button>
    })}</div>}
    {tab === '画集' && <div className="plate-list">{pictures.map((id, i) => <button key={id} disabled={!plates.includes(id)} aria-label={'画面 ' + (i+1)} onClick={() => focus({ art:id })}>
      {plates.includes(id) ? <Art id={id}/> : <Icon name="lock"/>}
    </button>)}</div>}
    {tab === '机关' && <div className="badges">{Object.entries(names).map(([id, title]) =>
      <div className={solved.includes(id as Trial) ? 'earned' : ''} key={id}>
        <span><Icon name={solved.includes(id as Trial) ? 'check' : 'lock'}/></span>{title}
      </div>)}</div>}
  </>
}
