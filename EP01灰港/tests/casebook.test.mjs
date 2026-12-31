import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { gallery, painting } from '../src/theatre/art.ts'
import { exhibits } from '../src/theatre/casebook.ts'
import { endings } from '../src/theatre/story.ts'
import { observations } from '../src/theatre/observations.ts'
import { sites } from '../src/theatre/sites.ts'
import { film, inheritance, letter } from '../src/theatre/epilogue.ts'
import { blankInquiry, matched, proved, reason, theories } from '../src/theatre/theories.ts'
import { evidence, history, infer, proceed, record, restore, rewind, scene, emptyShelf, previous } from '../src/theatre/state.ts'
import { plans, playRoute } from './routes.mjs'

test('核证短注可单独辨认每件物证，不截短原文或提前显示结论',()=>{
  const pool=new Set(Object.values(theories).flatMap(q=>q.pool))
  assert.deepEqual(new Set(Object.keys(observations)),pool)
  for (const key of pool) {
    const [, ,note]=exhibits[key]
    const summary=observations[key]
    assert.ok(summary.trim() && summary.length < note.length,key)
    assert.ok(!/[…]|正确答案|推断成立/.test(summary),key)
  }
  for (const q of Object.values(theories)) {
    assert.equal(new Set(q.pool.map(key=>observations[key])).size,q.pool.length,q.title)
  }
})

const saveAt = r => restore(JSON.stringify(record(emptyShelf(),r))).run
const runAt = (r,key) => rewind(r,r.path.indexOf(key))
const brief = ['register','oracle','claim','spy']

test('从船票到来信，六种结局、每处现场、全部物证与每幅画都能亲手取得', t=>{
  const collected=new Set(), seen=new Set(['KV-01']), proven=new Set(), visited=new Set(), ends=new Set()
  for (const [key,plan] of Object.entries(plans)) {
    const optional=!brief.includes(key)
    const run=playRoute(plan,{optional,reverse:!optional,inspect(r,s) {
      if (s.field) {
        visited.add(s.field)
        const site=sites[s.field]
        const done=site.points.filter(p=>r.path.includes(s.field+'/'+p.key))
        assert.equal(s.next.some(([to])=>to===site.exit),site.points.every(p=>p.optional||done.includes(p)))
        for (const p of done) assert.strictEqual(proceed(r,s.field+'/'+p.key),r)
      }
      for(const [art,who,line] of s.pages) {
        assert.ok(gallery.includes(art),art)
        assert.ok(who && line)
        seen.add(art)
        if (r.path.includes('cut')) assert.notEqual(who,'卢多')
      }
      if (s.item) {
        assert.ok(exhibits[s.item],s.item)
        assert.ok(gallery.includes(exhibits[s.item][1]))
        collected.add(s.item)
      }
      if(s.theory) {
        proven.add(s.theory)
        const have=evidence(r)
        for(const k of theories[s.theory].pool) assert.ok(have.includes(k),s.theory+' 缺少 '+k)
        assert.strictEqual(infer(r,{type:'pin',key:'echo-nonexistent'}),r)
        assert.strictEqual(proceed(r),r)
      }
    }})
    for (const id of plan.split(' ')) assert.ok(run.path.includes(id),key+' 缺少 '+id)
    const h=history(run), result=inheritance(run.path)
    ends.add(result.ending)
    if (Object.hasOwn(endings,key)) assert.equal(result.ending,key)
    assert.equal(new Set(h.filter(s=>s.field).map(s=>s.field)).size,6)
    assert.equal(h.filter(s=>s.theory).length,8)
    assert.equal(new Set(evidence(run)).size,evidence(run).length)
    assert.equal(run.path.filter(id=>id.includes('/')).length,optional?24:18)
    assert.equal(['hall','auction','works'].filter(id=>run.path.includes(id)).length,1)
    assert.notEqual(run.path.includes('flat'),run.path.includes('mount'))
    assert.equal(result.testimony.length,result.revisited.length)
    assert.equal(run.path.includes('gift'),result.learnedSong && result.wentBelowTogether)
    if (result.ending==='returning') assert.ok(run.path.includes('works') && run.path.includes('gift'))
    if (result.ending==='register') assert.equal(result.foundCarbon,run.path.includes('letters'))
    if (result.ending==='deal') assert.ok(result.heardOffer && run.path.includes('auction'))
    if (result.ludo==='lost') assert.ok(!result.wentBelowTogether && !run.path.includes('gift'))
    assert.ok(letter(run.path).join('').includes('还你'))
    for(const [id] of film(run.path)) seen.add(id)
    const done={...run,phase:'done'}
    const saved=restore(JSON.stringify(record(emptyShelf(),done)))
    assert.deepEqual(saved.run,done)
    assert.deepEqual(saved.carry,run.path)
    t.diagnostic(key+' · '+result.title+' · '+h.filter(s=>!s.field&&!s.chart&&!s.theory).flatMap(s=>s.pages).length+' 页正文 · '+evidence(run).length+' 件物证')
  }
  assert.deepEqual(collected,new Set(Object.keys(exhibits)))
  assert.deepEqual(seen,new Set(gallery))
  assert.deepEqual(proven,new Set(Object.keys(theories)))
  assert.deepEqual(visited,new Set(Object.keys(sites)))
  assert.deepEqual(ends,new Set(Object.keys(endings)))
  assert.equal(seen.size,gallery.length)
  for(const id of seen) assert.ok(existsSync('public/'+painting(id).path),id)
  for(const song of ['sounding','embers','undertow']) assert.ok(existsSync('public/audio/'+song+'.mp3'))
})

