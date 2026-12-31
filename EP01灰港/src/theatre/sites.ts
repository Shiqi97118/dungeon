import type { Page, Scene, Choice } from './story.ts'
import { tell, say as talk } from './script.ts'

export type Point = {
  key: string
  x: number
  y: number
  label: string
  title: string
  note: string
  pages: Page[]
  optional?: boolean
}
type Site = {
  act: number
  place: string
  question: string
  points: Point[]
  exit: string
}

// Coordinates are percentages of the uncropped picture. A photograph alone never grants an exhibit.
export const sites: Record<string, Site> = {
  scale: {
    act: 1, place: '第七码头 · 过磅棚', question: '七只箱子里究竟装过什么？', exit: 'weighTest',
    points: [
      { key:'brassPan', x:18,y:44,label:'吊秤',title:'复秤铜牌',note:'系在七号箱上的牌子。装船前复秤，连箱重十二斤。铜牌上有半枚鱼尾戳。',pages:[
        tell('scale','你把秤盘里的雨水倒干净。底下粘着一片椭圆铜牌，穿孔上挂着半截红绒。'),
        talk('nella','过磅人','大箱子先上地磅，小秤只秤砝码。每过一只箱，我就把实重敲在铜牌上。'),
        tell('brassPan','七号，十二斤。你把铜牌翻到背面，鱼尾戳只印了一半。'),
      ] },
      { key:'draft', x:59,y:48,label:'水尺',title:'船工的粉线',note:'装货前后，泊船的水线都在第三格。潮水还在升，木桩上的读数不能单独作准。',pages:[
        tell('scale','木桩上每一条白杠都没在水里泡齐。船工一把按住你，递来一块干布。'),
        talk('boat','船工','桩子长在地上，会让潮汐骗了。你得看舷边。今夜前后画了两道粉线。'),
        tell('GH-01','擦掉盐花，舷边只剩一条粗白线。指腹抹开，底下果然还有一条淡红的。'),
      ] },
      { key:'tare', x:36,y:71,label:'绒箱',title:'空箱底刻',note:'七号箱底刻着“自重十二斤”。红绒里有四道圆槽，还留着蓝色玻璃粉。',pages:[
        tell('scale','箱子里只撒了薄薄一层麦秸。你伸手一拨，底下的红绒湿漉漉的。'),
        tell('velvet','指头摸过四条长槽，扎了一下。你把刺挑在白布上，细小的碎片透着海水的蓝。'),
        tell('brassPan','你将箱子翻个身。木板上烧着一行字，七号，自重十二斤。'),
      ] },
      { key:'freight', x:85,y:47,label:'抄单台',title:'两种笔迹',note:'货名从“退筒”涂成“麦种”。改字用蓝墨，卢多在更早的黑墨处签收，未必见过改动。',optional:true,pages:[
        tell('scale','笔杆底下夹着一片吸墨纸。把它对着窗上的倒影，你看见两个反写的字。退筒。'),
        tell('ink','同一格里已经改写了麦种。你沾一点雨水抹开，蓝墨沿着签名的裂口流进去，里面的黑墨却早已干透。'),
        talk('nella','过磅人','想找改字的人？白天来。到退潮的时候，那个人会回来跟我换一双干鞋。'),
      ] },
    ],
  },
  ward: {
    act:1, place:'低潮街 · 内诊室', question:'费恩夫人来过几次？', exit:'wardTest',
    points:[
      {key:'vial',x:17,y:40,label:'药柜',title:'未拆的安神药',note:'安神药的封条写着上月十五，瓶塞上没有针眼。护士说诊所以前给九个人发过药。',optional:true,pages:[
        tell('ward','一排棕色小瓶紧挨着，像在窗边晒太阳。你提起一瓶，连柜底的纸也拎了起来。'),
        talk('marta','护士','上个月来的货。我们有一阵子真发过药，发到第九个人就出事了。'),
        talk('ward','你','第九个人怎么了？'),
        talk('marta','护士','他吃了药，头一次在这儿睡着。那把椅子再没从他身上收着东西。'),
      ]},
      {key:'seat',x:45,y:49,label:'诊疗椅',title:'扶手计数轮',note:'轮子接在听筒的铜线上，响一下跳一格。七格尽头卡着一小片带血的红线。',pages:[
        tell('ward','皮带内侧磨得发白。你试着坐下，听筒自己滑过来，凉冰冰地贴在太阳穴上。'),
        tell('drum','你用指节轻敲铜管。扶手下藏着一只小轮，往前跳了半格，又弹了回来。'),
        talk('marta','护士','小心手。到第七格，弹簧就不肯再往前走了。'),
      ]},
      {key:'visit',x:84,y:18,label:'挂号牌',title:'四十六号存根',note:'费恩夫人，四十六号。整月挂号册只有昨夜这一行，进门戳和离开戳各一枚。',pages:[
        tell('ward','门框背后挂着一串号码牌。你抽下四十六号，背面被汗泡得发白，摸上去有点粘。'),
        talk('mother','费恩夫人','那是我的。进去给他们看一回，出来再看一回。为了这两回，我在门外排了一下午。'),
        tell('letter','挂号册只找到一行费恩。昨夜七时入，八时出，两个戳还压在同一条折痕上。'),
      ]},
      {key:'cutter',x:86,y:67,label:'红线轴',title:'护士的打结规程',note:'每次听筒收走一段，轮响一次，在原绳上添一结。新挂号必须换新绳。',pages:[
        tell('spool','针线筐内侧钉了一片油布。上面画着同一只手腕，左图一结，右图七结。'),
        talk('marta','护士','听见轮子响就打结。漏一回，少一天工钱。你试试，别把线扯断。'),
        tell('wrist','你笨手笨脚地拢起一圈线。她轻轻一拧，红绳便多了个小疙瘩。'),
        talk('marta','护士','下一位得换新绳。哪怕一天来两次，也不能用旧的。'),
      ]},
    ],
  },
  press: {
    act:2, place:'低潮街 · 拾名印铺',question:'替寻人名单出钱的是谁？',exit:'pressTest',
    points:[
      {key:'lead',x:13,y:64,label:'字盘',title:'缺角的铅字',note:'“费”字有一道缺口。印铺的破体字只用在送往铜塔的那一联。',optional:true,pages:[
        tell('press','旧字盘里有两个“费”字。一个干干净净。另一个的右下角给锉掉了，墨还没干。'),
        talk('tim','提姆','阿佳莎让我做的记号。要是哪天有人的名字流到了外头，就知道是哪一份丢的。'),
        tell('type','你捻起那枚缺口的铅字。送往铜塔的蓝纸上，每一行费恩都少了同一角。'),
      ]},
      {key:'roller',x:45,y:38,label:'压印机',title:'两层压版',note:'压一次出两张。白纸记失踪者，蓝纸上另有一列很窄的空格，给来认人的人画圈。',pages:[
        tell('press','你按下长柄，下面传来两声纸响。提姆把手伸进底下的缝，指甲上就沾了一抹蓝。'),
        tell('type','白纸上印着一排名字。蓝纸比白纸宽两指，每个名字旁边多了一个小小的圆圈。'),
        talk('agatha','阿佳莎','认得那个人，你就画个圈。要不，我们怎么知道该把找到的人领到谁家去？'),
      ]},
      {key:'paper',x:78,y:45,label:'纸垛',title:'纸行销账条',note:'春鲱纸行，白纸与蓝纸共十八银克朗。代付号「桦九」，兑付须见出票人原印。',pages:[
        tell('paper','最上面的一沓纸被人挖走一角。你把纸迎着天光一照，水印里游过一条小鱼。'),
        talk('tim','提姆','春鲱纸行。老板娘眼睛看不清了，账开得老大。她上个月才肯放我们赊账。'),
        tell('press','销账条就压在那条鱼下面。十八银克朗，桦九。最后一栏签的是“已代付”。'),
      ]},
      {key:'payer',x:83,y:79,label:'封蜡票夹',title:'桦九兑付联',note:'票号桦九，铜脉商会慈善柜出票，十八银克朗，专付春鲱纸款。送票人的签名被剪去。',pages:[
        tell('press','搁在窗边的票夹上压着蜡。你把手指放在下面一托，整块旧蜡便轻巧地掉进掌心。'),
        talk('agatha','阿佳莎','每回都是不同的人送来。有个姑娘鞋子小了两号，走一步就疼得吸气。'),
        tell('paper','兑付联写着桦九，春鲱纸款，十八银克朗。夹缝里露出铜脉商会慈善柜的骑缝印。'),
      ]},
    ],
  },
  court: {
    act:2, place:'议会 · 八角档案室',question:'药钱最后进了谁的口袋？',exit:'courtTest',
    points:[
      {key:'satchel',x:15,y:61,label:'悬梯邮袋',title:'投递回单',note:'每逢初三，药款信封从议会送到铜塔。送件人只能进接待厅，从没上楼。',pages:[
        tell('court','升降笼上来了。法比安慌忙把你往旁边一推，从里面拎出个沉甸甸的皮袋。'),
        talk('fabian','法比安','他们一刻钟之内就会把它叫下去。你选错了信封，我可不敢再拉一回。'),
        tell('paper','同一地址，连续三年的初三。签收人那儿只写了一个“厅”字。'),
      ]},
      {key:'relief',x:47,y:62,label:'救济总册',title:'药材转付单',note:'救济总册将全年药款转给无名户「丁十七」。每回提款，右侧都有人按铜塔私印。',pages:[
        tell('court','你借着灯往下读。整整一年的药材，名字只有两个字，照旧。'),
        talk('fabian','法比安','香料铺能挣一笔好钱了，是吧？可惜他们拿到的，全是这种纸。'),
        tell('ink','下联写着转付。每笔药钱都转进了同一个账户，丁十七。'),
        talk('fabian','法比安','我替他们加过一遍。你愿意听数字吗？我算到下午，就开始盼自己算错。'),
      ]},
      {key:'owner',x:88,y:48,label:'私户抽屉',title:'储户登记卷',note:'丁十七为柯德里克个人所有。附录规定只有他本人可以提取，代理、亲属、商会均不得经手。',pages:[
        tell('court','你抽开写着丁的屉子。一只没夹稳的纸卷蹦了出来，滚到你脚边。'),
        tell('cedric','卷首是会长柯德里克的半身小像。底下的私户编号，丁十七。'),
        talk('paper','你','连你的签名都在。他为什么要找个议会的小会计给他做见证？'),
        talk('fabian','法比安','你看下面那两寸。签的时候，多出来的那一截刚好折到了背面。'),
      ]},
      {key:'cinder',x:88,y:81,label:'火盆',title:'被焚的附页',note:'火里抢出的原句是“本户见证人须为所提货款承担连带清偿”。水渍下还能辨出法比安的小印。',optional:true,pages:[
        tell('court','火盆里还有一粒红星。你把花瓶里的水泼了进去，吓得窗外的鸽子一起飞了。'),
        tell('cinder','一张折了两折的纸，外头焦黑，内页还白着。上面写着连带清偿。'),
        talk('fabian','法比安','这么说，我今天要是去开口，连我老婆那条放鱼的小船也得赔进去。'),
      ]},
    ],
  },
  lot: {
    act:2, place:'银舌 · 散场以后',question:'玻璃罩里的笑声有多老？',exit:'lotTest',
    points:[
      {key:'laugh',x:15,y:38,label:'玻璃罩',title:'笑声的尾音',note:'女声笑过两遍，背景有人喊“给小夏燕号解缆”。原声完整，未分轨。',pages:[
        tell('lot','菲利克斯把手套递给你。你没接，俯下身，将耳朵贴在罩子上。'),
        tell('laugh','一阵笑。喘了口气，又一阵笑。看不见的女人突然离你很近，近得罩子里的雾水一粒一粒滚下来。'),
        talk('boat','远处的喊声','小夏燕号！船头那边，给小夏燕号解缆！'),
        tell('lot','跑步声。缆桩咚地响了一下。这一次，女人笑得有些接不上气。'),
      ]},
      {key:'launch',x:35,y:47,label:'遗落的号牌',title:'下水日的请帖',note:'旧请帖被剪成竞买号牌。小夏燕号上月初八第一次下水，注明本港初次使用此船名。',pages:[
        tell('lot','坐垫缝里卡了半张硬纸。银舌真会过日子，连叫价的号牌都是拿旧纸剪的。'),
        tell('paper','你对着月光读背面的烫金字。小夏燕号，下水礼，上月初八。'),
        talk('nella','请帖上的附言','头一遭有条船用这名字。请大家给我女儿一点面子，别当着她的面起外号。内拉敬上。'),
      ]},
      {key:'caseBlue',x:51,y:71,label:'陈列箱',title:'蓝玻璃样筒',note:'绒垫上印着第七码头的半尾鱼，细长蓝筒底部有诊所四十六号的号签。',pages:[
        tell('velvet','绒垫里插着十支细玻璃筒。你用指甲轻轻刮了一下，沾下来一点蓝粉。'),
        talk('felix','菲利克斯','别碰瓶塞。声音一旦沾上活人气，客人就该挑它不够老了。'),
        tell('lot','你顺势托起箱底。半枚鱼尾。左上角那只瓶子还没揭掉号签，四十六。'),
      ]},
      {key:'bidder',x:88,y:42,label:'拍槌下',title:'没有落槌的拍单',note:'最高出价人的姓名栏只有一枚银叶。流拍时由委托人以底价回购，再送回免费诊所。',optional:true,pages:[
        tell('lot','你提起拍槌，下面一张回购单正往桌缘滑。'),
        talk('felix','菲利克斯','听的人越多，声音就越淡。卖不出去，总得有个地方替我收拾。'),
        tell('paper','单子上印着免费诊所的地址。照他们的规矩，这个下午笑过的人明天还得再来一次。'),
      ]},
    ],
  },
  races: {
    act:3, place:'潮井 · 分水廊',question:'找出哪条管子还能把声音送回地面。',exit:'flowTest',
    points:[
      {key:'horn',x:22,y:20,label:'传声喇叭',title:'试音回条',note:'从诊所送来的一声咳嗽先到左管，右管最迟。喇叭侧壁警告，回传会抹去原筒的录音。',pages:[
        tell('races','你把铜钟扣在喇叭口。管子深处有人咳嗽，隔了一口气，近旁的三根管子都咳了起来。'),
        tell('drum','喇叭里卡着一小截纱布。你把它拽出来，布底的刻字露了出来。回传一次，原筒磨平。'),
        talk('hands','你','只有一次。要让谁开口，得先想好。'),
      ]},
      {key:'reverse',x:61,y:39,label:'水闸',title:'逆流试验',note:'水闸开启一指时，仅有刻单横纹的管道向上吐水，其余两路仍在吸水。',pages:[
        tell('races','你挤进铁栅和石壁的缝隙，把生锈的闸板抬高一指。靴子里灌满了水。'),
        tell('foam','两枚木屑顺流没入黑暗。第三枚逆着水走，碰到一根管子，笔直地跳了上去。'),
        tell('races','你拿袖口擦去铜绿。往上吐水的这根管子上，只有一道横纹。'),
      ]},
      {key:'valves',x:84,y:53,label:'三只手轮',title:'配管铭牌',note:'双横纹通议会，三横纹通铜塔，单横纹通低潮街。手轮的漆色已经换过，不可凭颜色判断。',pages:[
        tell('races','三只手轮漆成了同样的红色。你顺着铁箍往下摸，指尖碰到几条凸棱。'),
        tell('valves','铜牌钉在下方。两道是议会，三道是铜塔，一道离脚下最近，低潮街。'),
        tell('GH-06','你松开手。一小块红漆沾在手心，下面还压着好几层更旧的颜色。'),
      ]},
      {key:'waxDust',x:17,y:73,label:'蜡筒碎屑',title:'被磨平的蜡面',note:'磨下来的薄蜡沾着面粉和一点点苦杏仁油。隐约能听见有人数着揉面的次数。',optional:true,pages:[
        tell('cylinder','碎蜡沾了潮气，揉成一团，像一件洗坏的毛衣。你拾起弧度最大的一块。'),
        talk('wheat','男人的声音','八下，翻面。再揉八下。小心别让她看见我添了糖。'),
        tell('races','声音很快散了。你的指缝里却多了一股苦杏仁油的味道。'),
      ]},
    ],
  },
  workshop: {
    act:2, place:'旧钟楼 · 修管工房',question:'守钟人为什么拆掉了钟舌？',exit:'worksTest',
    points:[
      {key:'hanger',x:16,y:19,label:'裂钟',title:'空吊耳',note:'吊耳的销子积了三个月厚锈。拆舌之后从未装回去，今天拉钟绳也敲不响它。',pages:[
        tell('workshop','海雾下面，几幢房子的屋顶像慢慢划过来的小船。你站在矮墙上，探身够那只钟。'),
        tell('belfry','空空的吊耳里塞着一只鸟窝。销子锈死了。你扯了一下粗绳，钟身纹丝不动。'),
        talk('ringer','守钟人','从断钟那天起就没装过钟舌。今早你也听见它报时了，对不对？'),
      ]},
      {key:'layout',x:43,y:68,label:'配管图',title:'工房改线图',note:'钟绳的下端接在听筒阀上。拉绳时，诊所传来的声音会沿铜管进入钟楼的扩音口。',pages:[
        tell('workshop','你把第三张图翻过来时，守钟人往火里扔了根木柴。'),
        tell('valves','线条一直从诊所穿过市场，拐上你脚下的钟楼。尽头画着一张张大的嘴。'),
        talk('ringer','守钟人','图纸是我画的。那时有人来问我，能不能让那些再也爬不上楼的老人听见弥撒。'),
        tell('workshop','最末一笔，钟绳下端绕过铁环，系在铜管的听筒阀上。'),
      ]},
      {key:'pipeset',x:85,y:27,label:'排管',title:'卸下来的短管',note:'缺位的短管藏在炉后。端帽上盖着一枚双桅船，里面藏着半卷薄纸。',pages:[
        tell('workshop','有一格缺了短管。墙上落着方方正正的一片灰，只有靠近炉子的地方擦出了个半圆。'),
        talk('ringer','守钟人','当心。孩子们来这儿取暖，我就把它塞在最热的地方，省得哪天他们吹响。'),
        tell('bell','你用湿布裹着将它抽出来。铜帽那头的双桅船已经给烤成了乌黑色。'),
      ]},
      {key:'post',x:86,y:63,label:'积压的信',title:'退回的请愿书',note:'码头工人请求停掉半夜的报时。议会的退件只写了七个字，“本城未雇敲钟人”。',optional:true,pages:[
        tell('dispatch','一封写给市政厅的信，转过九双手，又回到原来的人手里。'),
        talk('workshop','请愿书','我家那口子夜里卸货，白天睡觉。你们偏挑他刚睡着的时候，叫我的名字。'),
        talk('ringer','守钟人','我收了这一袋回来。他们还以为我接了这份差事。'),
      ]},
    ],
  },
  mount: {
    act:2, place:'白砾 · 石锤工坊',question:'借据上空着的第七栏，本来应该填什么？',exit:'mountTest',
    points:[
      {key:'coffer',x:17,y:69,label:'双锁铁箱',title:'铁箱盖内的誓词',note:'两把钥匙，一把由借主保管，一把送到归还处。缺了一把便只能存放，不能支取。',pages:[
        tell('mount','铁箱蓄着雪，偏偏钥匙眼里结不住霜。你的手离得还有两寸，里面便传来磨牙似的响声。'),
        talk('borin','博林','两把锁，两个人。借主一把，收回东西的人一把。一个人来，能存进东西，取不走。'),
        tell('gear','锁眼下磨出两个小坑。你用食指去量，恰好隔着一只手掌的宽度。'),
      ]},
      {key:'matrix',x:51,y:53,label:'旧石模',title:'七栏石模',note:'石锤印下的原模有七栏，头六栏为交易细节，最后一栏的凹槽正好能放下一个人的指印。',pages:[
        tell('mount','博林把石模往你面前一放，核桃壳从最末一个凹槽里蹦了出来。'),
        talk('borin','博林','石匠不识字也得会留这一格。伸根手指来。'),
        tell('hands','你伸到一半停住了。那道凹槽里留下的指纹，比你的短了小半截。'),
      ]},
      {key:'rubbing',x:76,y:57,label:'完好的旧拓片',title:'还物人的收条',note:'拓片末格印着领回东西的孩子的拇指。边款写“由领受者按记，准许归还”。',pages:[
        tell('paper','伊芙琳从油纸里剥出一张乌黑的拓片。六行细字旁边趴着一个白白的小指头。'),
        talk('P-EVELYN','伊芙琳','一件外套。哥哥借去打仗，回来时妹妹都长得穿不下了。瞧，她还认认真真按了个手印。'),
        tell('mount','纸边另添了一句。由领受者按记，准许归还。'),
      ]},
      {key:'cloak',x:91,y:28,label:'旧行囊',title:'海盐里的木屑',note:'岩壁上的行囊积着风干的海盐，一枚小小的橡木楔和七灯酒馆的地板同样薄。',optional:true,pages:[
        tell('mount','老行囊里飘出一阵海腥气。雪地里离海这么远，连一粒硬盐都显得亲切。'),
        talk('borin','博林','那位客人欠我一封信。你要在灰港见着一个叫罗莎的，替我问问，她还修不修那块地板。'),
        tell('door','你把木楔揣在袖口。它细得几乎能从针脚间漏出去。'),
      ]},
    ],
  },
  flat: {
    act:2,place:'低潮街 · 费恩家',question:'是谁每天回家替她摆第二只碗？',exit:'flatTest',
    points:[
      {key:'thread',x:28,y:71,label:'针线筐',title:'没缝完的袖扣',note:'诊疗单背面画的小鱼与这颗铜扣相同。费恩夫人给家里每只碗、每片袖口都配了一枚记号。',pages:[
        tell('flat','针线筐里盛了半筐铜扣子，每一颗背后都刻着一尾小鱼。'),
        talk('mother','费恩夫人','我家的东西特别容易走失，就学人给牲口打记号。穿在身上的东西，也算。'),
        tell('spool','她问你肯不肯替她穿一根线。好几次你都穿过去了，她却始终没有把手松开。'),
      ]},
      {key:'bowls',x:54,y:57,label:'两副碗匙',title:'碗底的面粉',note:'第二只碗下压着一道新鲜的面粉掌印，右手小指在第二节处向里弯，掌侧有月牙形缺口。',pages:[
        tell('memory','她说今天没人来过。你端起靠窗的碗，底下却露出半个月牙。'),
        tell('flat','桌上积着薄薄的面粉。有人挪过这只碗。掌印很浅，弯进去的小指十分清楚。'),
        talk('mother','费恩夫人','那个人一进厨房就知道碗在哪儿。我也不好意思赶他走。'),
      ]},
      {key:'voiceWax',x:93,y:19,label:'床头留声机',title:'厨房留言',note:'女声说“我叫玛妲，送晚饭的。下回还给您摆两只碗。”封套盖着她的掌印，弯曲小指和月牙疤清晰可见。',pages:[
        tell('cylinder','留声机下塞着一团揉坏的纸。你把纸捋平，一个墨手印跟着一点点舒展开。'),
        talk('marta','筒里的女人','我叫玛妲，送晚饭的。下回还给您摆两只碗。您要是问我为什么，就把这句话再听一遍。'),
        tell('flat','她的手印有一处月牙形的空白，旁边的小指朝掌心拢着。'),
      ]},
      {key:'skiff',x:76,y:31,label:'小木船',title:'桥洞下的船',note:'木头船底穿了孔。船舷刻着“借给卢多，到第一个桥洞就还”。孔边填了刚揉好的面团。',optional:true,pages:[
        tell('model','床头搁着一艘小船。你把它放进水盆，它立刻侧过身子慢慢沉了下去。'),
        talk('mother','费恩夫人','你们怎么都不信？我跟他说了多少回，不能坐着这么条破船就往海上跑。'),
        tell('flat','她从案上掐下一小团面，堵住船底的洞，托着它重新下了水。'),
      ]},
    ],
  },
}

export const stopId = (site: string, key: string) => site + '/' + key
export const sawPoint = (path: string[], site: string, key: string) => path.includes(stopId(site,key))
export const siteItems: Record<string,[string,string,string]> = {}
for (const [key,site] of Object.entries(sites)) {
  for (const p of site.points) {
    const focus = p.pages.find(([image]) => image === p.key) ?? p.pages.find(([image]) => image !== key)
    siteItems[p.key] = [p.title, focus?.[0] ?? key, p.note]
  }
}

export function surveyScene(id: string, path: string[]): Scene | undefined {
  const [key, point] = id.split('/')
  if (!Object.hasOwn(sites,key)) return
  const site = sites[key]
  if (point) {
    const p = site.points.find(p=>p.key===point)!
    return { act:site.act, place:site.place.split(' · ')[0]+' · '+p.label, pages:p.pages, item:p.key, next:key }
  }
  const left = site.points.filter(p=>!sawPoint(path,key,p.key))
  const next: Choice[] = left.map(p=>[stopId(key,p.key),p.label])
  if (left.every(p=>p.optional)) next.push([site.exit,'核对证据'])
  return { act:site.act, place:site.place, pages:[tell(key,site.question)], next, field:key }
}
