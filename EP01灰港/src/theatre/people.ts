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
  add('罗莎','rosa',finished('fifth')?'酒馆老板。曾替山里的人守门。九十天前，她给了我们两盏灯。':'七灯酒馆的老板。一直空着第七盏灯。')
  add('守钟人','ringer',finished('worksBack')?'三个月来，他只能靠钟绳听见妻子把话说完。':'灰袍人。他从钟里拆掉了钟舌。')
  add('提姆','tim',finished('pressBack')?'拾名人的乐手。查出取走印铺蓝纸的人在等最后一个圈。':'半身人乐手。他在替失踪的人守一面墙。')
  add('卢多','P-LUDO',finished('cut')?'铜脉商会的经手人。他没能从吊桥下回来。':
    finished('trust')?'费恩夫人的儿子。他承认自己签了字，和我一起下井。':
    finished('rescued')?'我在栈桥边把他拉了上来。他交给我一枚磨亮的徽章。':'卢多·费恩，铜脉商会职员。他母亲今天叫了他一声先生。')
  add('费恩夫人','mother',finished('meal')?'她认出了送饭的玛妲，想请她留下来吃一顿热饭。':
    finished('wardTest')?'四十六号病人。一小时里，听筒从她身上收去了七段。':'卢多的母亲。还记得一个爱擦铜扣的孩子。')
  if(met.has('内拉')) add('内拉','nella',finished('blueHand')?'第七码头的过磅人。她交出了女儿描字用的木板，请我别牵连孩子。':
    finished('underOath')?'她肯具名作证，条件是连同当晚的工钱一起公开。':'第七码头的过磅人。我用七号箱上两个相同的数字换来了她的名字。')
  else add('过磅人','nella','她拦在一道白线后面，还没告诉我名字。')
  if(met.has('玛妲')) add('玛妲','marta',finished('nextInLine')?'九十天前，替我们两人挂号的就是她。':
    finished('sleeping')?'夜班护士。她让我把第九个病人的手印交给他的姐姐。':'诊所的夜班护士。她负责听轮声，在红线上打结。')
  else add('护士','marta','她知道计数轮的规矩。费恩夫人想请我读一读墙上的小字。')
  add('小姑娘','child',finished('kept')?'她把祖母的录音筒托付给我，歌里有一处空拍。':'在诊所门口守着一首旧歌。')
  add('阿佳莎','agatha',finished('printer')?'拾名人。她把存根交给我，约定按户还信。':'拾名人。她还在找弟弟皮普。')
  if(met.has('阿佳莎')||finished('sleeping')) result.push(['皮普 · 失踪','spool',finished('sleeping')?
    '替船家写信的第九个病人。服药睡着的那一次，椅子什么也没收到。':'阿佳莎还记得他跑得很快。'])
  add('法比安','fabian',finished('waive')?'议会的会计。担保合同的骑缝不合，暂时保住了妻子的船。':'一位替商会经手账目、做过见证的会计。')
  add('菲利克斯','felix',finished('lotTest')?'银舌拍卖师。我在他声称有四百年的笑声里听见了小夏燕号。':'银舌拍卖行的主人。他有一张印着我的姓的请柬。')
  if(met.has('博林·铁砧')) result.push(['博林·铁砧','borin',finished('miner')?'白砾的矮人镇长。替我保管借据，等着罗莎的一封信。':'白砾的矮人镇长。祖辈是铸造石锤印的工匠。'])
  if(met.has('伊芙琳·格雷')) result.push(['伊芙琳·格雷','P-EVELYN',finished('keeper')?'守井人。她把我的来访记进笔记，留下借据原件。':'白砾的守井人。她让我别急着把手指放到纸上。'])
  if(met.has('柯德里克')||finished('courtTest')||finished('well')) result.push(['柯德里克','cedric',finished('dinner')?
    '商会会长。邀我坐上铜塔的第十二席。':finished('courtTest')?'商会会长。药款转进了他的私户丁十七。':'井里的人让我们把预言交给他。'])
  return result.reverse()
}
