import { endings } from './story.ts'

// 只携出人物、借据与处置结果。图鉴、试错和机关状态都属于这一台设备。
export function inheritance(path: string[]) {
  const has = (s: string) => path.includes(s)
  const ending = path.at(-1)!
  if (!Object.hasOwn(endings, ending)) throw new Error('本章尚未完成')
  return {
    series: '伊瑟兰', version: 1, episode: 'EP01', ending, title: endings[ending][0],
    ludo: has('cut') ? 'lost' : has('rescued') ? 'rescued' : 'survived',
    paper: has('keeper') ? 'keeper' : has('miner') ? 'miner' : 'harbor',
    wentBelowTogether: has('trust'), learnedSong: has('kept'), foundCarbon: has('printer'),
    heardOffer: has('dinner'),
    ...(path[0]==='arrival' ? {
      investigation: has('hall') ? 'council' : has('auction') ? 'auction' : 'clocktower',
      revisited: path.filter(id=>id==='backWard'||id==='backQuay'),
      testimony: path.filter(id=>['blueCase','giveBook','stack','nextInLine','duplicate','identify'].includes(id)),
      recognizedPrint: has('sleeping'),
    } : {}),
  }
}

export function letter(path: string[]) {
  const { paper, ludo } = inheritance(path)
  return [
    '灰港的朋友，王室正在四处打听遗忘病的治法。我拆开御医送来的药方，里头竟夹着一张借据。',
    '这张借据我看了好几遍。和你那张一样，第七栏是空的。可今早再看，那一栏多了两个字。',
    '“还你。”',
    paper === 'keeper' ? '伊芙琳把笔记寄给了我。她说，那个“你”字和你留在纸上的那道指纹，是在同一刻浮出来的。' :
      paper === 'miner' ? '博林说，借据还锁在他家的铁箱里。可是昨夜，他听见箱子里有人在开锁。他还托我问一句，罗莎的信写好了吗？' :
      '请再去看看酒馆窗边那张桌子。捎信的人说，他离开灰港那天，亲眼看见玻璃下的借据自己翻了个面。',
    ...(path.includes('stack') ? ['你记下的那六辆车，最后一辆停在修道院门口。车夫说，这还是他头一回出城。'] :
      path.includes('nextInLine') ? ['信里另有两张空白船票。劳你问问玛妲，她还记得是哪天开的票吗？'] :
      path.includes('giveBook') ? ['小夏燕号也托我带句话。头一回下水时在船上笑的那个人，她还记得。'] : []),
    ludo === 'lost' ? '你若来，请带上那张货单。我原本还想见见费恩先生，可惜他已经等不到这封信了。' : '你若来，动身前请替我问问费恩先生。他的账上有没有一条从王都来的船？',
  ]
}

type Frame = [art: string, line: string]
const aftermath: Record<string, Frame[]> = {
  publish: [
    ['crowd', '听证那天，广场上有一级石阶让人踩裂了。'],
    ['GH-02', '议会搬走了三把椅子。剩下的六把，空了整整两个月。'],
    ['wrist', '一个女人找到自己的名字，拿粗笔在底下写了一句。'],
    ['agatha', '“往后先问问我。”'],
    ['dawn', '你替她把这行话贴在了报时钟上。'],
  ],
  register: [
    ['GH-04', '一百零七封信，拆不拆，都由收信的人自己定。'],
    ['tim', '有人不识字，请提姆念。到署名那一行，他把纸递了回去。'],
    ['ink', '有人把信贴上了墙。也有人问提姆借了根火柴。'],
    ['agatha', '阿佳莎收回的那封信上，一个字也没有。'],
    ['wrist', '右下角有个歪歪扭扭的手印。她一看就认出了弟弟。'],
  ],
  deal: [
    ['GH-07', '以后铜塔摆晚饭，每回都得数够十二把椅子。'],
    ['wheat', '面包房一天开两回炉。那场饥荒始终没来。'],
    ['cedric', '起先一个月分一次红。后来，会长改成了一周一次。'],
    ['GH-04', '一个月后，免费诊所又开了。'],
    ['wrist', '两支队伍排到街口。领面包的、看病的，手上都系着红绳。'],
  ],
  break: [
    ['GH-E3', '前后有三拨人潜进井里，摸上来的全是碎石。'],
    ['GH-01', '潮井塌了。头一回算错涨潮的日子，四艘船搁了浅。'],
    ['boat', '水手们又得学着看云，看海鸟往哪边飞。'],
    ['rosa', '罗莎把地窖收拾出来，摆了张床，改成一间客房。'],
    ['door', '那间房里什么也听不见。有人赶很远的路来睡一晚。'],
  ],
  oracle: [
    ['GH-E2', '头一个月，你只问哪天会有风暴。'],
    ['wheat', '到了第二个月，你顺便问了问麦价。'],
    ['shadow', '第三个月，你的手还没碰到井水，那声音就来了。'],
    ['hands', '你攥紧拳头。声音是从手心里传出来的。'],
    ['bell', '“明天要下雨。还有，你会忘记我的名字。”'],
  ],
  returning: [
    ['door', '卢多交出了账本。封井那天的听证，他没去。'],
    ['hearth', '他在家陪母亲。说好每天讲一件自己闹过的笑话。'],
    ['letter', '头一件，讲的是八岁那年偷船。'],
    ['boat', '“妈，我才划到第一个桥洞，脚底下就全是水了。”'],
    ['mother', '“难怪。你爸爸那双手，哪儿补得好船呀。”'],
    ['hearth', '这回，轮到卢多忘了接下半句。'],
  ],
}

