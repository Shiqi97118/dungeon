import { sceneFor, type Scene } from './story.ts'
import { chapter, route, say, tell } from './script.ts'

const night = chapter(0)
const flood = chapter(1)
const day = chapter(2)

export function harbour(id: string, path: string[]): Scene | undefined {
  const has = (key: string) => path.includes(key)
  const dead = has('cut')
  const afterClinic = has('nellaBack') ? 'wall' : 'lateQuay'
  const afterDock = has('martaBack') ? 'wall' : 'lane'
  switch (id) {
    case 'arrival': return night('灰港 · 西码头', [
      ...sceneFor('rain',path).pages.slice(0,2),
      tell('boat','渡船往左一偏。你伸出手去扶身边的人，抓回来一把冷雨。船夫在你背后咂了咂嘴。'),
      say('GH-01','船夫','又是买了两张票的。退一张吧，朋友。靠岸以后，就退不了了。'),
      tell('letter','票根湿透了。两张都是你亲手签的名，第二张背面多了一行小字。'),
      say('hands','票上的字','要是只剩你一个人，就去七灯酒馆，坐我们那张桌子。'),
      ...sceneFor('rain',path).pages.slice(2),
    ], [['ticket','把多买的船票放到吧台上'],['table','自己去找那张桌子']])
    case 'ticket': return night('七灯酒馆 · 账台', [
      tell('letter','罗莎拿票对着火照了一会儿，从一串赊账的纸条里撕下一小片，拼在票边。'),
      say('rosa','罗莎','九十天前，你们在这儿喝了两杯苹果酒。你付了酒钱，另一位拿笔替我算完半个月的账。'),
      say('hands','你','叫什么名字？'),
      say('rosa','罗莎','问得好。我每个月给人算工钱，只漏过这一个。你瞧，不光名字，连我算错的那两个数也没了。'),
      tell('ink','账纸上一团白，边缘还有半个墨点。把票上的字靠近它，白处慢慢热了起来。'),
    ], 'stranger', 'fare')
    case 'table': return night('七灯酒馆 · 靠炉桌', [
      tell('GEN-01','每张桌子都坐了人，只有火炉旁空着半张长凳。你刚坐下，手指已经探到了桌子底下。'),
      tell('knock','一长，两短。桌板背面刻着三道槽。你的手指不用你吩咐，依次敲了过去。'),
      say('rosa','罗莎','头两个月，我一听见这三下就多烫一只杯子。浪费了我多少好酒。'),
      say('hands','你','那个人还来过吗？'),
      tell('hearth','罗莎没回答。她把柜子里一直倒扣在最里头的那只杯子拿出来，斟满了。'),
    ], 'stranger', 'knocks')
    case 'ludo': return night('七灯酒馆 · 靠窗桌', [
      ...sceneFor(id,path).pages,
      tell('wrist','他急着把衣袖往下拽。手腕露出一道颜色比周围浅得多的窄印子。'),
    ], [['signature','问他当时签过什么'],['promise','答应先去问问他母亲']],'slip')
    case 'signature': return night('七灯酒馆 · 诊疗单', [
      say('P-LUDO','卢多','作保。家属吸墨，病人按印。我签的时候他们催得紧，后头还排着五六十个人。'),
      say('letter','你','作什么保？'),
      tell('P-LUDO','他拿出手帕擦了两遍胸口的铜徽章。那东西亮得已经能照见你了。'),
      say('P-LUDO','卢多','我在商会签了二十年字。你要问我哪一张上面写着什么，我只答得出最头一张。'),
    ], 'crossing')
    case 'promise': return night('七灯酒馆 · 一块手帕', [
      say('P-LUDO','卢多','她要是说从没来过这儿，别跟她争。她做了十五年酒馆的早饭，比罗莎还早来三年。'),
      tell('memory','他用手帕裹好两片面包。走了几步，又折回来，把边上一圈硬的掰掉。'),
      say('P-LUDO','卢多','麻烦你。她饭量好，就是总记不清吃过没有。你让她再吃一点。'),
    ], 'crossing')
    case 'crossing': return flood('七灯酒馆 · 后门', [
      ...sceneFor(id,path).pages,
      say('rosa','罗莎','退潮前得跑完两处。码头看货，诊所看人。桥一翻，你再想过街可就得绕一大圈。'),
      tell('chart','她用两个酒瓶按住一张港图。西边传来一阵乱哨，东边的诊所正在收最后几张号牌。'),
    ], 'firstMap','key')
    case 'firstMap': return { ...flood('雨夜 · 灰港', [
      tell('chart','先赶去哪边？两处都要查，先到的人才能插手码头的事。'),
    ], [['quay','跟卢多验货，赶在吊桥翻起之前'],['lane','先见费恩夫人，把吊桥交给船工']]), chart:true }
    case 'rescued': case 'cut': return {...sceneFor(id,path),next:'dockIntro'}
    case 'lateQuay': return flood('西码头 · 翻桥', [
      tell('boat','上游的桥挤满了人。你从挑鱼篓的人群里钻出来，眼前整片栈桥已经翻进水里。'),
      say('nella','过磅人','来找签单的？他吊在半空那阵子，你们人都上哪儿去了？'),
      tell('rope','卢多在一只翻扣的水桶上坐着。一个水手用牙咬住绷带的另一头，替他扎紧。'),
      say('P-LUDO','卢多','小艇过去了。上面有张单子，盖了我的章。我看见他们……能不能替我去看一眼七号箱？'),
      tell('hands','他伸出右手，想给水手一枚银币。水手只要他明天来还那条被扯坏的头巾。'),
    ], 'dockIntro')
    case 'dockIntro': return flood('第七码头 · 避雨', [
      dead ? tell('rope','有人还在往水里抛绳子。你攥紧了油布包。隔着这层布，卢多的笔迹摸上去一颗一颗的。') :
        tell('GH-01','船工从翻桥底下捞回一只漂在水上的绒箱。箱盖压着一丛麦秸，半根都没少。'),
      say('nella','过磅人','别踩线。坏了规矩，明天我和这帮人一起上街讨饭。'),
      tell('scale','女人用靴底沿地上那道白线蹭过去，一直蹭到把你脚下那一截擦干净。'),
      say('nella','过磅人','现在好了。刚才什么样，明早交班还得什么样。想问我话，先把七号秤给我看。'),
    ], 'scale')
    case 'nellaBack': return flood('过磅棚 · 夜班', [
      tell('brassPan','你把十二斤的砝码搬上秤盘。女人从对面取下一粒麦子搁上去。秤尖抖了一下。'),
      say('nella','过磅人','这破秤。连一粒也不肯替人瞒。'),
      say('nella','内拉','我叫内拉。这一班人的工钱按斤算。有人肯出满箱的价，让我们把用完的玻璃筒送回去。'),
      say('velvet','你','送到哪儿？'),
      say('nella','内拉','我只看见船家打西边上来，卸下空筒，揣一把蓝纸走了。头一回我还当那是钞票。'),
      dead ? say('nella','内拉','单子你拿着。等水警来问，我会说我看清了绳子是怎么断的。') :
        say('nella','内拉','费恩先生有一家老小。我也有。你准备拿这张牌子做什么？'),
    ], [
      ...(has('scale/freight') ? [route('blueHand','拿出吸墨纸，追问换鞋的人')] : []),
      ['underOath','请她在秤重记录上具名'],['quietDock','只带走复秤铜牌，不留她的名字'],
    ])
    case 'blueHand': return flood('过磅棚 · 两双干鞋', [
      tell('ink','你写下「退筒」，把纸倒过来给她看。内拉抬脚踢开靠墙的木箱。'),
      tell('scale','里面整齐摆着两双靴子，一双干净，一双鞋帮全是蓝点。尺寸一般大。'),
      say('nella','内拉','换鞋的是我的女儿。十二岁。她认识的字没几个，偏偏第一个学会的就是替我写麦种。'),
      say('nella','内拉','她照着一块小板描的。我把板给你。你将来要追究，照着上面的地址去，别去她学校。'),
      tell('type','木板背面刻着两行字。低潮街，拾名印铺。'),
    ], afterDock, 'stencil')
    case 'underOath': return flood('过磅棚 · 证词', [
      say('nella','内拉','按我说的写。七号，空。其余的我没亲自过秤，一只都别往我名下添。'),
      tell('brassPan','她借了你的笔，另起一行，记下今晚一共来了几个搬运工，各该结多少钱。'),
      say('nella','内拉','两桩事都得叫人知道。你要是只念前半张，我就当众说你撒谎。'),
    ],afterDock,'sworn')
    case 'quietDock': return flood('过磅棚 · 门槛', [
      tell('nella','你把她的名字从秤簿上遮住，只拓下数字。内拉从你脚边捡起粉笔。'),
      say('nella','内拉','我欠你个人情。白天来，走小门。'),
      tell('GH-01','门合上以前，白线已经被她补齐了。'),
    ],afterDock)
    case 'lane': return { ...sceneFor(id,path), next:'wardIntro' }
    case 'wardIntro': return flood('低潮街 · 交班', [
      has('promise') ? tell('memory','你拆开手帕。费恩夫人把面包在掌心转了一圈，忽然问你，脆的那圈都叫谁偷吃了。') :
        tell('wrist','老人伸手想摸你袖子底下有没有同样的绳子。你索性把两边袖口都卷了上去。'),
      say('marta','护士','探病到点了。借过，我还得把她那根线收回来。'),
      say('mother','费恩夫人','你们昨天管我要了七样东西。今天轮我跟你们要一样。'),
      tell('ward','她把脚伸到门缝里。护士望了望那只磨破的拖鞋，松开了门把手。'),
      say('mother','费恩夫人','我想借个人。我的眼睛看不清小字了。你替我读一读。'),
    ],'ward')
    case 'martaBack': return flood('低潮街 · 一小时', [
      tell('letter','你把进门、出门的两个戳给她看。费恩夫人用指头在膝盖上比出表针走过的距离。'),
      say('mother','费恩夫人','一小时。那几样东西怎么拿得完？单是我儿子学会走路，就花了一年零四个月。'),
      tell('marta','护士把头埋下去，咬断了线。她一直咬到嘴角沁出一点血。'),
      say('marta','玛妲','我叫玛妲。你们去投诉要用全名。把我写在最上头。昨天尾班只有我一个人。'),
      say('wrist','你','听筒里有什么？'),
      say('marta','玛妲','最先是你自己的话。它挑出一个名字，反复问。你越想说清那是谁，轮子就转得越快。'),
    ], [
      ...(has('ward/vial') ? [route('sleeping','把未拆的药给她看，问第九个病人')] : []),
      ['seam','请她拆掉费恩夫人的红绳'],['refuse','把剪刀交给费恩夫人'],
    ])
    case 'sleeping': return flood('诊所 · 第九个人', [
      say('marta','玛妲','他叫皮普。靠替船家写信过活。那天睡得很熟，醒来还能把孩子们的名字倒过来背。'),
      say('marta','玛妲','商会来人取走了药方。后来他再来，总是第一个进，最后一个走。直到没人来接他。'),
      tell('spool','她抽出针插底下的一张纸条。九个深浅不一的手印，只有第九个下面没有日期。'),
      say('marta','玛妲','他姐姐天天往墙上贴寻人启事。你替我问问，她还收这个吗？'),
    ], 'porch','ninth')
    case 'seam': return flood('诊所 · 剪刀', [
      tell('spool','玛妲把剪刀插进第一道结下。刀口还没合拢，墙里就响起一声孩子的哭。'),
      say('mother','费恩夫人','别动。先这么留着。说不定我哪天又想听了。'),
      tell('marta','玛妲把剪刀别回了腰里。她把门梁上那串小铃摘下来，诊室终于安静了。'),
    ], 'porch')
    case 'refuse': return flood('诊所 · 剪刀', [
      tell('mother','费恩夫人把剪刀拿过去。她只剪掉绳头多余的一小截，系在护士的小指上。'),
      say('mother','费恩夫人','我总是分不清你们谁是谁。往后看见这个，就认出你来了。'),
      tell('spool','玛妲试了两回，才把手套戴回去。'),
    ],'porch')
    case 'porch': return flood('低潮街 · 旧门廊', [
      tell('GH-04','雨小了些。檐下有个女孩，举着一只足有她半条胳膊长的录音筒，等老人唱下一句。'),
      say('child','小姑娘','我奶奶说，一支曲子总得有两个人会。到了其中一个忘掉的日子，另一个还可以教她。'),
    ],[['child','学会这首歌，替她留一份'],['hurry','把录音筒留给她，先去找人']])
    case 'kept': return {...sceneFor(id,path),next:afterClinic}
    case 'hurry': return flood('低潮街 · 水巷', [
      tell('cylinder','你替女孩扣紧了盖子。她隔了一扇门去敲邻家的窗，又把刚才的话重说了一遍。'),
      tell('GH-04','你走到桥上，听见两种不同的嗓音。只可惜风是往回吹的，你一个音也没听全。'),
    ],afterClinic)
    case 'wall': return day('低潮街 · 名单墙', [
      tell('GH-04','天亮时，挂在墙上的寻人纸被海风吹成了一群白鸟。一个半身人忙着挨张把它们钉回去。'),
      ...sceneFor(id,path).pages.slice(0,2),
      ...(has('sleeping') ? [
        tell('letter','你把第九个手印递过去。阿佳莎一把捂住纸条，隔着纸，慢慢按了一下那个小指头。'),
        say('agatha','阿佳莎','他写完信一贯这么按。我一会儿才有工夫哭。你们两个，跟我进来。'),
      ] : []),
      has('blueHand') ? say('type','你','认得这块木板吗？我在过磅棚见过它印出来的字。') :
        say('tim','提姆','这么一面墙，每隔三天就得重贴。她连鞋都舍不得买。你说，纸钱从哪儿来？'),
      tell('paper','提姆替你揭起一角。贴反的半截旧票上，墨迹只剩了「十八」两个字。'),
    ],'pressIntro','bill')
    case 'pressIntro': return day('拾名印铺 · 打烊前', [
      tell('press','印铺的伙计正往外搬东西。阿佳莎一手扶住滚筒，另一只手在你面前摊开。'),
      say('agatha','阿佳莎','我们管自己叫拾名人。捡到一个，贴一个。有人能认出来，就在底下按个印。'),
      say('tim','提姆','这阵子来认人的，过两天自己也上了墙。我想借你的账看一眼。'),
      say('agatha','阿佳莎','你从前连饭钱都算不清。这回又想赖哪一笔？给你们到工人吃完早饭。'),
    ],'press')
  }
}
