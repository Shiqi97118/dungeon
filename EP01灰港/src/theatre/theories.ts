// Each challenge names only exhibits the player can carry now. The first two panels
// compare records; the terminal hearing needs the full chain in causal order.
export type Theory = {
  act: number
  title: string
  image: string
  voice: string
  line: string
  ask: string
  pool: string[]
  answer: string[]
  help: string
  options: [string,string][]
  correct: number
  then: string
  ordered?: boolean
}
export const theories: Record<string,Theory> = {
  weighTest:{
    act:1, title:'绒箱的分量',image:'nella',voice:'过磅人',
    line:'「货单上写得清清楚楚，七号装的是麦种。你就凭船边那道水线，能说箱子是空的？」',
    ask:'七号箱装船时，里面究竟有多少货？找两件能算出分量的证物。',
    pool:['tare','draft','slip','brassPan','shard'],answer:['brassPan','tare'],
    help:'找出同一只箱子的两次重量。连箱带货的分量，减去空箱的分量，还剩多少？',
    options:[
      ['七只箱子上船时全是空的','你只称得出七号箱里有多少货。其余六只箱子的复秤牌还没找到。'],
      ['复秤时，七号箱是空的','空箱十二斤，连货称也是十二斤。货单上那袋麦种一点分量都没占。'],
      ['麦种是过磅人偷走的','从重量能看出箱子是空的。要说谁偷了麦种，还得有证人或别的凭据。'],
    ],correct:1,then:'nellaBack',
  },
  wardTest:{
    act:1,title:'一根绳，七个结',image:'marta',voice:'护士',
    line:'「老太太记岔了吧？绳上有七个结，她当然来过七回。」',
    ask:'哪两件证物能核对她来了几次、每个结又是怎么打的？',
    pool:['seat','cutter','slip','visit','line'],answer:['visit','cutter'],
    help:'一份记录要能找到她进出诊所的时间。另一份得写清护士什么时候打结、什么时候换绳。',
    options:[
      ['她只来了一次，听筒就收了七段','挂号册上只有一进一出。照规程，每收一段才打一个结。七个结都在同一根绳上。'],
      ['她借了别人的号码牌看病','四十六号登记的就是费恩夫人，她也认得那块牌。还没有证据表明她用过别人的号。'],
      ['七个结，记的是七天的药量','护士照着轮子的响声打结。规程上没提到吃药的天数。'],
    ],correct:0,then:'martaBack',
  },
  pressTest:{
    act:2,title:'谁付了印铺的纸款',image:'agatha',voice:'阿佳莎',
    line:'「我听说，买纸的钱是街坊里一个好心人出的。你说另有人付了账？把收条拿来我看看。」',
    ask:'纸行收的是谁的钱？找出同一笔纸款的两张凭据。',
    pool:['bill','visit','roller','paper','payer','brassPan'],answer:['paper','payer'],
    help:'别只比金额。纸行收款和对方付款的凭据上，票号和商号也该对得上。',
    options:[
      ['春鲱纸行把这批纸捐给了印铺','纸行收了十八银克朗，销账条上还盖着「已代付」的戳。'],
      ['阿佳莎拿买纸的钱去买了药','两联写的都是纸款，连纸行的名字都有。没有一笔提到买药。'],
      ['铜脉商会的慈善柜替印铺付了钱','票号都是桦九，金额都是十八银克朗。一边是春鲱纸行的销账条，另一边盖着商会的印。'],
    ],correct:2,then:'pressBack',
  },
  courtTest:{
    act:2,title:'没有姓名的收款人',image:'fabian',voice:'法比安',
    line:'「药钱是送进铜塔了。可那里面住了两百来号人。你说钱归谁，得拿得出凭据。」',
    ask:'找出药款转进的户头，再查谁有权把钱取走。',
    pool:['owner','paper','satchel','payer','relief','visit'],answer:['relief','owner'],
    help:'转付单和开户记录得写着同一个户号。送件人只进了接待厅，不能替收款人作证。',
    options:[
      ['法比安签过字，药钱就归他','法比安签的是见证人那一栏。再看看登记卷上准谁提款。'],
      ['药钱进了柯德里克的私人户头','全年的药款都转进了丁十七。户主是柯德里克，只有他本人能把钱取出来。'],
      ['药钱拿去替印铺付了纸款','买纸用的是桦九号票，药钱转进的是丁十七。还没有一笔记录能把这两笔钱连起来。'],
    ],correct:1,then:'courtBack',
  },
  lotTest:{
    act:2,title:'四百年前的笑声',image:'felix',voice:'菲利克斯',
    line:'「四百年前的笑声，诸位。要是搁到四百年前，您猜这个价钱在灰港能买几间房？」',
    ask:'笑声最早可能录在哪一天？找出录音里的线索和能核实日期的东西。',
    pool:['invite','caseBlue','draft','laugh','launch','payer'],answer:['laugh','launch'],
    help:'笑声背后有人在喊船名。找找那条船第一次下水时发给客人的东西。',
    options:[
      ['最早也得是上月初八','录音里有人叫船工给小夏燕号解缆。请帖上说，这个船名头一回出现在灰港，就是上月初八。'],
      ['笑的人一定是费恩夫人','四十六号签贴在陈列箱的样筒上。玻璃罩里这段笑声没报姓名，也没有对应的号签。'],
      ['这条船和笑声都有四百年了','请帖写得很清楚。港里头一条叫这个名字的船，上个月才下水。'],
    ],correct:0,then:'lotBack',
  },
  flowTest:{
    act:3,title:'逆流',image:'races',voice:'你',
    line:'「想让街上的人听见，得找一根往上送水的管子。三根里面，到底是哪一根？」',
    ask:'对照水流方向和管子上的记号，哪一路能往地面传话？',
    pool:['valves','seat','horn','reverse','book','cutter'],answer:['valves','reverse'],
    help:'试过水闸，就知道哪根管子往上喷水。认准横纹，再找手轮下面的铭牌。',
    options:[
      ['两道横纹，通议会的报时钟','这根管子把木屑往下吸。井底能听见上面的声音，话却送不上去。'],
      ['三道横纹，通铜塔','去铜塔的管子也在往下吸水。往里喊，只会把声音送得更深。'],
      ['一道横纹，通低潮街','木屑只有在一道横纹的管口才往上浮。对照铭牌，这一路通低潮街。'],
    ],correct:2,then:'behindGate',
  },
  worksTest:{
    act:2,title:'没有钟舌的报时钟',image:'ringer',voice:'守钟人',
    line:'「我叫他们修钟，他们不肯。倒把我这条旧钟绳换成了新的。你说怪不怪？」',
    ask:'钟舌拆了，今天的报时声从哪儿来？找出钟上的痕迹和改线的记录。',
    pool:['layout','cutter','pipeset','hanger','shard','draft'],answer:['hanger','layout'],
    help:'先看钟舌还能不能装上去，再顺着图上的钟绳找，看它现在拉动了什么。',
    options:[
      ['守钟人今天偷偷装回了钟舌','挂钟舌的销子早已锈死，吊耳里的鸟窝还好端端的。'],
      ['有人在楼下拿锤子敲另一口钟','图上通往扩音口的线一直连到诊所。要说还有一口钟，得先找到它。'],
      ['钟绳拉开了阀门，放出诊所的声音','拉绳时钟身没动。照图上的接法，阀门一开，诊所的声音就能从钟楼传到街上。'],
    ],correct:2,then:'worksBack',
  },
  mountTest:{
    act:2,title:'谁能在末栏按印',image:'borin',voice:'博林',
    line:'「借我的东西，自然得还。可我说不想收了呢？你看看这张老收条，当年谁说了算？」',
    ask:'对照做借据的原模和一张填过的旧收条，弄清第七栏的用途。',
    pool:['brass','coffer','rubbing','matrix','key','visit'],answer:['matrix','rubbing'],
    help:'你那张借据的末栏还是空的。把别人领东西时留下的印记和石头上的凹槽比一比。',
    options:[
      ['领回东西的人得先同意，才能归还','妹妹领回外套，在末栏按了指印，正好落进石模的凹槽。你那张借据上，还没人按过这个印。'],
      ['谁借走东西，就该由谁在末栏按印','穿着外套去打仗的是哥哥。收条最后那个指印，却是领回外套的妹妹按的。'],
      ['守井人能替别人按这个印','伊芙琳保管着拓片。纸边写明要由领回东西的人按印，没提谁能代替。'],
    ],correct:0,then:'oldMark',
  },
  flatTest:{
    act:2,title:'晚饭以前',image:'mother',voice:'费恩夫人',
    line:'「昨儿有人来帮我摆碗。你替我找找，行吗？我还有样东西得还给人家。」',
    ask:'谁动过第二只碗？找出桌上的痕迹，再找一份留过名字的手印来比。',
    pool:['thread','bowls','slip','cutter','line','voiceWax'],answer:['bowls','voiceWax'],
    help:'看清面粉里那个手印，留意小指和掌边。再去留声机旁边找找。',
    options:[
      ['抱着录音筒的小姑娘','没见过小姑娘的手印，凭她也抱着只录音筒，认不出这只手。'],
      ['卢多悄悄回来过','进门就知道碗在哪儿的，未必只有家里人。看看那段自报姓名的留言，封套上还留了手印。'],
      ['来送晚饭的护士玛妲','面粉里和封套上的都是右手印。小指都往里弯，掌边还同样缺了一弯月牙。留言里，她说自己叫玛妲。'],
    ],correct:2,then:'meal',
  },
  ledgerTest:{
    act:2,title:'账上这个「七」',image:'GH-E1',voice:'你',
    line:'「费恩夫人，四十六号。『收取量』写了个七。商会到底从她那儿收了七样什么？」',
    ask:'找出记着收取量的账页，再拿费恩夫人手上的东西来核对。',
    pool:['visit','brassPan','seat','line','paper','book'],answer:['book','line'],
    help:'找到写着四十六号姓名的账页，再看看她请你数过什么。别让七号箱的编号带偏了。',
    options:[
      ['她拿七袋麦种抵了药钱','七号是箱子的编号。诊所的打结规程上，结的个数和送了几袋麦子毫无关系。'],
      ['商会把她的七段记忆当成了货物','她只看过一次病。听筒追着人名问，每收一段就打一个结。手腕上七个结，商会恰好记了七。'],
      ['她卖掉了七张挂号牌','挂号册里她只有一个号码，四十六号。她手上的结，是护士听见轮响才打的。'],
    ],correct:1,then:'marginNote',
  },
  chainTest:{
    act:3,title:'当夜的证词',image:'GH-06',voice:'你',ordered:true,
    line:'「他们一定会问我，费恩夫人去看病，跟会长打听粮价有什么关系？」',
    ask:'按事情发生的顺序摆出三件证物。她何时就诊，商会收了多少，井里说了什么？',
    pool:['echo','cutter','visit','shard','book','payer'],answer:['visit','book','echo'],
    help:'先找有进出时刻的凭据，再找按姓名记收取量的账页，最后放上井里的录音。',
    options:[
      ['诊所取走记忆，商会用潮井预测行情','挂号册上她只来了一次，商会却收了七段记忆。井底报完粮价和船期，还点名叫人去告诉会长。'],
      ['费恩夫人自愿把预言卖给了会长','她答应的是看病。三份记录里，没有一份写着她愿意交出记忆，更没说她收过钱。'],
      ['潮井说过的预言每次都会应验','账上写的是「九成应验」。这口井也会算错。'],
    ],correct:0,then:'lastWord',
  },
}

