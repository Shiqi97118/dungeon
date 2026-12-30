import { items, sceneFor, type Scene } from './story.ts'
import { siteItems, surveyScene } from './sites.ts'
import { theories } from './theories.ts'
import { harbour } from './harbour.ts'
import { leads } from './leads.ts'
import { visits } from './returns.ts'
import { tideScenes } from './tide.ts'
import { outcomes } from './outcomes.ts'

export const exhibits: typeof items = {
  ...items, ...siteItems,
  line:['诊所的红绳','wrist','费恩夫人左腕的红线上共有七个结。她记得自己只去过一次。'],
  bill:['残缺的旧票','paper','从名单背面揭下的半截旧票。只剩下「十八」二字。'],
  load:['湿透的货单','GH-01','用一条命截下的货单。七箱全部记足运费，经手人是菲利克斯和卢多。'],
  shard:['无舌铜钟','bell','守钟人带来一只没有钟舌却能发声的铜钟，里面藏着一枚冰冷的晶体。'],
  book:['记忆账本','GH-E1','四十六号，费恩夫人。商会在她的收取量一栏记下一个七。'],
  invite:['银叶请柬','felix','菲利克斯当场做的赝品。你的姓早已印好，日期尚未敲定。'],
  fare:['多出来的船票','letter','第二张船票背面的字，和九十天前七灯酒馆的一笔旧账对得上。'],
  knocks:['桌下的刻痕','knock','一长，两短。还没看见那三道槽，手已经记起了怎么敲。'],
  stencil:['描字木板','type','内拉的女儿照着它把退筒描成了麦种。背后刻有拾名印铺的地址。'],
  sworn:['过磅人的证词','brassPan','七号复秤时是空的。下半张记的是当夜搬运工应得的工钱。'],
  ninth:['第九个手印','spool','安神药启用时的第九位病人是皮普。护士玛妲托你把这张纸带给他的姐姐。'],
  stay:['暂停追缴的回单','cinder','担保附页的骑缝不合。查明前，没人能扣走法比安太太的船。'],
  pin:['银叶袖扣','banquet','委托人给拍卖行的信物。带它上桌的人按照规矩可以先开价。'],
  lifeline:['留在塔下的绳','rope','七个夜班工人将绳头送进井里。拽三下，楼上的人就会一起拉。'],
  plug:['小船的木塞','model','费恩夫人知道堵住漏洞的办法。她还是留了一点水，好让儿子早点回来。'],
  fish:['收货鱼头戳','brassPan','七号箱的半枚鱼尾和半枚鱼头合在一起。送进铜塔厨房的东西装在水桶里。'],
  wagons:['六辆车的车号','nella','内拉把每辆车的车号都刻在了鞋底。蓝纸上圈最多的人家最先被接走。'],
  swallow:['一笔笑声的价钱','boat','小夏燕号头航时的一段欢笑，价钱足够买下一百双新靴子。'],
  blank:['空号卡','type','盖住一个姓名，井里依旧能认出那段声音。玛妲留给你用在必要的时候。'],
  nextSeat:['下一张回诊单','letter','下一位是卢多本人。回诊单上的「自愿」却是别人替他写的。'],
  firstOven:['面包师的旧蜡筒','bakery','一个孩子在学揉面。父亲叫他小柯德里克。蜡筒背面的试用记录写着父子各一段。'],
  paired:['钉在一起的票根','hands','下一批挂号纸里夹着两张熟悉的船票。玛妲认得九十天前的你们。'],
}

export function resolveScene(id: string, path: string[]): Scene {
  if (path[0] !== 'arrival') return sceneFor(id,path)
  const field = surveyScene(id,path)
  if (field) return field
  if (Object.hasOwn(theories,id)) {
    const q = theories[id]
    return {act:q.act,place:'核证 · '+q.title,pages:[[q.image,q.voice,q.line]],theory:id,next:q.then}
  }
  return harbour(id,path) ?? leads(id,path) ?? visits(id,path) ?? tideScenes(id,path) ??
    outcomes(id,path) ?? sceneFor(id,path)
}
