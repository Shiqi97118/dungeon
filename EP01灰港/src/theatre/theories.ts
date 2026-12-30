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
    line:'「七号装了麦种。瞧舷边那条线，吃水浅点儿算得了什么？」',
    ask:'不靠潮水，怎么知道七号复秤时装没装麦种？',
    pool:['tare','draft','slip','brassPan','shard'],answer:['brassPan','tare'],
    help:'用同一只箱子连货的重量，减去它空着时的重量。',
    options:[
      ['证明所有船都走了空趟','你只拿到了七号的实重，其余的牌子还没找齐。'],
      ['七号复秤的时候是空的','十二斤减去十二斤。账上这袋麦种，连一粒的分量都没有。'],
      ['过磅的人一定偷走了麦种','磅秤只告诉你东西有多重。究竟谁动的手，要另找证人。'],
    ],correct:1,then:'nellaBack',
  },
  wardTest:{
    act:1,title:'一根绳，七个结',image:'marta',voice:'护士',
    line:'「人上了年纪容易记错。绳上七个结，当然是来了七次。」',
    ask:'拿出到诊次数的凭据，再找出护士应该如何打结的规定。',
    pool:['seat','cutter','slip','visit','line'],answer:['visit','cutter'],
    help:'找当月出入登记和给护士看的操作说明。计数轮上没有病人的名字。',
    options:[
      ['一次就诊中，听筒收了七段','一进一出。她左腕从头到尾都系着同一根绳。'],
      ['她借了别人的号码牌','挂号册、姓名、腕上的号码都能对上，没有第二个人。'],
      ['这是七天的药量','规程里每个结都跟着轮响，没提一天吃多少药。'],
    ],correct:0,then:'martaBack',
  },
  pressTest:{
    act:2,title:'谁付了纸钱',image:'agatha',voice:'阿佳莎',
    line:'「我们贴出去的名单，纸钱都是乡亲凑的。你先拿出别的说法来。」',
    ask:'找出同一笔纸款在卖纸人和出票人手里的两联。',
    pool:['bill','visit','roller','paper','payer','brassPan'],answer:['paper','payer'],
    help:'金额相同也可能是巧合。两份记录得有相同的票号和商号。',
    options:[
      ['春鲱纸行自己捐的纸','纸行卖出了货，销账联上另有人代付。'],
      ['阿佳莎用这笔钱买了药','这两张单子只对应印铺的纸，无法证明她买过药。'],
      ['商会通过慈善柜替印铺结了账','桦九，十八银克朗。两张纸叠在一起，半枚铜印扣成了一整艘船。'],
    ],correct:2,then:'pressBack',
  },
  courtTest:{
    act:2,title:'没有姓名的收款人',image:'fabian',voice:'法比安',
    line:'「药费确实送进了铜塔。那儿住着两百来号人，你说的是哪一位？」',
    ask:'把药款的去处和能提取它的人联系起来。',
    pool:['owner','paper','satchel','payer','relief','visit'],answer:['relief','owner'],
    help:'认准同一个私人账户。送信的地址至多只能证明它到了哪一层。',
    options:[
      ['法比安签字，钱一定归他','签作见证和拥有一笔存款是两件事。请再读一遍提款条件。'],
      ['柯德里克的私户收了药款','丁十七。会长让整座城替他把钱送进了自己的抽屉。'],
      ['钱拿去替寻人名单付了纸钱','纸款票号是桦九，这本药册记录的是另一个户头。'],
    ],correct:1,then:'courtBack',
  },
  lotTest:{
    act:2,title:'笑声的年纪',image:'felix',voice:'菲利克斯',
    line:'「四百年前的笑声，诸位。知道四百年前的灰港一间屋子值多少钱吗？」',
    ask:'用笑声里同时录下的一件事，找到它最早可能发生的日期。',
    pool:['invite','caseBlue','draft','laugh','launch','payer'],answer:['laugh','launch'],
    help:'笑声里有人喊了一条船的名字。谁把那条船第一次下水的日期带进了拍卖厅？',
    options:[
      ['笑声只能录在上月初八或以后','这个名字头一次挂上船舷时，还有几颗铆钉没砸实。'],
      ['声音来自费恩夫人','诊疗号只在样筒上。现在听到的这一段，没有留下说话人的名字。'],
      ['船和笑声都能传四百年','即使木头能撑那么久，这个船名也要到上月才有人用。'],
    ],correct:0,then:'lotBack',
  },
  flowTest:{
    act:3,title:'逆流',image:'races',voice:'你',
    line:'「钥匙只能开门。真想把话传上去，得找一条朝外走的路。」',
    ask:'用实测水流和配管去向，确定哪条管子能向地面送信。',
    pool:['valves','seat','horn','reverse','book','cutter'],answer:['valves','reverse'],
    help:'闸口的水流先告诉你管子的刻纹。再到手轮旁找刻纹和街道的对应。',
    options:[
      ['双横纹，议会报时钟','钟是用来收听的。两枚顺流的木屑中，有一枚进了这根管子。'],
      ['三横纹，铜塔的书房','三道纹的管道仍在吸水。往那里说话，脚下的人会听见。'],
      ['单横纹，低潮街','水往上吐，纸船也能回家。那条单独的横纹正对着诊所。'],
    ],correct:2,then:'behindGate',
  },
  worksTest:{
    act:2,title:'自鸣的钟',image:'ringer',voice:'守钟人',
    line:'「他们不肯修钟，却把我的钟绳换成了崭新的一根。」',
    ask:'怎么证明今早的声音可以绕过钟舌传到街上？',
    pool:['layout','cutter','pipeset','hanger','shard','draft'],answer:['hanger','layout'],
    help:'先排除敲钟的可能，再找出绳子现在牵动的东西。',
    options:[
      ['守钟人天亮时把钟舌装了回去','吊耳的销子已经锈死，鸟窝也没有挪过。'],
      ['有人在下面拿锤子敲钟','扩音口从诊所接入，图上找不到另一只钟。'],
      ['钟绳开启铜管，放出了别处的声音','轻轻一扯，诊所的咳嗽声从窗口飞了出去。'],
    ],correct:2,then:'worksBack',
  },
  mountTest:{
    act:2,title:'最后一栏',image:'borin',voice:'博林',
    line:'「欠我钱的人写个数就行。换了向我借东西的人，我还得让他带谁来？」',
    ask:'拿出旧表的原模，再拿出一份确实填写过的同式凭据。',
    pool:['brass','coffer','rubbing','matrix','key','visit'],answer:['matrix','rubbing'],
    help:'你的借据只见空白。拿一张已经履行的旧收条，放在铸出凹槽的石头边。',
    options:[
      ['归还之前需有领受者的同意','拓印的手指正落进最后一栏。灰港那张还没等到愿意按下去的人。'],
      ['只有欠债的人能按印','小姑娘是领回外套的人，去打仗的是她哥哥。'],
      ['守井人有权替人按印','伊芙琳只是保管旧拓片的人，背面没有她的手印。'],
    ],correct:0,then:'oldMark',
  },
  flatTest:{
    act:2,title:'晚饭以前',image:'mother',voice:'费恩夫人',
    line:'「昨天给我摆碗的那个人，你能帮我把人找回来吗？我有件东西要还。」',
    ask:'旁人也进得了厨房。找出能将留在桌上的痕迹与一个名字对上的两件物证。',
    pool:['thread','bowls','slip','cutter','line','voiceWax'],answer:['bowls','voiceWax'],
    help:'面粉能留住一个人的手形。留声机旁，也有同一只手留下的记号。',
    options:[
      ['是那个抱着录音筒的小姑娘','她的手能托起录音筒，可你没有她的掌印。'],
      ['是卢多悄悄回来过','记得家里的东西放在哪里，未必住在这个家里。'],
      ['是护士玛妲来送晚饭','拢起来的小指，掌边一道月牙。你在两张纸上分别描过它们，叠在了一起。'],
    ],correct:2,then:'meal',
  },
  ledgerTest:{
    act:2,title:'七的单位',image:'GH-E1',voice:'你',
    line:'「这么多张表。费恩夫人的那一行，为什么偏偏是七？」',
    ask:'用她一直戴在身上的东西，核对商会记在她名下的收取量。',
    pool:['visit','brassPan','seat','line','paper','book'],answer:['book','line'],
    help:'七号箱、计数轮都出现过七。找写有她姓名的账页，和她亲手指给你看的东西。',
    options:[
      ['七袋麦种折抵了药费','她手腕上的七个结在仓库出货前就系上了。'],
      ['她的七段记忆被当成了货物','纸上的一个七，红线上的七个结。费恩夫人用一个钟头付清了一笔从未听过的货款。'],
      ['她卖了七张挂号牌','挂号存根上只有一张牌。'],
    ],correct:1,then:'marginNote',
  },
  chainTest:{
    act:3,title:'当夜的证词',image:'GH-06',voice:'你',ordered:true,
    line:'「明天他们会说，我只讲了一个好听的故事。」',
    ask:'把三份原始记录排成证据链。她何时进门、谁记下收取量、井里给出了什么？',
    pool:['echo','cutter','visit','shard','book','payer'],answer:['visit','book','echo'],
    help:'先找有出入戳的那一张，再看按人名计量的账。最后放上刚才亲手封存的声音。',
    options:[
      ['诊所取走记忆，商会借潮井预知行情','进门的时刻、计量的单位、被叫出的收信人。三件事终于落在同一张桌上。'],
      ['费恩夫人自愿把预言出售给会长','同意看病，不能代替同意别人拿走她的一生。'],
      ['潮井保证每一句预言都会应验','账上还有一成算错的生意，错的那些也有人付过钱。'],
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
