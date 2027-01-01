import { sceneFor, type Scene } from './story.ts'
import { chapter, say, tell } from './script.ts'

const evening = chapter(2)
const tide = chapter(3)

export function tideScenes(id: string, path: string[]): Scene | undefined {
  const has = (key: string) => path.includes(key)
  const dead = has('cut')
  const friend = has('trust')
  switch (id) {
    case 'fifth': return evening('七灯酒馆 · 第六夜', [
      tell('outlook','第六天傍晚，太阳总算露了脸。潮水退得很低，系在岸边的船一艘接一艘坐进泥里。酒馆门口那截浮桥底下，密密麻麻全是蚌。'),
      has('mount/cloak') ? tell('door','你把博林给的木楔塞进第七块地板的缝里。刚把这头按平，另一头就弹出来一颗磨旧了的铜扣。') :
        tell('door','酒馆第七块地板下漏出一线光。罗莎把写到一半的信折了几折，塞住缝，这才招手叫你进来。'),
      has('miner') ? say('rosa','罗莎','博林还等着我亲笔回信？行，替我带一句。下回来灰港，修地板的锤子自己带。') :
        say('rosa','罗莎','那块板子早让人撬开过了。我年轻那会儿，替山里来的一个师傅看过三个月的门。就底下那扇。'),
      has('nextInLine') ? say('paper','你','玛妲认出我了。她说九十天前，给我们俩挂号的是她。罗莎，那天从这儿下去了几个人？') :
        say('hands','你','罗莎，九十天前，我也从这扇门下去过吧？那天是不是有个人跟我一起？'),
      say('rosa','罗莎','我给了你们一人一盏灯。后来，你一手提着一盏，自己上来了。我费了好大的劲，才把你从门口劝走。'),
      has('ticket') ? tell('letter','罗莎从橱里捧出一只存钱罐，罐上写着「半个月的工钱」。她摇了摇，硬币哗啦一响。你口袋里的两张船票又热了。') :
        tell('knock','你往桌底敲了一长两短。地板下也敲了三下，末了还有一声轻轻的笑。你和罗莎谁都没往下看。'),
      say('rosa','罗莎','一会儿下去了，听见什么都别贪。底下那东西知道你最想听谁开口。等你想再听一遍，它可就要找你收账了。'),
    ], 'homeward')
    case 'homeward': return evening('七灯酒馆 · 火炉旁', [
      ...sceneFor(id,path).pages.slice(-2),
      ...(has('duplicate') ? [dead ? tell('paper','你把卢多的回诊单压在杯子底下。空椅子前，一张纸是他替母亲签的字，另一张是别人替他填的。') :
        say('P-LUDO','卢多','下一个是我？这笔迹我认识，是会长的。『自愿』这两个字……我母亲那张单子上，也是他填的。')] : []),
      ...(has('sew') && !dead ? [tell('spool','你把缝着小鱼铜扣的手帕递过去。卢多习惯性地拿它往胸前一擦。指尖碰到那条小鱼，他就停住了。')] : []),
      ...(has('scale/freight') && !dead ? [say('ink','你','货单上，蓝墨盖在你签的字上头。诊所这张呢？你落笔的时候，上面都写了什么？')] : []),
      dead ? say('rosa','罗莎','灯拿稳了。今晚只有你一个人，脚下的台阶得自己数。') :
        say('P-LUDO','卢多','账本能让我看看吗？再这么猜下去，我能替会长想出一百个开脱的理由。'),
    ], dead ? 'stairs' : [['trust','摊开账本，请卢多一起下井'],['silence','合上账本，让他留在酒馆']])
    case 'trust': return evening('七灯酒馆 · 证人',[
      sceneFor(id,path).pages[0],
      has('signature') ? say('P-LUDO','卢多','头天晚上，你问我签了什么。我撒谎了。这一张我记得。她咳得整夜睡不着，那时候只要能让她睡一觉，叫我签什么都行。') :
        say('P-LUDO','卢多','她生我那会儿，是她拿主意把我这条命留下来的。轮到她病了，我还想，总算有件事能替她做主了。'),
      tell('wrist','卢多收起手帕，露出手腕上那圈白印。常年扣着账绳，才勒出了这么一道印子。正好有他母亲那根红绳那么宽。'),
      sceneFor(id,path).pages[1],
    ],'stairs')
    case 'silence': return evening('七灯酒馆 · 留守',[
      sceneFor(id,path).pages[0],
      tell('P-LUDO','他抬手，像是要拦你。手伸到半道，又转去替你把折进去的衣领理好。'),
      say('P-LUDO','卢多','还有，要是听见我在底下叫你，别应。我今晚就坐这儿，哪儿也不去。'),
    ],'stairs')
    case 'gate': return {...sceneFor(id,path),next:'clearance'}
    case 'clearance': return tide('潮井 · 检修梯',[
      tell('gear','最后一截管子扣上，门后的水一下子退了。检修梯前露出一串串黑脚印，个头很小，像是一群孩子刚打这儿走过。'),
      friend ? say('P-LUDO','卢多','测绘队画过这段路。他们说是旧下水道，跟商会借了十来双小靴子。那一笔还特意叮嘱我，别记进账里。') :
        tell('bell','管子里有个孩子在数数，数到十又从一开始。你把灯压低，沿着那串脚印往里走。'),
      tell('races','水声有远有近。你扶着墙仔细听，分辨出三路水声，从三根不同的管子里传来。'),
      say('valves','检修牌','进井看潮位，往上送看管纹。夜班须两人试闸。'),
      has('works') ? tell('workshop','眼前这排管子跟钟楼图纸的下半截一模一样。可手轮重新漆过，颜色跟图上全对不上。') :
        tell('foam','铁闸底下开了条缝，水里漂着半只纸船。你看了一会儿才发现，船头正逆着水流往上转。'),
    ], 'races')
    case 'behindGate': return tide('分水廊 · 试送', [
      tell('valves','你转动刻着一道横纹的手轮。纸船顺着铜管升了上去。等了一会儿，一颗小纽扣从管子里掉了下来。'),
      say('GH-04','管子那头','坏了，什么掉下去了？别又是我的零钱！'),
      tell('hands','你忍不住笑出了声。管子那头也跟着笑了。两边各笑了半声，又一起收住了。'),
      has('petition') ? tell('rope','一根麻绳从头顶垂下来。是钟楼那帮工人放的，绳尾扎着七个不同的结。') :
        tell('shadow','你拿炭笔在横纹旁边写了个「家」。最后一笔刚落下，底下就有人把这个字念了出来。'),
      friend ? say('P-LUDO','卢多','等等，刚才说掉了东西的那个人……能不能请她再说一遍？') : tell('bell','口袋里的晶体渐渐热了起来。'),
    ],has('races/waxDust') ? [['bakersMark','把沾着面粉的蜡屑拼回原筒'],['well','先收好蜡屑，继续往井下走']] : 'well')
    case 'bakersMark': return tide('分水廊 · 最后一炉',[
      tell('cylinder','你捡出最宽的那片薄蜡，沿着裂口拼回去。断面上的三角齿痕一一对上，蜡筒咯噔转了半圈。'),
      say('bakery','男人的声音','八下，翻面。再揉八下。小心别让她看见我添了糖。来，小柯德里克，替我看着炉门。'),
      tell('wheat','一个小男孩应了一声，跟着数起来。数到五，旁边又有个孩子抢着跟他一起数。'),
      say('shadow','孩子们','六，七，八。'),
      tell('ink','你把蜡筒翻过来，背面刻着「首批试用，父子各一段」。旁边那个花押，只有商会单子上那枚的一半大。'),
    ],'well','firstOven')
    case 'well': return tide('潮井 · 诊疗椅', [
      sceneFor(id,path).pages[0],
      tell('drum','这些椅子空着，椅背摸起来却还是热的。你在最矮的那把旁边蹲下，听筒里有人在翻书，翻了两页，停下舔了舔手指。'),
      say('GH-E2','井中的声音','西边这场雨还得下三天。到了八月，油就比酒便宜了。'),
      tell('spool','有人撕下一页纸，把纸揉成一团。几十个人一齐骂出了声，口音南腔北调，骂的倒是同一句。'),
      say('GH-E2','井中的声音','这笔算错了。再借我一段。去找个记得去年这时候麦子长到哪儿的人来。'),
      ...sceneFor(id,path).pages.slice(1),
    ],'dial')
    case 'caught': return tide('潮井 · 水面',[
      tell('bell','趁最后那句话还没散，你把它封进了晶体。井水溅了你一脸。水面下，有个人两手各提着一盏灯。'),
      ...sceneFor(id,path).pages.slice(0,2),
      has('table') ? tell('knock','你在井沿敲了一长两短。水底那人也在敲，一下不早，一下不晚。') :
        tell('letter','你举起船票，朝水面晃了晃。水底两盏灯一起暗了下去。'),
      say('hands','你','我想找那天跟我一起下来的人。你告诉我，为什么最后只有我一个人上去？'),
      say('shadow','井中的声音','你问的是昨天的事。我们只管明天。'),
      tell('GH-E2',has('kept') ? '水面重新亮起来。铜管里有人在唱歌，是你在诊所门口听过的那支曲子。她一口气唱到了底，中间一拍都没停。' :
        '水面重新亮起来。铜管里有人在唱歌。开头那几句，费恩夫人在诊所门口哼过。这回她一口气唱到了底。'),
    ],friend && has('kept') ? 'gift' : 'falseVoice','echo')
    case 'falseVoice': return tide('潮井 · 过门', [
      friend ? say('P-LUDO','卢多','不对，我妈唱到这儿要停一下的。我只会接后半句。前头那几句……你会不会？') :
        has('kept') ? tell('cylinder','你摸了摸小姑娘给的录音筒。里面那支歌，唱到这儿明明空了一拍。能接上这一拍的人没在你身边。') :
          tell('shadow','你想起抱着录音筒的小姑娘。费恩夫人唱到一半停下来，她就站在旁边等。那支歌后来怎么唱的，你没留下来听。'),
      tell('letter','你又听了一遍晶体里的声音。报粮价的那一句还在。趁井里的人没再开口，你把晶体收好。'),
    ],'hearing')
    case 'gift': return {...sceneFor(id,path),next:'hearing'}
    case 'hearing': return tide('分水廊 · 离井以前', [
      tell('GH-E1','你把随身带的凭据掏出来。海水泡软了纸，好几张粘在一起，得一张张慢慢揭。'),
      friend ? say('P-LUDO','卢多','我肯作证。可光凭我的签名，他们能说我签的是别的。只听我母亲的声音，他们又能说那是井学的。') :
        say('bell','你','声音，井会学。账本，商会可以不认。还得找一张能证明她去过诊所的纸。'),
      tell('ink','你在检修台上擦出一块干地方，把纸按平。先从费恩夫人走进诊所那一刻查起。'),
    ],'chainTest')
    case 'lastWord': return tide('灰港 · 最后一班潮',[
      tell('GH-06','水退到井壁的第七道刻线，两根进水管渐渐没了声响。你用油布包好刚才排过的三件证物。'),
      has('hall') ? tell('GH-02','有人从地窖门缝里塞进来一张传票。议会把听证提前到了天亮前。报时钟敲完六下，你就得把话讲完。') :
        has('auction') ? tell('banquet','石阶尽头放着一只银盘。盘子里是你的那张假请柬，空着的日期已经有人填好了。就在今晚，第十二席。') :
          tell('valves','总阀露出了水面，边上系着一枚铃铛。守钟人跟你约好了，摇一下铃，他就把楼上的闸放下。'),
      friend ? say('P-LUDO','卢多','我跟你去。再碰上什么要签字的，咱俩一起看。一行一行地看。') :
        tell('hands','手心里还有一点暖。九十天前，有个人跟你一起走到了这里。这件事，你还记得。'),
    ],has('hall')?'witness':has('auction')?'dinner':'valve')
  }
}