export function film(path: string[]): Frame[] {
  const { ending, ludo, paper, learnedSong, wentBelowTogether, foundCarbon, heardOffer } = inheritance(path)
  const cases: Frame[] = [
    ['tower', '过了这么久，你还记得抵达灰港那晚的雨。'],
    ['GEN-01', '梁上亮着六盏灯。第七盏，罗莎一直没点。'],
    ['bell', '还有那只摔在地上，一点儿也没响的小铜钟。'],
    ludo === 'lost' ? ['rope', '后来再经过码头，你没敢伸手碰过那里的吊索。'] :
      ludo === 'rescued' ? ['rope', '你把卢多拉上岸。他抓着你的手，过了好久才肯松开。'] :
      ['P-LUDO', '那晚你去了诊所。救下卢多的，是个摇绞盘的水手。'],
    learnedSong ? ['child', '小姑娘说，得有两个人会唱。你替她记住了那支歌。'] :
      path.includes('lane') ? ['wrist', '费恩夫人问，只看了一回病，怎么会有七个结？'] :
      ['letter', '诊疗单背面写着，母亲要是叫你先生，千万别答应。'],
    foundCarbon ? ['agatha', '白纸上是失踪的人。蓝纸上，是还认得他们的人。'] :
      path.includes('auction') ? ['felix', '拍卖厅里有个女人在笑。她每笑一声，就有人举牌。'] :
      path.includes('works') ? ['ringer', '守钟人一松手，妻子的声音就从钟楼里消失了。'] :
      ['fabian', '法比安怕了三年，还是把那本账交给了你。'],
    paper === 'harbor' ? ['ink', '借据留在酒馆窗边。隔着玻璃，第七栏还是空的。'] :
      paper === 'keeper' ? ['P-EVELYN', '伊芙琳记下了你们的约定。明早醒来，她会再读一遍。'] :
      ['borin', '博林收好借据。你还欠他一封罗莎亲笔写的信。'],
    wentBelowTogether ? ['P-LUDO', '卢多在井底听出母亲的声音。她在报下个月的粮价。'] :
      ['shadow', '你独自下井。底下有好多张嘴，一个接一个地说着话。'],
    ['GH-06', '每多算一笔行情，就得再拿走一段记忆。'],
  ]
  if (path[0]==='arrival') {
    if (path.includes('sleeping')) cases.push(['spool','阿佳莎描了好几遍弟弟的手印。这一回，她没往墙上贴。'])
    if (path.includes('stack')) cases.push(['nella','巡查队扣下五辆车。内拉鞋底刻着的车号，一共有六个。'])
    if (path.includes('giveBook')) cases.push(['boat','小夏燕号再出港时，内拉没关窗。她还想听女儿笑一回。'])
    if (path.includes('blueCase')) cases.push(['brassPan','铜塔厨房连夜搬空了。水桶底下还粘着一片蓝玻璃。'])
    if (path.includes('identify')) cases.push(['type','玛妲在空号卡下面垫了张白纸。写不写名字，她先问一声。'])
    if (path.includes('duplicate')) cases.push(['paper','回诊单撕成了两半。姓名留给费恩家，「自愿」退回铜塔。'])
    if (path.includes('bakersMark') && ending!=='deal') cases.push(['bakery','炉门合上前，有个孩子把「六、七、八」又数了一遍。'])
    if (path.includes('nextInLine')) cases.push(['marta','玛妲把两张旧票退了回来。其中一张，一直没人来取。'])
    if (path.includes('waive')) cases.push(['boat','后来，法比安的太太又撑着渔船从议会桥下经过。'])
  }
  if (heardOffer) cases.push(['cedric', '在铜塔，会长请你坐下来，跟他一起开价。'])
  cases.push(...aftermath[ending])
  if (ludo === 'lost') cases.push(['mother', '费恩夫人每晚还摆着两只碗。没人敢替她收起另一只。'])
  else if (ending !== 'returning') cases.push(['letter', '卢多随身带着那张诊疗单。正面磨花了，背面的字还在。'])
  cases.push(['dawn', '离开灰港那天，风里有海盐和刚烤好的面包味。'],
    ['hands', '有那么一会儿，你很想伸手去牵一个人。'], ['tower', '海上迟迟没有传来第七声钟。'], ['ink', '倒是有人送来了一封信。'])
  return cases
}
