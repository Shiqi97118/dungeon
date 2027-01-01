import type { Scene } from './story.ts'
import type { Run } from './state.ts'

type Entry = [name:string, image:string, note:string]
// Profiles appear only after that line was heard. Rewinding may retract a name or a statement.
export function people(r:Run,scenes:Scene[]) {
  const pages=scenes.flatMap((sc,n)=>sc.pages.slice(0,n===scenes.length-1?r.page+1:undefined))
  const met=new Set(pages.map(([,who])=>who))
  const finished=(id:string)=>r.path.slice(0,-1).includes(id)
  const result:Entry[]=[]
  function add(name:string, art:string, note:string) {
    if (met.has(name)) result.push([name,art,note])
  }
  add('罗莎','rosa',finished('fifth')?'七灯酒馆的老板。九十天前她给了我们两盏灯，最后是我一个人把两盏都提了回来。':'七灯酒馆的老板。她说得等钟敲到第七下，才肯点亮最后一盏灯。')
  add('守钟人','ringer',finished('worksBack')?'三个月了，他头一回听妻子说完这么长一句话。声音是从钟里传出来的。':'穿灰袍的守钟人。他说钟楼的钟舌是他亲手拆的。')
  add('提姆','tim',finished('pressBack')?'拾名人的乐手。他亲眼看见取蓝纸的人一直等到最后一个圈画上去。':
    r.path.includes('wall')?'半身人乐手。他帮人把失踪者的名字贴在低潮街那面墙上。':
    finished('songbird')||r.page>=2?'他托我去看寻人名单上空了九天的格子，有没有填上名字。':'酒馆里的乐手。他也听到了地板底下的动静。')
  add('卢多','P-LUDO',finished('cut')?'铜脉商会的经手人。我割了吊索，他没能上岸。':
    finished('trust')?'卢多承认，诊疗单上的字是他替母亲签的。他决定跟我一起下井。':
    finished('rescued')?'栈桥翻了，我拉住他的手。他把自己那枚擦得锃亮的徽章交给了我。':finished('ludo')?'铜脉商会的卢多·费恩。他母亲今早管他叫「先生」。':'铜脉商会的卢多·费恩。他听见有人在酒馆地板底下叫他的小名。')
  add('费恩夫人','mother',finished('meal')?'她叫出了玛妲的名字，想留她在家吃顿热饭。':
    finished('wardTest')?'四十六号病人。她在诊所只待了一个钟头，听筒就收走了七段。':'卢多的母亲。她还在找那个一紧张就擦铜扣的小男孩。')
  if(met.has('内拉')) add('内拉','nella',finished('blueHand')?'第七码头的过磅人。她把闺女描字用的木板交给了我，求我别去孩子的学校。':
    finished('underOath')?'她愿意在证词上签名，只要我把大伙儿该拿的工钱也念给人听。':'第七码头的过磅人。棚里的人搬了多少斤货，就拿多少工钱。')
  else add('过磅人','nella','她在第七码头过磅。我还不知道她叫什么。')
  if(met.has('玛妲')) add('玛妲','marta',finished('nextInLine')?'诊所的夜班护士。她认出了那两张旧票根。九十天前，我俩挂号时遇到的就是她。':
    finished('sleeping')?'夜班护士。她托我把皮普的手印带给他姐姐。':'昨晚守在诊所的只有她。计数轮每响一次，她就得在病人腕上打一个结。')
  else add('护士','marta','低潮街诊所的护士。交班时，她来收费恩夫人腕上的红绳。')
  add('小姑娘','child',finished('kept')?'她把奶奶的录音筒托付给我。唱到最后一句时，要空出一拍等人接。':'她抱着录音筒在门廊下听歌。她奶奶也会唱这支曲子。')
  add('阿佳莎','agatha',finished('printer')?'她让我带走了存根。我答应过她，按住址一家家送信，让收信人自己拆。':'她还在找弟弟皮普，记得他小时候跑得快，却想不起他的头发是什么颜色。')
  if(met.has('阿佳莎')||finished('sleeping')) result.push(['皮普 · 失踪','spool',finished('sleeping')?
    '靠给船家写信过活。诊所给他吃过安神药。那次他睡着了，椅子什么也没收到。':'阿佳莎的弟弟。小时候他跑起来，姐姐怎么都追不上。'])
  add('法比安','fabian',finished('waive')?'议会的会计。担保附页上的印和主卷合不拢，妻子的渔船暂时保住了。':'会计，经手过铜脉商会的账。')
  add('菲利克斯','felix',finished('lotTest')?'银舌拍卖行的主人。他说笑声录在四百年前，里面却有人喊小夏燕号的船名。':r.path.includes('lot')?'银舌拍卖师。他声称玻璃罩里那段笑声有四百年了。':'银舌拍卖行的主人。')
  if(met.has('博林·铁砧')) result.push(['博林·铁砧','borin',finished('miner')?'白砾的矮人镇长。他把借据锁进铁箱，托我带封罗莎亲笔写的信给他。':'白砾的矮人镇长。他祖父替人砌井，也给人刻借据。'])
  if(met.has('伊芙琳·格雷')) result.push(['伊芙琳·格雷','P-EVELYN',finished('keeper')?'白砾的守井人。她留下了借据，在笔记里写下我们说好还要见面。':'白砾的守井人。她一见到借据就拦着我，不让我往上按指印。'])
  if(met.has('柯德里克')||finished('courtTest')||finished('well')) result.push(['柯德里克','cedric',finished('dinner')?
    '铜脉商会的会长。他请我坐上铜塔晚宴的第十二席。':finished('courtTest')?'商会会长。诊所一年的药钱都转进了他的私人户头丁十七。':'井里报完粮价和船期，有人点名要把消息送给他。'])
  return result.reverse()
}
