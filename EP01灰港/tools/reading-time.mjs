// A reading-time scenario, not play telemetry. Each route comes from an actual state traversal.
import { plans,playRoute } from '../tests/routes.mjs'
import { history,frameSeconds } from '../src/theatre/state.ts'
import { film,inheritance } from '../src/theatre/epilogue.ts'

const count=text=>(text.match(/[\p{L}\p{N}]/gu)??[]).length
const table=[]
for (const [name,plan] of Object.entries(plans)) {
  const optional=!['register','oracle','claim','spy'].includes(name)
  const r=playRoute(plan,{optional}), scenes=history(r)
  const story=scenes.filter(s=>!s.chart&&!s.field&&!s.theory).flatMap(s=>s.pages).map(p=>p[2])
  const choices=scenes.filter(s=>!s.field && Array.isArray(s.next))
  const points=r.path.filter(id=>id.includes('/')).length
  const boards=scenes.filter(s=>s.game).length
  const proofs=scenes.filter(s=>s.theory).length
  const text=story.join('')
  const labels=count(choices.flatMap(s=>s.next).map(c=>c[1]).join(''))
  const filmSeconds=film(r.path).length*frameSeconds+5.4*(1+Number(r.path.includes('cut')))
  const minutes=(speed,page,decision,trial,spot,proof)=>
    +((count(text)+labels)/speed+(story.length*page+choices.length*decision+boards*trial+points*spot+proofs*proof+filmSeconds)/60).toFixed(1)
  table.push({name,ending:inheritance(r.path).title,pages:story.length,characters:text.length,words:count(text),labels,choices:choices.length,points,proofs,boards,
    fast:minutes(425,.75,6,32,2,36),regular:minutes(330,1.25,11,65,4,60),slow:minutes(265,1.8,18,98,7,90)})
}
console.table(table)