test('证物成对不分先后，末次证词必须按因果排列。错误物证和猜错结论都无法过关',()=>{
  for (const q of Object.values(theories)) {
    assert.equal(q.pool.length,new Set(q.pool).size)
    assert.ok(q.answer.every(k=>q.pool.includes(k)))
    const sequences=(picked=[])=>{
      if(picked.length<q.answer.length) {
        for(const k of q.pool) if(!picked.includes(k)) sequences([...picked,k])
        return
      }
      let i={...blankInquiry(),selected:picked}
      const correct=q.ordered?picked.join('/')==='visit/book/echo':q.answer.every(k=>picked.includes(k))
      assert.strictEqual(reason(q,i,{type:'explain',at:q.correct}),i)
      i=reason(q,i,{type:'check'})
      assert.equal(matched(q,i),correct)
      assert.equal(i.misses,correct?0:1)
      for(const [at,[label,reply]] of q.options.entries()) {
        assert.ok(label && reply)
        const j=reason(q,i,{type:'explain',at})
        if(correct) assert.equal(!!proved(q,j),at===q.correct)
        else assert.strictEqual(j,i)
      }
    }
    sequences()
  }
})

test('选择中途退出可续上。错证、错判、分层提示与有序证词都会保留',()=>{
  const full=playRoute(plans.returning)
  let r=runAt(full,'chainTest')
  const pin=key=>{r=infer(r,{type:'pin',key})}
  const act=type=>{r=infer(r,{type})}
  for(const k of ['book','visit','echo']) pin(k)
  act('check')
  assert.equal(r.inquiry.misses,1)
  assert.strictEqual(proceed(r),r)
  for(let n=0;n<3;n++) act('hint')
  assert.equal(r.inquiry.clue,2)
  assert.deepEqual(saveAt(r),r)
  act('clear')
  pin('visit')
  assert.deepEqual(saveAt(r),r)
  pin('book'); pin('echo'); act('check')
  r=infer(r,{type:'explain',at:1})
  assert.equal(r.inquiry.misses,2)
  assert.strictEqual(proceed(r),r)
  assert.deepEqual(saveAt(r),r)
  r=infer(r,{type:'explain',at:0})
  assert.equal(proceed(saveAt(r)).path.at(-1),'lastWord')
  const edit=change=>saveAt({...r,inquiry:{...r.inquiry,...change}})
  assert.equal(edit({selected:['visit','visit','echo']}),undefined)
  assert.equal(edit({selected:['visit','fare','echo']}),undefined)
  assert.equal(edit({selected:['book','visit','echo']}),undefined)
  assert.equal(edit({checked:'yes'}),undefined)
  assert.equal(edit({misses:-1}),undefined)
  assert.equal(edit({verdict:13}),undefined)
  assert.equal(saveAt({...r,path:['arrival','returning']}),undefined)
  const s=runAt(full,'scale')
  assert.strictEqual(proceed(s,'weighTest'),s)
  assert.equal(saveAt({...s,path:[...s.path,'scale/tare','scale','scale/tare']}),undefined)
  assert.deepEqual(previous(runAt(full,'scale/brassPan')).path,s.path)
})