export type Inquiry = {
  selected: string[]
  misses: number
  clue: number
  verdict?: number
  checked?: boolean
}
export const blankInquiry = (): Inquiry => ({selected:[], misses:0, clue:0})
export function matched(q: Theory, i: Inquiry) {
  return i.selected.length === q.answer.length &&
    q.answer.every((id,n)=>q.ordered ? i.selected[n]===id : i.selected.includes(id))
}
export function proved(q: Theory,i: Inquiry) {
  return i.checked && matched(q,i) && i.verdict===q.correct
}

export type InquiryAction =
  | { type:'pin', key:string }
  | { type:'explain', at:number }
  | { type:'hint'|'check'|'clear' }

export function reason(q: Theory, i: Inquiry, a: InquiryAction): Inquiry {
  if (proved(q,i)) return i
  switch (a.type) {
    case 'pin': {
      if (!q.pool.includes(a.key)) return i
      const swap=i.selected.includes(a.key)
      if (!swap && i.selected.length>=q.answer.length) return i
      return {misses:i.misses, clue:i.clue, selected:swap ? i.selected.filter(v=>v!==a.key) : [...i.selected,a.key]}
    }
    case 'check':
      if (i.checked || i.selected.length !== q.answer.length) return i
      return {...i,checked:true,misses:i.misses + (matched(q,i)?0:1)}
    case 'clear': return {selected:[],misses:i.misses,clue:i.clue}
    case 'hint': return {...i,clue:Math.min(2,i.clue+1)}
    case 'explain':
      if (!i.checked || !matched(q,i) || !Number.isInteger(a.at) || !q.options[a.at]) return i
      return {...i,verdict:a.at,misses:i.misses+Number(a.at!==q.correct)}
  }
}

export function validInquiry(q:Theory,i:Inquiry) {
  if (!i || !Array.isArray(i.selected) || i.selected.length>q.answer.length ||
      new Set(i.selected).size!==i.selected.length || !i.selected.every(x=>q.pool.includes(x))) return false
  if (![0,1,2].includes(i.clue) || !Number.isSafeInteger(i.misses) || i.misses<0) return false
  if (i.checked!==undefined && (typeof i.checked!=='boolean' || (i.checked && i.selected.length!==q.answer.length))) return false
  return i.verdict===undefined || !!(i.checked && matched(q,i) && Number.isInteger(i.verdict) && q.options[i.verdict])
}
