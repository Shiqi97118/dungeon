import test from 'node:test'
import assert from 'node:assert/strict'
import { playRoute, plans } from './routes.mjs'
import { evidence, history, rewind, scene } from '../src/theatre/state.ts'
import { exhibits } from '../src/theatre/casebook.ts'
import { people } from '../src/theatre/people.ts'
import { film, letter } from '../src/theatre/epilogue.ts'
import { items } from '../src/theatre/story.ts'

function at(run, id, page=0) {
  const i=run.path.indexOf(id)
  assert.notEqual(i,-1,id)
  const r=rewind(run,i,page)
  assert.equal(r.path.at(-1),id)
  assert.equal(r.page,page)
  return r
}
const lines=(r,id)=>scene(at(r,id)).pages.map(([,who,line])=>[who,line])
const text=(r,id)=>lines(r,id).map(([,line])=>line).join(' ')
const profile=(r,name)=>people(r,history(r)).find(([who])=>who===name)?.[2]

test('提姆先开口，后托我看空格。另一条路在墙前才见面，不能把两次相遇拼在一起',()=>{
  const heard=playRoute(plans.publish)
  assert.doesNotMatch(profile(at(heard,'songbird'),'提姆'),/九天|空格/)
  assert.match(profile(at(heard,'songbird',2),'提姆'),/九天/)
  const missed=playRoute(plans.register)
  assert.equal(profile(at(missed,'wall'),'提姆'),undefined)
  const first=profile(at(missed,'wall',1),'提姆')
  assert.match(first,/寻人|失踪/)
  assert.doesNotMatch(first,/九天|空格|画圈/)
  assert.match(profile(at(missed,'printer'),'提姆'),/取蓝纸/)
  assert.doesNotMatch(profile(at(missed,'wall',1),'提姆'),/取蓝纸/)
})

test('同样去了诊所和晚宴，只有托带面包的玩家见过卢多掐边。追问签字的玩家才能听见改口',()=>{
  for(const signature of [true,false]){
    const r=playRoute(signature?plans.spy:plans.spy.replace('signature','promise'))
    const t=playRoute(signature?plans.returning:plans.returning.replace('signature','promise'))
    assert.equal(text(r,'wardIntro').includes('面包'),!signature)
    assert.equal(text(r,'loaf').includes('卢多'),!signature)
    assert.equal(text(t,'trust').includes('撒谎'),signature)
    assert.equal(text(t,'trust').includes('问我签'),signature)
  }
})

test('证物能复核时间和工序，但在揭开账页的墨点前不替玩家解释单位',()=>{
  const r=playRoute(plans.publish,{reverse:true})
  for(const line of [items.line[2],exhibits.line[2]]){
    assert.match(line,/七个结/)
    assert.doesNotMatch(line,/七段|记忆/)
  }
  const reg=exhibits.visit[2]
  assert.match(reg,/四十六号.*七点.*八点/)
  assert.match(exhibits.cutter[2],/一段.*一结.*新绳/)
  assert.doesNotMatch(exhibits.book[2],/七段/)
  assert.doesNotMatch(text(r,'hallBook'),/七段/)
  assert.match(text(r,'marginNote'),/七段/)
  assert.match(text(r,'underOath'),/七号.*空箱/)
  assert.doesNotMatch(text(r,'underOath'),/七箱都|七只都/)
})

test('碎蜡能听见面包师的叮嘱。拼好蜡筒才能在晚宴接数和叫出小名',()=>{
  const whole=playRoute(plans.deal),loose=playRoute(plans.deal.replace('bakersMark','well'))
  const fragment=lines(whole,'races/waxDust').find(([who])=>who!=='旁白')[1]
  assert.match(fragment,/翻面.*糖/)
  assert.doesNotMatch(fragment,/柯德里克|父子/)
  assert.ok(text(whole,'bakersMark').includes(fragment.slice(1,-1)))
  for(const r of [whole,loose]) {
    assert.ok(text(r,'water').includes(fragment))
    const assembled=r===whole
    assert.equal(evidence(at(r,'water')).includes('firstOven'),assembled)
    const speech=lines(r,'water').filter(([name])=>name==='你').flat().join('')
    assert.equal(speech.includes('小柯德里克'),assembled)
    assert.equal(speech.includes('六，七，八'),assembled)
    assert.equal(speech.includes('父亲'),assembled)
  }
})

test('回诊单的自愿二字是别人填的，卢多没能上岸时不再请他当面签字或让他出声',()=>{
  for(const [r,dead] of [[playRoute(plans.break),false],[playRoute(plans.alone),true]]) {
    assert.match(text(r,'duplicate'),/卢多.*替他.*自愿/)
    assert.equal(text(r,'duplicate').includes('他人都没了'),dead)
    assert.equal(text(r,'duplicate').includes('带给他'),!dead)
    assert.equal(letter(r.path).join('').includes('替我问问费恩先生'),!dead)
    if(dead){
      const after=history(r).slice(r.path.indexOf('cut'))
      assert.equal(after.flatMap(s=>s.pages).some(([,who])=>who==='卢多'),false)
      assert.doesNotMatch(film(r.path).map(([,line])=>line).join(''),/卢多随身|一起下井/)
    }
  }
})

test('歌声的空拍先让玩家听见，取得家音并征得同意才有送歌选择，回溯后不带走木塞',()=>{
  const r=playRoute(plans.returning)
  assert.match(text(r,'kept'),/停了一拍/)
  assert.match(text(r,'caught'),/没停/)
  assert.match(text(r,'gift'),/停一下/)
  assert.match(text(r,'valve'),/愿意.*两下.*又敲了两下/)
  assert.ok(scene(at(r,'valve')).next.some(([k])=>k==='send'))
  assert.equal(evidence(at(r,'repair',3)).includes('plug'),false)
  assert.equal(evidence(at(r,'repair',4)).includes('plug'),true)
  assert.equal(evidence(at(r,'meal',4)).includes('plug'),false)
  const alone=playRoute(plans.returning.replace('trust','silence').replace('send','take'))
  assert.equal(alone.path.includes('gift'),false)
  assert.doesNotMatch(text(alone,'valve'),/录音|愿意听/)
  assert.equal(scene(at(alone,'valve')).next.some(([k])=>k==='send'),false)
})

test('没学歌的人只听过开头，没在诊所认出票根时也不能替玛妲作证',()=>{
  for(const r of [playRoute(plans.register),playRoute(plans.claim)]) {
    assert.ok(r.path.includes('hurry'))
    assert.equal(r.path.includes('kept'),false)
    assert.match(text(r,'caught'),/开头/)
    assert.doesNotMatch(text(r,'falseVoice'),/明明空了|你摸了摸小姑娘给的/)
    assert.equal(text(r,'fifth').includes('给我们俩挂号'),r.path.includes('nextInLine'))
    assert.equal(letter(r.path).join('').includes('两张空白船票'),r.path.includes('nextInLine')&&!r.path.includes('stack'))
  }
})
