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
    '灰港的朋友，王室在征求遗忘病的治法。今天我拆开御医的药方，里头夹着一张借据。',
    '和你那张一样，第七栏原是空的。今早却多了两字。',
    '“还你。”',
    paper === 'keeper' ? '伊芙琳寄来了她的笔记。她说，那个“你”字，和你按在纸上的指纹是同一刻浮出来的。' :
      paper === 'miner' ? '博林说他把原件锁好了。可昨夜，箱子里传来了开锁声。他还在等罗莎的信。' :
      '请留意酒馆窗边那张桌子。送信的人发誓，离港那天，玻璃下面的纸翻了一个面。',
    ...(path.includes('stack') ? ['另有一桩小事。你抄下的车号里，末一辆停在修道院门口。车夫说，他是头一回出城。'] :
      path.includes('nextInLine') ? ['随信附上两张空白船票。请替我问问玛妲，她还记得开出它们的日子吗？'] :
      path.includes('giveBook') ? ['有艘小夏燕号托我捎句话。她还记得第一趟下水时，在船上笑的那个人。'] : []),
    ludo === 'lost' ? '你若来，带上货单吧。我想见的人，已经等不到这封信了。' : '你若来，也请问问那位费恩先生。他的账上，可有从王都来的船？',
  ]
}

type Frame = [art: string, line: string]
const aftermath: Record<string, Frame[]> = {
  publish: [
    ['crowd', '听证那天，广场的石阶被踏裂了一块。'],
    ['GH-02', '九把椅子搬走了三把。足足过了两个月，才有人敢坐剩下的。'],
    ['wrist', '一个女人在自己的名字下面，画了一道很粗的线。'],
    ['agatha', '“往后先问问我。”'],
    ['dawn', '你替她把这行话贴在了报时钟上。'],
  ],
  register: [
    ['GH-04', '城里多了一百零七封没有封口的信。'],
    ['tim', '提姆念给不识字的人听。念到姓名，就把纸递还给他。'],
    ['ink', '有人把它贴上墙，有人借了根火柴。'],
    ['agatha', '阿佳莎只收回了一张白纸。'],
    ['wrist', '她认得右下角那个歪歪扭扭的手印。那是弟弟的。'],
  ],
  deal: [
    ['GH-07', '从那天起，铜塔的晚餐总会摆十二把椅子。'],
    ['wheat', '面包房每天开炉两次。饥荒没有来。'],
    ['cedric', '柯德里克把每月的分红，改成了每星期。'],
    ['GH-04', '一个月后，免费诊所又开了。'],
    ['wrist', '排队领面包和排队看病的人，系着同一种红绳。'],
  ],
  break: [
    ['GH-E3', '他们派了三拨潜水人。都说水下只有碎石。'],
    ['GH-01', '第一个算错潮汐的清晨，四艘船搁了浅。'],
    ['boat', '水手们重新学着读云和海鸟。'],
    ['rosa', '罗莎把地窖改成了一间小小的客房。'],
    ['door', '那里隔音很好。有人千里迢迢赶来，只为睡一觉。'],
  ],
  oracle: [
    ['GH-E2', '头一个月，你只问风暴。'],
    ['wheat', '第二个月，你还问了麦价。'],
    ['shadow', '到第三个月，你已经不必把手伸进井里。'],
    ['hands', '有个声音，搬进了你攥紧的拳头。'],
    ['bell', '“明天要下雨。还有，你会忘记我的名字。”'],
  ],
  returning: [
    ['door', '卢多交出了账本。潮井被封存那天，他没去听证。'],
    ['hearth', '从那天起，卢多每天都给母亲讲一件自己的糗事。'],
    ['letter', '第一件，是他八岁那年偷了一条船。'],
    ['boat', '“才划到第一个桥洞，船就漏水了。”'],
    ['mother', '“难怪。你爸爸补船的手艺，实在是太差了。”'],
    ['hearth', '这回换他愣在那里，忘了接下一句。'],
  ],
}

