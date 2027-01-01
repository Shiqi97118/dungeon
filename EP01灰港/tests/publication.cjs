// A real, offline browser opens the delivered HTML. No OS mail handler, share target or clipboard is used.
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const { chromium } = require('playwright')
const { version } = require('../package.json')
const candidate = process.env.EP_TEST_FILE
const target = pathToFileURL(candidate || process.argv[2] || 'dist/EP01灰港.html').href
const runKey = candidate ? 'iselan.ep01.candidate.run' : 'iselan.ep01.v1'
const destination = 'https://github.com/Shiqi97118/dungeon#readme'
const title = '[伊瑟兰·灰港][离线网页][v'+ version +'] 用户反馈'
const address = candidate ? process.env.EP_FEEDBACK_EMAIL?.trim() : undefined
if (!address) {
  const html = require('node:fs').readFileSync(new URL(target),'utf8')
  assert.ok(!/mailto:|[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(html), 'Public HTML must not contain an email link or recipient')
}
const oldKeys=['iselan.ep01.preview.run','iselan.ep01.preview.display', ...(
  candidate ? ['iselan.ep01.v1','iselan.ep01.display'] : ['iselan.ep01.candidate.run','iselan.ep01.candidate.display']
)]

async function check(browser, width, height, kind, mobile) {
  const page=await browser.newPage({viewport:{width,height},offline:true,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'})
  page.setDefaultTimeout(4500)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',r=>{if(!/^(data|file|blob):/.test(r.url()))errors.push('unexpected network')})
  await page.addInitScript(({kind,oldKeys})=>{
    for(const k of oldKeys)localStorage.setItem(k,'untouched')
    window.report={copies:[],started:[],shares:[]}
    window.canCopy=true
    window.choice=kind
    Object.defineProperty(navigator,'clipboard',{value:{
      writeText:async text=>{
        if(!window.canCopy)throw new DOMException('Denied','NotAllowedError')
        window.report.copies.push(text)
      }
    }})
    Object.defineProperty(navigator,'share',{value:kind==='unsupported'?undefined:async data=>{
      window.report.shares.push(data)
      if(window.choice==='cancel')throw new DOMException('Dismissed','AbortError')
      if(window.choice==='failure')throw new DOMException('Denied','NotAllowedError')
    }})
    Object.defineProperty(navigator,'canShare',{value:()=>window.choice!=='blocked'})
    document.addEventListener('click',e=>{
      const a=e.target.closest('a')
      if(a){e.preventDefault();window.report.started.push(a.href)}
    },true)
  },{kind,oldKeys})
  const hit=async selector=>{
    const el=typeof selector==='string'?page.locator(selector):selector
    if(mobile)await el.tap()
    else await el.click()
  }
  const btn=name=>page.getByRole('button',{name,exact:true})
  const stats=()=>page.evaluate(()=>window.report)
  const shot=async suffix=>{
    const issues=await page.evaluate(()=>{
      const nodes=document.querySelectorAll('dialog .sheet-body, dialog a, dialog textarea, dialog button,dialog .publication')
      return [...nodes].flatMap(el=>{
        const r=el.getBoundingClientRect()
        if(!r.width||!r.height)return []
        const overflow=el.scrollWidth-el.clientWidth
        if(overflow>3||r.left < -1||r.right>innerWidth+1||(el.matches('a,button')&&(r.height<43.95||r.width<43.95)))
          return [[el.className||el.tagName,overflow,r.x,r.width]]
        return []
      })
    })
    assert.deepEqual(issues,[],suffix+' '+width+'x'+height)
    if(process.env.SHOTS) await page.screenshot({path:'.asset-staging/reading01/stills/'+suffix+'-'+width+'.jpg',quality:88})
  }
  try {
    await page.goto(target)
    await hit('.menu-btn')
    await hit(btn('设置'))
    await hit(btn('大号'))
    await shot('settings')
    await hit(btn('意见反馈'))
    assert.equal(await page.locator('.panel-feedback textarea').inputValue(),'')
    assert.equal(await btn('复制反馈内容').isDisabled(),true)
    if(address) {
      assert.equal(await page.locator('a.primary').getAttribute('href'),'mailto:'+address+'?subject='+encodeURIComponent(title))
    } else {
      assert.equal(await page.locator('.feedback a').count(),0)
      assert.equal(await btn('复制邮箱').count(),0)
      assert.match(await page.locator('.feedback').innerText(),/暂未开放邮件反馈/)
    }
    await shot('feedback')
    assert.deepEqual(await stats(),{copies:[],shares:[],started:[]})
    const input='读到第七盏灯 & 第一道题？\n# 标点 + ?bcc=none %'
    await page.getByLabel('反馈内容',{exact:true}).fill(input)
    if(address)await hit(btn('复制邮箱'))
    await hit(btn('复制标题'))
    await hit(btn('复制反馈内容'))
    const copies=[title,title+'\n\n'+input]
    if(address)copies.unshift(address)
    assert.deepEqual(await stats(),{copies,shares:[],started:[]})
    if(address) {
      await hit('a.primary')
      const {started}=await stats()
      assert.equal(started.length,1)
      const draft=new URL(started[0])
      assert.equal(draft.protocol,'mailto:')
      assert.equal(draft.pathname,address)
      assert.deepEqual([...draft.searchParams],[['subject',title],['body',input.replaceAll('\n','\r\n')]])
    } else {
      assert.deepEqual((await stats()).started,[])
    }
    assert.ok(!/已发送|发送成功|已提交/.test(await page.locator('.publication').innerText()))
    await page.evaluate(()=>{window.canCopy=false})
    const manual=[['标题',title],['反馈内容',copies.at(-1)]]
    if(address)manual.unshift(['邮箱',address])
    for(const [name,text] of manual){
      await hit(btn('复制'+name))
      await page.waitForFunction(t=>document.querySelector('[aria-label=手动复制]')?.value===t,text)
      const visible=await page.locator('[aria-label=手动复制]').evaluate(el=>{
        const box=el.getBoundingClientRect()
        return box.top>=document.querySelector('.sheet-head').getBoundingClientRect().bottom-1 &&
          box.bottom<=innerHeight && el.selectionStart===0 && el.selectionEnd===el.value.length
      })
      assert.equal(visible,true,'Fallback should be visible and selected')
      await shot('manual')
    }
    await hit(btn('返回设置'))
    await hit(btn('意见反馈'))
    assert.equal(await page.getByLabel('反馈内容',{exact:true}).inputValue(),'')
    await hit(btn('返回设置'))
    await hit(btn('分享灰港'))
    await page.locator('.share-cover img').evaluate(img=>img.decode())
    await shot('share')
    assert.deepEqual((await stats()).shares,[])
    if(kind==='unsupported')assert.equal(await btn('系统分享').count(),0)
    else {
      for(const choice of ['cancel','failure','blocked','ok']){
        await page.evaluate(choice=>{window.choice=choice},choice)
        await hit(btn('系统分享'))
        const view=await page.locator('.publication').innerText()
        if(choice==='cancel')assert.match(view,/取消/)
        if(choice==='failure'||choice==='blocked')assert.match(view,/复制链接/)
        assert.doesNotMatch(view,/已发送|已分享|成功/)
      }
      const {shares}=await stats()
      assert.equal(shares.length,3)
      for(const data of shares){
        assert.equal(data.url,destination)
        assert.equal(data.title,'伊瑟兰 · EP01 灰港')
        assert.doesNotMatch(JSON.stringify(data),/feedback|file:|is[e]lan|untouched|# 标点|@|\.json|bcc=|四十六|柯德里克|七段/)
        assert.deepEqual(Object.keys(data).sort(),['text','title','url'])
      }
    }
    await hit(btn('复制链接'))
    assert.equal(await page.locator('[aria-label=手动复制]').inputValue(),destination)
    await page.evaluate(()=>{window.canCopy=true})
    await hit(btn('复制链接'))
    assert.equal((await stats()).copies.at(-1),destination)
    await hit(btn('关闭'))
    await hit('.start')
    await hit('.advance')
    const before=await page.evaluate(key=>localStorage.getItem(key),runKey)
    assert.ok(before && JSON.parse(before).run)
    await hit('.menu-btn')
    await hit(btn('设置'))
    await hit(btn('意见反馈'))
    await page.getByLabel('反馈内容',{exact:true}).fill(input)
    await page.keyboard.press('Enter')
    await page.keyboard.press('Space')
    await hit(btn('关闭'))
    await page.reload()
    await page.waitForSelector('.start')
    const storage=await page.evaluate(()=>({...localStorage}))
    assert.deepEqual(storage[runKey],before)
    assert.ok(!JSON.stringify(storage).includes('bcc='))
    for(const k of oldKeys)assert.equal(storage[k],'untouched')
    assert.deepEqual(errors,[])
    console.log(width+'×'+height+' '+kind+'; settings, subject, copy fallback, '+(address?'simulated draft':'no recipient')+', share and isolation OK')
  } finally {await page.close()}
}
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true})
  try {
    for(const [width,height,kind,mobile] of [[320,568,'unsupported',true],[390,844,'supported',true],[844,390,'supported',true],[1280,800,'supported',false]])
      await check(browser,width,height,kind,mobile)
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