test('调查顺序任选，跳过旁证影响追问与回访次数。第二轮不继承尚未入手的现场物证',()=>{
  const full=playRoute(plans.returning,{reverse:true})
  const short=playRoute(plans.returning,{optional:false})
  assert.ok(full.path.includes('backWard') && full.path.includes('backQuay'))
  assert.equal(short.path.includes('backWard'),false)
  assert.ok(!short.path.includes('repair') && !short.path.includes('blueHand') && !short.path.includes('sleeping'))
  const stage=runAt(full,'secondMap')
  assert.equal(evidence(stage).includes('home'),false)
  assert.equal(proceed(stage,'send'),stage)
  assert.equal(proceed(stage,'hall').path.at(-1),'hall')
  const s=record(record(emptyShelf(),{...full,phase:'done'}),stage)
  assert.deepEqual(restore(JSON.stringify(s)).carry,full.path)
  assert.deepEqual(scene(runAt(full,'weighTest')).theory,'weighTest')
  for(const route of ['works','auction','hall']) {
    for(const change of ['lane hurry trust','quay blade cut child','quay wind child trust','quay wind child silence']) {
      const r=playRoute(route+' '+change)
      const options=scene(runAt(r,route==='works'?'valve':route==='auction'?'offer':'square')).next.map(([id])=>id)
      assert.equal(options.includes('send'),route==='works' && change.includes('child trust'))
      assert.equal(options.includes('contract'),route==='auction')
      assert.equal(options.includes('broadcast'),route==='hall')
    }
  }
})

test('存档能迁移半途核证，拒绝损坏和错用的续章文件。导入时合并图鉴但保留本机结局选择',async()=>{
  const {importProgress,readSave,writeSave,maxSaveBytes}=await import('../src/theatre/saves.ts')
  const a=playRoute(plans.returning),b=playRoute(plans.deal)
  const local=record({...emptyShelf(),collection:['home'],muted:true},{...a,phase:'done'})
  const previous=record({...emptyShelf(),collection:['pin']},{...b,phase:'done'})
  const partial=infer(runAt(b,'lotTest'),{type:'pin',key:'launch'})
  const from=readSave(writeSave(record(previous,partial)))
  assert.deepEqual(from.run,partial)
  const merged=importProgress(local,from)
  assert.deepEqual(merged.run,partial)
  assert.ok(merged.muted && merged.collection.includes('pin') && merged.collection.includes('home'))
  assert.deepEqual(merged.carry,a.path)
  assert.deepEqual(merged.reels,{returning:a.path, deal:b.path})
  assert.equal(readSave(JSON.stringify(inheritance(b.path))),undefined)
  assert.equal(readSave(writeSave({...previous,run:{...partial,page:99}})),undefined)
  assert.equal(readSave('x'.repeat(maxSaveBytes+1)),undefined)
  assert.equal(readSave('{'),undefined)
})

test('手记只透露当前页以前得知的名字和事实，回溯会撤回证言',async()=>{
  const {people}=await import('../src/theatre/people.ts')
  const r=playRoute(plans.returning)
  const names=(id,i=0)=>{
    const scene=rewind(r,r.path.indexOf(id),i)
    return people(scene,history(scene)).map(([who])=>who)
  }
  assert.deepEqual(names('arrival'),[])
  assert.ok(names('nellaBack',1).includes('过磅人'))
  assert.ok(!names('nellaBack',1).includes('内拉'))
  assert.ok(names('nellaBack',2).includes('内拉'))
  assert.ok(names('wardTest').includes('护士'))
  assert.ok(names('martaBack',3).includes('玛妲'))
  assert.ok(names('porch').includes('皮普 · 失踪'))
  assert.ok(!names('secondMap').includes('菲利克斯'))
  assert.ok(!names('returning').includes('法比安'))
})