export function film(path: string[]): Frame[] {
  const { ending, ludo, paper, learnedSong, wentBelowTogether, foundCarbon, heardOffer } = inheritance(path)
  const cases: Frame[] = [
    ['tower', '过了很久，你还记得灰港那场雨。'],
    ['GEN-01', '酒馆的六盏灯。还有罗莎特意留黑的那一盏。'],
    ['bell', '那晚，一个没了钟舌的铜钟，带来了一整座城的声音。'],
    ludo === 'lost' ? ['rope', '还有一根吊索。后来，你再也没敢碰过码头上的绳子。'] :
      ludo === 'rescued' ? ['rope', '你把一个人拉上岸。那个人握住你的手，许久才肯放开。'] :
      ['P-LUDO', '你先去了诊所。一名水手替卢多摇回了绞盘。'],
    learnedSong ? ['child', '一个小姑娘把一支歌分成了两份。你和她，一人保管一份。'] :
      path.includes('lane') ? ['wrist', '诊所的老人问你，来过一次，为什么会有七个结。'] :
      ['letter', '那张诊疗单反面，一个母亲嘱咐儿子，千万别答应。'],
    foundCarbon ? ['agatha', '名单有两份。一份找回名字，另一份找到还记得它的人。'] :
      path.includes('auction') ? ['felix', '你听见了一声笑。整座拍卖厅都在替它估价。'] :
      path.includes('works') ? ['ringer', '钟楼的绳子连着诊所。那个守钟人，终于等来一个愿意听的人。'] :
      ['fabian', '那个怕事的会计，留下了一份怎么也抹不掉的副本。'],
    paper === 'harbor' ? ['ink', '第七栏还空着。你把它留在了靠窗的一张桌子上。'] :
      paper === 'keeper' ? ['P-EVELYN', '在雪山的另一头，有人把你的来访记进了明天的笔记。'] :
      ['borin', '你在山里留了一张借据，带走了一封信的约定。'],
    wentBelowTogether ? ['P-LUDO', '下到井底，卢多听见母亲说起了明天的粮价。'] :
      ['shadow', '你一个人走下去。地底的灰港，从来没睡过。'],
    ['GH-06', '一开口，就得花掉一个人的昨天。'],
  ]
  if (path[0]==='arrival') {
    if (path.includes('sleeping')) cases.push(['spool','第九个手印，阿佳莎照着描了好多遍。她没有再把它贴出去。'])
    if (path.includes('stack')) cases.push(['nella','巡查队扣下五辆接人的车。内拉的鞋底，却刻着六个车号。'])
    if (path.includes('giveBook')) cases.push(['boat','小夏燕号第二次出港。内拉没舍得关窗。她想听女儿再笑一次。'])
    if (path.includes('blueCase')) cases.push(['brassPan','铜塔的后厨被人连夜搬空。水桶底还贴着一小片蓝玻璃。'])
    if (path.includes('identify')) cases.push(['type','玛妲学会在每张空号卡下留一份白纸。写不写名字，得先问一句。'])
    if (path.includes('duplicate')) cases.push(['paper','有人把下一张回诊单撕成了两半。姓名留给费恩家，自愿两字退回铜塔。'])
    if (path.includes('bakersMark') && ending!=='deal') cases.push(['bakery','炉门合上前，你记得有个孩子，把六、七、八数了两遍。'])
    if (path.includes('nextInLine')) cases.push(['marta','玛妲退回了那两张票。有一个人，始终没来取。'])
    if (path.includes('waive')) cases.push(['boat','后来，法比安的太太又把小船撑回了议会桥下。'])
  }
  if (heardOffer) cases.push(['cedric', '有个男人拿出一把椅子，邀你和他一起定价。'])
  cases.push(...aftermath[ending])
  if (ludo === 'lost') cases.push(['mother', '每晚，费恩夫人还会摆上两只碗。谁也没敢收走另一只。'])
  else if (ending !== 'returning') cases.push(['letter', '那张诊疗单，卢多一直带着。正面磨花了，背面的字还在。'])
  cases.push(['dawn', '离港那天，风里有烤面包和盐的味道。'],
    ['hands', '有一瞬，你很想牵住谁的手。'], ['tower', '海上没有传来第七声钟。'], ['ink', '来的是一封信。'])
  return cases
}
