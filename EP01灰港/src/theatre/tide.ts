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
      tell('outlook','第六天黄昏，你第一次在灰港看见太阳。系泊的船一条接一条搁在泥里。酒馆门口那座浮桥一直低到能看见底下的蚌。'),
      has('mount/cloak') ? tell('door','你把博林行囊里的木楔塞回第七块地板。板缝严丝合缝。一颗用旧的铜扣从另一端弹了出来。') :
        tell('door','酒馆的地板缝里有光漏出来。罗莎用一张没写完的信堵住它，转身示意你进去。'),
      has('miner') ? say('rosa','罗莎','他要我亲笔写？行。我只写一句。下回来灰港，自己带锤子。') :
        say('rosa','罗莎','第七块地板原先让人拆过。我年轻的时候，替山里一个师傅在底下看了三个月的门。'),
      has('nextInLine') ? say('paper','你','玛妲说我以前来挂过号。那天，从这里下去的是几个？') :
        say('hands','你','九十天前，两个人从这儿下去的。是不是？'),
      say('rosa','罗莎','我给出去两盏灯，回来的时候，有个人两只手上各拎了一盏。要不是我拦着，你能守在那儿等到今天。'),
      has('ticket') ? tell('letter','罗莎从橱里捧出一只存钱罐。上面写着「半个月的工钱」。硬币碰着瓶壁，和你口袋里那两张船票一样烫。') :
        tell('knock','你在桌底敲了一长两短。地板下回了同样三下，多了一声轻轻的笑。谁也没往下看。'),
      say('rosa','罗莎','下面的东西知道你最想听什么。上去的人要是想一直听下去，办法只有一个。再给它点东西。'),
    ], 'homeward')
    case 'homeward': return evening('七灯酒馆 · 火炉旁', [
      ...sceneFor(id,path).pages.slice(-2),
      ...(has('duplicate') ? [dead ? tell('paper','你把卢多下一次的挂号单压在杯子下。那把空椅子上，已经有两张写着他的名字的纸。') :
        say('P-LUDO','卢多','下一张椅子……给我的？这是会长的字。这个「自愿」，和他给母亲填的一样。')] : []),
      ...(has('sew') && !dead ? [tell('spool','你把绣着鱼扣的手帕给了卢多。他拿它去擦徽章，擦了一下，手指便再也动不了了。')] : []),
      ...(has('scale/freight') && !dead ? [say('ink','你','船货那一笔，你签字的时候他们还没改。现在我想知道，诊所那一笔是怎么回事。')] : []),
      dead ? say('rosa','罗莎','把灯拿稳。今天你得自己数台阶了。') :
        say('P-LUDO','卢多','给我看看吧。要是一直让我猜，我能替他想出一百条好理由。'),
    ], dead ? 'stairs' : [['trust','摊开账本，请卢多一起下井'],['silence','合起账本，把他留在地上']])
    case 'trust': return evening('七灯酒馆 · 证人',[
      sceneFor(id,path).pages[0],
      has('signature') ? say('P-LUDO','卢多','你刚才问我作什么保。我骗了你。我记得这张。她咳得喘不上气，只要能让她睡个好觉，要我签什么都行。') :
        say('P-LUDO','卢多','签之前，我一直想，好不容易有件事能替她做主了。我这条命都是她作主留下的。'),
      tell('wrist','他把手帕收起来。手腕上那道窄印子是常年扣账绳留下的，和母亲腕上的红绳一样宽。'),
      sceneFor(id,path).pages[1],
    ],'stairs')
    case 'silence': return evening('七灯酒馆 · 留守',[
      sceneFor(id,path).pages[0],
      tell('P-LUDO','他抬起右手，像想拦住你。最后那只手只是把你的衣领翻了过来。'),
      say('P-LUDO','卢多','要是听见我喊你，别理会。我今晚不离开这张桌子。'),
    ],'stairs')
    case 'gate': return {...sceneFor(id,path),next:'clearance'}
    case 'clearance': return tide('潮井 · 检修梯',[
      tell('gear','最后一截铜管咬合，门背后的水猛地落下去。积水退干的地方，有许多双只到你膝盖高的黑脚印。'),
      friend ? say('P-LUDO','卢多','测绘队画过这条路。那时他们说是旧下水道，还找商会借了十来双小靴子，叫我别报账。') :
        tell('bell','一根管子里有小孩在报数。报到十，又从一开始。你提着灯，把脚放进第一枚脚印。'),
      tell('races','有三道水声。一道穿过胸口，一道藏在脚底，最后一道响得像是你在咽口水。'),
      say('valves','检修牌','下行以潮为准。上送以刻纹为准。夜班不得独自试闸。'),
      has('works') ? tell('workshop','你认出钟楼那张图的下半截。有人往每只手轮上都涂了新漆，图上标的颜色全都对不上了。') :
        tell('foam','铁闸升起一指宽。水里浮着半只叠坏的纸船，船头竟然正往高处转。'),
    ], 'races')
    case 'behindGate': return tide('分水廊 · 试送', [
      tell('valves','你转动单横纹上的手轮。半只湿纸船顺着铜管升上去，过了好一会儿，里面掉下一颗小小的纽扣。'),
      say('GH-04','管子那头','坏了，怎么又把零钱掉进去了？'),
      tell('hands','你忍不住笑了一下。管子那头也笑了一下。两边的人同时慌张地捂住了嘴。'),
      has('petition') ? tell('rope','上方垂下来工人们系好的绳子。绳尾扎着七个不同的结。') :
        tell('shadow','你用炭笔在单横纹边写上「家」。刚划完最后一笔，底下就有人把这个字念了出来。'),
      friend ? say('P-LUDO','卢多','等等。再让她说一遍。') : tell('bell','口袋里的晶体热了起来。'),
    ],has('races/waxDust') ? [['bakersMark','把沾着面粉的蜡屑拼回原筒'],['well','让过去安静一会，继续下行']] : 'well')
    case 'bakersMark': return tide('分水廊 · 最后一炉',[
      tell('cylinder','你把最宽的一片薄蜡拼回裂口。三角形的齿痕一一挨上，蜡筒试着转了半圈。'),
      say('bakery','男人的声音','八下，翻面。再揉八下。小心别让她看见我添了糖。来，小柯德里克，替我守着炉门。'),
      tell('wheat','一个小男孩答应了。他练习着数到八。数到五的时候，另一个声音抢过来，跟他一起往下数。'),
      say('shadow','孩子们','六，七，八。'),
      tell('ink','原筒背面压着一行小字。首批试用，父子各一段。签收的花押比你在商会单子上见过的小了一半。'),
    ],'well','firstOven')
    case 'well': return tide('潮井 · 诊疗椅', [
      sceneFor(id,path).pages[0],
      tell('drum','每张椅背都有人的体温。你在最矮的一张旁边跪下。听筒里传来翻书声，一页，两页，手指蘸了一点唾沫。'),
      say('GH-E2','井中的声音','西边的雨还得下三天。八月里，油会比酒便宜。'),
      tell('spool','一页纸被人撕下来，揉成一团。紧接着，几十道声音争先恐后地骂了一声。连骂人的口音都各不相同。'),
      say('GH-E2','井中的声音','这笔错了。再借一段。给我一个人，记得上年此时的麦子长到了哪儿。'),
      ...sceneFor(id,path).pages.slice(1),
    ],'dial')
    case 'caught': return tide('潮井 · 水面',[
      tell('bell','晶体里封住最后那句话。井水从下往上打在你的脸上。水里有一个人，正用两只手提着灯。'),
      ...sceneFor(id,path).pages.slice(0,2),
      has('table') ? tell('knock','你敲了一长两短。水下那只手和你同时敲，连快慢都分毫不差。') :
        tell('letter','你把两张船票朝水面晃了晃。水里的两盏灯一齐暗了下去。'),
      say('hands','你','我来找一个人。告诉我，那天上来的为什么只有我？'),
      say('shadow','井中的声音','这是个昨天的问题。我们只管明天。'),
      tell('GH-E2','水面又亮起来。铜管里忽然传出一段熟悉的老歌。从头到尾，一口气唱完，连一拍也没歇。'),
    ],friend && has('kept') ? 'gift' : 'falseVoice','echo')
    case 'falseVoice': return tide('潮井 · 过门', [
      friend ? say('P-LUDO','卢多','不对。少了个地方。可我只记得后半句。你那儿……有没有前半句？') :
        has('kept') ? tell('cylinder','录音筒里的曲子留着一拍空白。你缺了一个知道该怎么接下去的人。') :
          tell('shadow','潮水渐渐盖过最后一个音。你走了很长一段路，才意识到他们在等人接唱。'),
      tell('letter','你重新检查封好的晶体。那一句粮价还在。等他们再开口，你已经把铜钟倒扣在了石头上。'),
    ],'hearing')
    case 'gift': return {...sceneFor(id,path),next:'hearing'}
    case 'hearing': return tide('分水廊 · 离井以前', [
      tell('GH-E1','你从口袋里拿出一叠纸。纸被海水泡软，抖一抖就有几张粘在一起。'),
      friend ? say('P-LUDO','卢多','我会作证。可是我签的字，我母亲说的话，单拿出去一样，他们总有办法叫人不信。') :
        say('bell','你','一段谁都能学的声音，一本没人肯认的账。还差一张纸。'),
      tell('ink','你在检修台上理出一片干燥的地方。就从她走进诊所的那一刻开始。'),
    ],'chainTest')
    case 'lastWord': return tide('灰港 · 最后一班潮',[
      tell('GH-06','水退到第七道刻线。两根进水管渐渐没了声息。你把排好的三件证物用油布包紧。'),
      has('hall') ? tell('GH-02','地窖门缝里塞进来一张议会传票。听证提前到天亮前。给你的时间只有报时钟响完六下那么长。') :
        has('auction') ? tell('banquet','石阶尽头摆着一只银盘。你的假请柬被人换过日期。今晚，第十二席。') :
          tell('valves','总阀露出来了。旁边拴着一枚铃铛。守钟人答应过，只要你摇它一下，他就把楼上的闸落下。'),
      friend ? say('P-LUDO','卢多','我跟你去。这回，到需要签字的地方，咱们一行一行地看。') :
        tell('hands','你把那一点暖意护在手心里。你还记得，另一个人曾经和你一起走到这里。'),
    ],has('hall')?'witness':has('auction')?'dinner':'valve')
  }
}
