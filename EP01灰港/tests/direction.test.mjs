import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { shots, directing, extraPaintings, quadrant, sheet } from '../src/theatre/direction.ts'
import { gallery, painting } from '../src/theatre/art.ts'
import { choices, emptyShelf, evidence, proceed, record, restore, rewind, scene } from '../src/theatre/state.ts'
import { plans, playRoute } from './routes.mjs'

test('选段按原脚本走，没查小船不能偷渡进桥洞，木塞只在最后一页取得',()=>{
  for (const optional of [true,false]) {
    const end=playRoute(plans.returning,{optional})
    const dinner=rewind(end,end.path.indexOf('meal'),4)
    const options=choices(dinner,scene(dinner)).map(([id])=>id)
    assert.deepEqual(options,optional?['repair','sew','dine']:['sew','dine'])
    let run=proceed(dinner,'repair')
    if (!optional) {
      assert.strictEqual(run,dinner)
      assert.ok(!evidence(end).includes('plug'))
      continue
    }
    const frames=[]
    for (const art of ['flat','mother','mother','model','mother']) {
      assert.equal(scene(run).pages[run.page][0],art)
      const cut=directing(run.path,run.page,art)
      frames.push(cut?.insert??art)
      const saved=restore(JSON.stringify(record(emptyShelf(),run)))
      assert.deepEqual(saved.run,run)
      assert.deepEqual(saved.plates,[art])
      assert.equal(saved.collection.includes('plug'),run.page===4)
      assert.equal(evidence(run).includes('plug'),run.page===4)
      run=proceed(saved.run)
    }
    assert.deepEqual(frames,['water','laugh','mother','plug','home'])
    assert.equal(run.path.at(-1),'doorstep')
  }
})

test('分支换人换物时让出画面，短版与图鉴沿用原画',()=>{
  for(const [id,page,other] of [
    ['printer',3,'tim'],['harbor',2,'letter'],['meal',3,'memory'],
    ['doorstep',1,'spool'],['behindGate',4,'bell'],['fifth',5,'letter'],
  ]) {
    assert.equal(directing(['arrival',id],page,other),undefined)
  }
  assert.equal(painting('mother').path,painting('hearth').path)
  assert.equal(painting('mother').side,0)
  assert.equal(painting('hearth').side,1)
  assert.equal(painting('model').side,1)
  const originalPaths=new Set(gallery.map(art=>painting(art).path))
  for(const path of extraPaintings) {
    assert.ok(!originalPaths.has(path))
    assert.ok(existsSync('public/'+path),path)
  }
  for(const [id,pages] of Object.entries(shots)) for(const [page,shot] of Object.entries(pages)) {
    assert.equal(directing(['rain',id],Number(page),shot.art),undefined)
  }
})

test('同人连续发言有转折，演出只进入可到达的阅读页，不盖住调查和核证',t=>{
  const reached=new Set(), tiles=new Set(), pairs=new Set()
  for(const plan of Object.values(plans)) for(const optional of [true,false]) {
    let previous
    playRoute(plan,{optional,inspect(run,sc) {
      sc.pages.forEach(([art,who],p)=>{
        const id=run.path.at(-1)+':'+p
        const shot=directing(run.path,p,art)
        if(shot) {
          assert.ok(!sc.field && !sc.chart && !sc.theory,id)
          assert.ok(shot.x>=0 && shot.x<=100 && shot.y>=0 && shot.y<=100 && shot.size>=1,id)
          // Optional evidence can shift the final book request.
          reached.add(shot.insert==='ask'?'homeward:3':id)
          if(shot.insert==='ask') assert.equal(p,sc.pages.length-1)
          if(shot.insert) tiles.add(sheet(shot.insert)+'/'+quadrant(shot.insert))
        }
        if(who!=='旁白' && previous?.who===who && previous.art===art) {
          assert.notDeepEqual(shot,previous.shot,previous.id+' → '+id)
          pairs.add(previous.id+' → '+id)
        }
        previous={who,art,id,shot}
      })
    }})
  }
  const configured=Object.entries(shots).flatMap(([id,pages])=>Object.keys(pages).map(p=>id+':'+p))
  assert.deepEqual(reached,new Set(configured))
  assert.equal(tiles.size,4*extraPaintings.length)
  assert.ok(pairs.has('repair:1 → repair:2'))
  assert.ok(pairs.has('homeward:2 → homeward:3'))
  t.diagnostic(reached.size+' 处取景或动作，'+tiles.size+' 幅插画，'+pairs.size+' 组同人同原画连句')
})
