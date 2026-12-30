import assert from 'node:assert/strict'
import { finishTrial, infer, last, proceed, scene, startCase } from '../src/theatre/state.ts'
import { theories } from '../src/theatre/theories.ts'
import { sites } from '../src/theatre/sites.ts'

// The first six stories double as click-through itineraries. Extra stories cover short paths,
// optional testimony and both ways of distributing sealed letters.
export const plans = {
  publish:'ticket songbird signature quay wind underOath sleeping child printer hall waive north keeper backQuay stack backWard identify trust hidden broadcast',
  register:'table landlady promise lane refuse hurry quietDock printer hall blind harbor dine backWard nextInLine silence speak letters',
  deal:'table songbird promise quay blade cut blueHand seam hurry shred auction buyback north miner backQuay blueCase backWard duplicate bakersMark water contract',
  break:'ticket songbird signature lane sleeping child blueHand printer works petition harbor repair backWard duplicate backQuay giveBook trust unseat',
  oracle:'ticket landlady promise quay blade wind quietDock refuse hurry shred works openEar north miner backQuay giveBook silence take',
  returning:'table songbird signature quay wind blueHand sleeping child printer works coil harbor repair backQuay stack backWard nextInLine trust bakersMark send',
  claim:'ticket landlady signature quay blade cut underOath seam hurry shred hall clerk harbor sew backQuay stack count claim',
  expose:'ticket songbird promise lane seam child blueHand printer auction price north keeper backQuay giveBook linger trust tenth expose',
  spy:'table landlady signature quay wind quietDock refuse child shred auction spy harbor sew backWard nextInLine silence loaf contract',
  chair:'table landlady signature lane refuse hurry quietDock shred auction buyback harbor dine backWard identify trust chair expose',
  alone:'ticket songbird signature quay blade cut underOath sleeping child printer works openEar harbor sew backWard duplicate linger take',
}

export function pick(r,plan,optional=true,reverse=false) {
  const {field,next} = scene(r)
  if (field) {
    const site=sites[field]
    const todo=site.points.filter(p=>!r.path.includes(field+'/'+p.key) && (optional || !p.optional))
    if (reverse) todo.reverse()
    return todo.length ? field+'/'+todo[0].key : site.exit
  }
  const wanted = plan.split(' ')
  return wanted.find(id => next.some(([to])=>id===to)) ?? next.at(-1)[0]
}

export function playRoute(plan,{optional=true,reverse=false,inspect=()=>{}}={}) {
  let r=startCase()
  for (let turn=0;turn<190;turn++) {
    const here = r.path.at(-1)
    const s=scene(r)
    assert.ok(s,here)
    if (r.phase==='curtain') r=proceed(r)
    inspect(r,s)
    while (!last(r,s)) r=proceed(r)
    if (!s.next) return r
    if (s.theory) {
      const q=theories[s.theory]
      const proof = !q.ordered && reverse ? q.answer.toReversed() : q.answer
      for (const key of proof) r=infer(r,{type:'pin',key})
      r=infer(r,{type:'check'})
      r=infer(r,{type:'explain',at:q.correct})
    }
    const next=Array.isArray(s.next) ? pick(r,plan,optional,reverse) : s.next
    r=s.game ? finishTrial(proceed(r),true) : proceed(r,next && Array.isArray(s.next) ? next : undefined)
    assert.equal(r.path.at(-1),next,here+' → '+next)
  }
  assert.fail('路线无法结束')
}
