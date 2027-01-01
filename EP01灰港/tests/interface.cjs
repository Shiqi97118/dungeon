// Optional browser regression after npm run build. Run with Playwright and Chrome installed.
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const { chromium } = require('playwright')

async function verify() {
  const { plans, playRoute } = await import('./routes.mjs')
  const { storageKey: publishedKey, emptyShelf, record, rewind, scene, proceed } = await import('../src/theatre/state.ts')
  const candidate=process.env.EP_TEST_FILE
  const storageKey=candidate ? 'iselan.ep01.candidate.run' : publishedKey
  const url = pathToFileURL(candidate || process.argv[2] || 'dist/EP01灰港.html').href
  const story = playRoute(plans.deal)
  const browser = await chromium.launch({ channel: 'chrome' })
  const failures = []
  try {
    const page = await browser.newPage({
      viewport: { width:390, height:844 }, hasTouch:true, isMobile:true, offline:true, reducedMotion:'reduce',
    })
    page.setDefaultTimeout(5000)
    page.on('pageerror', e=>failures.push(e.message))
    page.on('request', r=>{ if (/^https?:/.test(r.url())) failures.push('Unexpected network request') })
    const tap = selector=>page.locator(selector).tap()
    const run = ()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)).run,storageKey)
    async function open(id, board=false) {
      const at=story.path.indexOf(id)
      assert.ok(at>=0,id)
      const state=rewind(story,at)
      state.page=scene(state).pages.length-1
      const shelf=record({...emptyShelf(), muted:true},board ? proceed(state) : state)
      await page.evaluate(([key,value])=>localStorage.setItem(key,JSON.stringify(value)),[storageKey,shelf])
      await page.reload()
      await tap('.start')
    }
    async function checkTargets(selector) {
      const targets=await page.locator(selector).evaluateAll(list=>list.map(button=>{
        const r=button.getBoundingClientRect()
        const inside=r.left>=0 && r.top>=0 && r.right<=innerWidth && r.bottom<=innerHeight
        return inside && r.width>=43.95 && r.height>=43.95 &&
          button.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
      }))
      assert.ok(targets.length>0 && targets.every(Boolean),selector)
    }

    await page.goto(url)
    await tap('.start')
    await tap('.advance')
    const saved=await run()
    const fontSize=()=>page.locator('.line p').evaluate(el=>parseFloat(getComputedStyle(el).fontSize))
    const normal=await fontSize()
    await tap('.menu-btn')
    await tap('[data-action="display"]')
    await tap('.tabs button:last-child')
    await page.getByRole('switch',{name:'降低透明度'}).tap()
    await tap('.close')
    await page.reload()
    await tap('.start')
    assert.deepEqual(await run(),saved)
    assert.ok(await fontSize()>normal)
    assert.equal(await page.locator('.tools').evaluate(el=>getComputedStyle(el).backdropFilter),'none')

    await open('scale')
    await tap('.magnify')
    await checkTargets('.pin')
    await tap('.progress')
    await tap('.pin-link[data-to="scale/tare"]')
    assert.equal((await run()).path.at(-1),'scale/tare')
    await open('weighTest')
    const part=page.locator('[data-exhibit=tare]')
    const short=await part.locator('small').innerText()
    await part.tap()
    assert.ok((await part.locator('small').innerText()).length>short.length)
    await part.tap()
    assert.deepEqual((await run()).inquiry.selected,[])

    await open('secondMap')
    await tap('.pin[data-to=works]')
    await tap('.pin[data-to=works]')
    assert.equal((await run()).path.at(-1),'secondMap')
    await tap('.depart')
    assert.equal((await run()).path.at(-1),'works')
    await open('secondMap')
    await page.keyboard.press('2')
    assert.equal((await run()).path.at(-1),'secondMap')
    await page.keyboard.press('Enter')
    assert.equal((await run()).path.at(-1),'auction')

    await page.setViewportSize({width:320,height:568})
    await open('lantern',true)
    await checkTargets('.lanterns button')
    for(const index of [0,3,4]) await page.locator('.lanterns button').nth(index).tap()
    assert.ok(await page.locator('.machine-content>.primary').isVisible())
    await page.setViewportSize({width:568,height:320})
    await open('dinner')
    assert.equal(await page.locator('.choices button').count(),4)
    await checkTargets('.choices button')
    assert.deepEqual(failures,[])
    console.log('Offline interface checks passed')
  } finally {
    await browser.close()
  }
}

verify().catch(e=>{console.error(e); process.exitCode=1})
