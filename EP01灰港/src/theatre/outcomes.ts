import { sceneFor, type Scene } from './story.ts'
import { chapter, route, say, tell } from './script.ts'

const hearing = chapter(3)
export function outcomes(id: string,path: string[]): Scene | undefined {
  const has = (key: string) => path.includes(key)
  const publicOrMail = [
    route('broadcast','向全城念出账本，连同姓名'),
    has('printer') ? route('letters','按存根分信，让家属自己拆封') : route('claim','押上自己的名字，设柜让家属认领'),
  ]
  const atTable = [route('contract','接受第十二席，替铜塔保守秘密'),route('expose','拒绝交易，带走晶体揭发他')]
  switch (id) {
    case 'witness': return hearing('议会 · 开门以前',[
      tell('GH-02','九张椅子，九副餐盘，九个刚刚被人从床上拖起来的议员。正中那一位一边挽着袖口，一边问你要人证。'),
      has('blind') ? tell('court','你伸手拉了一回升降笼。议员们眼看着一袋给会长的信落了下来，最上面一封的药钱还没来得及划走。') :
        say('fabian','法比安','我作证。丁十七，柯德里克。请给我点儿水，我还要把余下那三年的数念完。'),
      ...(has('waive') ? [tell('boat','窗下卖鱼的女人举起一只手。法比安看见她，终于敢把另一只发抖的手从背后拿出来。')] : []),
      has('underOath') ? say('nella','内拉','我作第二个证。先说好，还得替我们把工钱念完。') :
        has('trust') ? say('P-LUDO','卢多','第二个证人是我。把我那张纸拿来。我知道该按在哪儿。') :
          tell('wrist','后排有人把手举了起来。几道袖子往下滑，底下露出五条一样细的红绳。'),
      say('GH-02','议长','你说有人被取走一部分往事。可这件事，连他自己都不记得。你要怎么证明他原来有过？'),
    ], [
      ...(has('identify') ? [route('hidden','用空号卡遮住姓名，让他听一段')] : []),
      ['count','请他自己算一小时里结了几次账'],['speak','让费恩夫人回答'],
    ])
    case 'hidden': return hearing('议会 · 一张空号卡',[
      tell('paper','你盖住姓名。书记员接过晶体，将它紧贴耳朵。听到第三遍，他伸手把遮名字的卡片又往下挪了一点。'),
      say('GH-02','书记员','这个人我认得。小时候我们在她那儿吃早饭，吃不饱就再给一勺。'),
      tell('wrist','他把卡片递回来，手指一直压在那行名字上。'),
      say('GH-02','书记员','是我多嘴了。请替我也遮一下。'),
    ],'square')
    case 'count': return hearing('议会 · 七次',[
      tell('GH-E1','你让书记员照着账，把七个时刻分别记在黑板上。第一行下面写「学走路」。第二行，没有人知道该写什么。'),
      say('wrist','你','余下六件事，她讲不出来。有人却在她走出门以前，收过六次钱。'),
      tell('court','议长拿起湿布，把第一行也擦掉了。窗外的人喊，怎么又给擦没了？'),
      say('GH-02','议长','我只是想看看，两样都没有的时候，我还能不能记住。'),
    ],'square')
    case 'speak': return hearing('议会 · 她的回答',[
      tell('mother','费恩夫人把借来的毯子叠好，站起来。她没有看你，也没有往家属坐着的那头看。'),
      say('mother','费恩夫人','您昨天早饭吃的什么？'),
      say('GH-02','议长','我……一时记不得了。'),
      say('mother','费恩夫人','那您怎么知道自己昨天没挨饿？'),
      tell('wrist','她坐回去，把刚才叠好的毯子披在了旁边那个人身上。'),
    ],'square')
    case 'square': return hearing('议会 · 钟前的六息', [
      tell('belfry','书记员打开报时钟下的播报室。你可以把晶体搁在传声口，照着账页把名字一个个念给全城听。'),
      say('agatha','阿佳莎','那样最快。九把椅子里头再不情愿，也得有几把肯挪一挪。可我弟弟的事，我还没问过他。'),
      has('printer') ? tell('paper','你手里还有那份地址。按户装信，得多跑一百零七扇门。钟响前赶不上听证了。') :
        tell('paper','住址早已化成了纸浆。唯一还能让人单独领信的办法，是把自己的名字押在议会，等人来认。'),
    ],publicOrMail)
    case 'claim': return hearing('议会 · 领信柜',[
      tell('ink','登记员替你算了一遍。你按下指印，等于用往后三个月的工钱租下他们最窄的一格柜台。'),
      say('tim','提姆','我唱开头。要听后面的，自己来排队。'),
      tell('dispatch','歌唱到第三遍，门口停了第一辆车。下来的人先问你，认错了要罚钱吗？'),
      say('hands','你','认多少次都行。认对了也可以不拿。'),
    ], 'register')
    case 'letters': return hearing('低潮街 · 挨家敲门',[
      tell('dispatch','第一扇门关在你鼻子前面。第二扇也一样。走到第三家，提姆忽然抢过你胳膊底下的信。'),
      say('tim','提姆','别喊铜脉商会的全名。你一喊，谁不以为是来收钱的？'),
      tell('GH-04','他敲敲窗玻璃，隔着一层雾气，倒过来写一个「还」字。'),
      tell('hands','玻璃那边有人伸手，擦掉了那个字。窗子开了。'),
    ],'register')
    case 'broadcast': return hearing('议会 · 登钟',[
      tell('belfry','播报室的架子很高，你踩上一摞过期的决议书，把晶体扣进传声口。'),
      has('identify') ? tell('paper','空号卡还在手里。第一声钟响，你亲手把它从账上拿开。') :
        tell('GH-E1','被水泡开的纸页摊了一桌。你从最下头那行开始念。'),
      say('wrist','你','费恩夫人，四十六号。晚七时入诊，八时离开。收取，七段。'),
      tell('crowd','广场上一女人抬起了头。她张开嘴，你听不见。报时的声音太响了。'),
    ], 'publish')
    case 'dinner': return hearing('铜塔 · 第十二席',[
      sceneFor(id,path).pages[0],
      has('trust') ? tell('P-LUDO','卢多没被请上桌。他自觉站到会长身后，像从前一样伸出手去接外套。接到一半，又把手放了下来。') :
        tell('banquet','餐巾折成一条船。你把它拆开，里面包着一粒生麦。'),
      ...sceneFor(id,path).pages.slice(1,3),
      say('cedric','柯德里克','我在港里挨过饿。你去打听一下，挨过饿的人，肯拿昨天哪一顿饱饭来换明天的？'),
    ], [
      ...(has('buyback') ? [route('chair','亮出银叶袖扣，先替买家开价')] : []),
      ...(has('blueCase') ? [route('water','拿出鱼头戳，请他先喝杯里的水')] : []),
      ['tenth','追问他，算错的那一成由谁来赔'],['loaf','问他还记不记得最后一顿饿'],
    ],'glass')
    case 'chair': return hearing('铜塔 · 回购人',[
      tell('banquet','银叶袖扣搁上桌，席间忽然安静。烛火下，十一只左袖口齐齐反了一下光。'),
      say('paper','你','我手里这段声音，银舌还没落槌。按你们的规矩，委托人得用底价收回去。'),
      say('cedric','柯德里克','你给它标个价。'),
      say('hands','你','七段。不多不少，还给原来的人。'),
      tell('cedric','那双手伸向银叶，又收回去。你终于知道，这一桌人里没有一个知道怎么把东西还回去。'),
    ],'offer')
    case 'water': return hearing('铜塔 · 敬酒',[
      tell('brassPan','你把鱼头戳推到他面前，举杯。柯德里克当着所有来宾的面，咽了一大口水。'),
      say('cedric','柯德里克','八下，翻面。再揉八下。小心别让她看见我添了糖。'),
      tell('banquet','他放下杯子，用餐巾按住嘴。许久，才把另一只手从桌子下面拿出来。'),
      has('bakersMark') ? say('hands','你','六，七，八。你父亲在等你替他看着炉门呢，小柯德里克。') :
        say('cedric','柯德里克','我父亲是个面包师。他连这个也教给你们了？'),
      ...(has('bakersMark') ? [tell('cedric','柯德里克打翻了杯子。满桌人急着替他擦水，没有人再提把杯子斟满。')] : []),
    ],'offer')
    case 'tenth': return hearing('铜塔 · 第十次',[
      tell('GH-E1','你用杯底压住账本的旁注。烛影照在杯子里，九成两个字变得比旁边的姓名还大。'),
      say('cedric','柯德里克','去年有一次，井说海上无风。我的两条船出去了，连一块帆布也没回来。'),
      say('hands','你','那些船上的人也分了你九次红利吗？'),
      tell('banquet','他把杯子挪开。桌布上的一圈水印很快就干了。'),
    ],'offer')
    case 'loaf': return hearing('铜塔 · 面包皮',[
      tell('wheat','你从碟子里掰下一小片面包，像卢多做的那样，仔细掐掉发硬的边。'),
      say('hands','你','你最后一次挨饿，身边有谁？'),
      tell('cedric','柯德里克想了许久。他把那些边拣到手心里，一粒一粒送进嘴。'),
      say('cedric','柯德里克','这就是井最让我佩服的地方。我只请它拿走我挨饿的那一天。现在，连陪我挨饿的是谁，我都想不起来了。'),
    ],'offer')
    case 'offer': return hearing('铜塔 · 合伙书',[
      sceneFor('dinner',path).pages[3],
      tell('GH-07','钟楼的窗子亮起了灯。提姆还在等。他说过，只要你举起那盏灯，他就替你把通往播报室的小门撬开。'),
      has('trust') ? say('P-LUDO','卢多','我不会替你签。也不会替你把这张纸撕掉。') :
        tell('paper','合伙书的第一条写得很短。今日在座的人往后都可以免费就诊。'),
    ],atTable)
    case 'contract': return hearing('铜塔 · 第一笔钱',[
      tell('ink','最后一笔落得很重，戳穿两层纸。你起身吹熄了窗边的灯。'),
      tell('banquet','侍者撤走你的空盘，端来另一只。银盖揭开，里面躺着一卷硬币和一枚小钥匙。'),
      say('cedric','柯德里克','楼下那间铺子空着。往后你要真想帮人，先替我把炉子点起来。'),
      has('trust') ? tell('P-LUDO','卢多把胸前的徽章解下来，放到了你的盘子里。') :
        tell('belfry','对面的灯还在等。等到第一只海鸟飞过屋顶，才灭了。'),
    ],'deal')
    case 'expose': return hearing('铜塔 · 一盏灯',[
      tell('belfry','你把窗边的灯举得很高。对面那一点烛光绕着窗框跳了两下。'),
      say('cedric','柯德里克','走正门吧。省得明天全城都说我连送客的规矩都忘了。'),
      tell('tim','提姆已经在门口。小门给他整个卸了下来。他气喘吁吁地问你，船到底什么时候来。'),
      say('hands','你','晚九天。等我念完这本账，我陪你去等。'),
    ],'broadcast')
    case 'valve': return hearing('潮井 · 总阀',[
      tell('valves','总阀上有两处凹槽。一处按手印，一处挖空了，像让人把什么东西放进去。'),
      has('north') ? tell('hands','你在雪山里量过这个尺寸。第七栏。要把一件东西还给一个人，先得问过他。') :
        tell('paper','你在酒馆的玻璃下见过这两处空白。一处已经写着借主的名字，另一处还等一个愿意领回东西的人。'),
      ...(has('gift') ? [
        say('P-LUDO','卢多','用我的回声就好。先问她，想不想听。'),
        say('valves','你','低潮街，单横纹。要是听得见，敲一下管子。想再听一段歌，敲两下。'),
        tell('knock','一下。有人挪过一张凳子，轻轻坐好。两下。'),
      ] : []),
      ...sceneFor(id,path).pages,
    ],[
      ...(has('gift') ? [route('send','用掉最后的家音，把歌送回去')] : []),
      ['unseat','拔掉阀芯，埋葬所有回声'],['take','把手按上去，独自留下预言'],
    ])
    case 'send': return hearing('分水廊 · 空拍',[
      tell('cylinder','卢多把两只录音筒端端正正摆在检修台上。你依次放上唱针，按住有刻纹的那端。'),
      say('P-LUDO','卢多','你唱上半句。我怕自己一开口，就把她那一拍给占了。'),
      tell('valves','水声再一次朝上走。铜管那头有人匆匆跑开，又从远处搬来一把更高的椅子。'),
      has('repair') ? tell('model','你把小木塞放进卢多掌心。那条小船最后一次沉下去的时候，他已经懂得怎么泅水了。') :
        tell('hands','卢多把手按在总阀上。直到最后一刻，他的指头还在微微发抖。'),
    ],'returning')
    case 'unseat': return hearing('分水廊 · 往上拉',[
      tell('gear','你扣住阀芯，使尽力气。铜管弯下半寸，水里露出一张张仰起的脸。'),
      has('petition') ? tell('rope','你猛拽绳子三次。七个人一齐往上拉。八个人抬下来的东西，七个人加上你，绰绰有余。') :
        tell('valves','你把拆下的手轮卡在底座下，踩着另一头跳下去。第一枚铆钉蹦了出来。'),
      say('shadow','井中的声音','还有最后一件东西。你那天牵着的人，叫……'),
      tell('hands','你闭上眼睛，让手里的阀芯落下去。'),
    ],'break')
    case 'take': return hearing('潮井 · 领受者',[
      tell('hands','你的拇指放进凹槽。水面上，另一个人也伸出同一只手，慢慢地按了下来。'),
      say('shadow','井中的声音','你要问那个人的名字吗？'),
      say('hands','你','你只管明天。我想知道，明天谁会死。'),
      tell('boat','雨水从上面漏进来。一条渡船在井水里侧翻。四十个名字急急忙忙地挤在一起，争着第一个叫你。'),
    ],'oracle')
  }
  if (!['publish','register','deal','break','oracle','returning'].includes(id)) return
  const scene = sceneFor(id,path)
  const [first,second,...rest] = scene.pages
  switch (id) {
    case 'publish': return {...scene,pages:[first,second,
      has('underOath') ? tell('nella','第七码头的搬运工一直等到你念完最后一笔工钱，才把堵在街口的车挪开。') :
        tell('dispatch','提姆在门口接了两大捧信。有人要你改正他的名字，有人塞了钱，求你今晚再也不要开口。'),
      ...rest,tell('outlook','入夜，一艘卸完货的小船离开了。承诺给全城的解释，至今还没有人来领。'),
    ]}
    case 'register': return {...scene,pages:[first,
      has('printer') ? second : tell('paper','你把领信人的收据一一封好。几天后，那个来问认错了要不要罚钱的人，带了邻居一起来。'),
      tell('dispatch','一百零七封。最后一封没有门牌。提姆把它放在印铺外的木板上，背过身，等了整整半天。'),
      ...rest,tell('agatha','散会时阿佳莎走到你身边。她说那封信，有人取走了。'),
    ]}
    case 'deal': return {...scene,pages:[first,second,
      has('races/waxDust') ? tell('bakery','八下，翻面。再揉八下。你的手记得井底那小片蜡教过的动作。你也悄悄添了一点糖。') :
        tell('bakery','每天最早来的人自觉把门前的路扫干净，最晚走的人替你关上窗。没有谁问过钱从哪里来。'),
      ...rest,tell('wrist','你提笔，想在她手腕上做个记号。笔尖几乎碰到皮肤，你才想起这是个多么熟悉的动作。'),
    ]}
    case 'break': return {...scene,pages:[first,
      has('petition') ? tell('rope','七双手把你拽回地面。绳子下面还拴着一串断了线的名牌。') :
        tell('foam','你滚过第三级台阶。那点把你推上来的浮力，像一只用尽力气的手。'),
      second,...rest,tell('belfry','当天中午，钟楼没有报时。等在街边的人站了一会儿，纷纷看向太阳。'),
    ]}
    case 'oracle': return {...scene,pages:[first,second,
      tell('door','地窖门上贴着罗莎的字条。只准带走一样东西。你撕下纸条的时候，手指底下还有一张一模一样的。'),
      ...rest,tell('hands','你伸出手，数到第三根手指。自己原本打算问什么，已经不大要紧了。'),
    ]}
    default: return {...scene,pages:[first,
      tell('GH-04','天刚亮，你跟着卢多跑过低潮街。厨房那扇小窗还亮着。门没闩，桌上摆着两只碗。'),
      second,...rest,
      tell('knock','卢多想了许久，先从他是个多么难喂的孩子讲起。等讲完一件，她要他再讲一件。'),
      tell('memory','有人从窗外往里看。两碗粥都吃光了。'),
    ]}
  }
}
