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
  line:['诊所的红绳','wrist','费恩夫人记得自己只来过一次。她伸出左手，手腕上的红绳打了七个结。'],
  bill:['残缺的旧票','paper','从寻人启事背面揭下的半张旧票。墨迹里只认得出「十八」两个字。'],
  load:['湿透的货单','GH-01','卢多落水时拦下的货单。七箱都按足重收了运费，下面有菲利克斯和卢多两人的签名。'],
  shard:['无舌铜钟','bell','守钟人交给我的小铜钟。没有钟舌，钟里倒藏了一块摸上去冰凉的晶体。'],
  book:['记忆账本','GH-E1','商会在四十六号费恩夫人的名字旁边记了个「七」。这一栏写着「收取量」。'],
  invite:['银叶请柬','felix','菲利克斯当面压上去的银箔。请柬没填日期，却事先印好了我的姓。'],
  note:['会计的底稿','fabian','法比安抄下的药款数目。最后一笔刚够买一船麦子。买麦的钱，播种前一星期就已付清。'],
  carbon:['名单的存根','agatha','阿佳莎在地板下藏的副本。家属的住址和认人时画的圈都留在纸上。'],
  glass:['空席的银叶','GH-07','铜塔长桌摆了十二套餐具。我的盘子里有一片银叶，是第十二席的信物。'],
  fare:['多出来的船票','letter','第二张船票背面那行字，和九十天前替罗莎算账的人留下的笔迹一样。'],
  knocks:['桌下的刻痕','knock','一长，两短。还没低头看见桌底那三道刻痕，我就已经敲对了。'],
  stencil:['描字木板','type','内拉的女儿照着这块板，把货单上的「退筒」改成「麦种」。板子背面刻着拾名印铺的地址。'],
  sworn:['过磅人的证词','brassPan','内拉只肯证明七号箱复秤时是空的。她还要我把下半张一起念出来，上面记着当晚每个工人该拿的工钱。'],
  ninth:['第九个手印','spool','第九个领到安神药的病人叫皮普。玛妲把这张有他手印的纸交给我，请我带给他姐姐。'],
  stay:['暂停追缴的回单','cinder','担保附页和主卷的骑缝印拼不起来。查清之前，法比安太太的小船不能扣。'],
  pin:['银叶袖扣','banquet','委托人留在拍卖行的信物。带着它去铜塔赴宴，就有权先开价。'],
  lifeline:['留在塔下的绳','rope','七个夜班工人把绳子放进了井里。想让他们帮忙往上拉，就拽三下。'],
  plug:['小船的木塞','model','这枚木塞能堵住船底的洞。费恩夫人偏要留一点漏水的地方。她说这样儿子就得回来。'],
  fish:['收货鱼头戳','brassPan','铜牌和绒垫上的两截鱼尾正好拼上这枚鱼头。戳背面记着收货的地方，铜塔厨房的饮水桶。'],
  wagons:['六辆车的车号','nella','有人被硬推上了车。内拉把六辆车的号码刻在鞋底。她说蓝纸上圈最密的那几户最先有人去接。'],
  swallow:['一笔笑声的价钱','boat','商会给小夏燕号头一趟出港时的笑声开了个价。换成新靴子，足够买一百双。'],
  blank:['空号卡','type','玛妲给我的卡片，能遮住纸上的姓名。井里仍然能认出那个人的声音。'],
  nextSeat:['下一张回诊单','letter','下一位回诊的人是卢多·费恩。「自愿」两个字已经有人替他写好了。'],
  firstOven:['面包师的旧蜡筒','bakery','一个父亲教孩子揉面，喊他「小柯德里克」。蜡筒背面刻着试用记录，父子各一段。'],
  paired:['钉在一起的票根','hands','两张票根钉在一起，夹在下一批挂号纸中。玛妲说，九十天前是她替我和另一个人挂的号。'],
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
