// Optional offline check after npm run rehearsal, with Playwright and Chrome installed.
const assert=require('node:assert/strict')
const { pathToFileURL }=require('node:url')
const { chromium }=require('playwright')
const url=pathToFileURL(process.argv[2] || '.asset-staging/stage01/EP01灰港·演出试玩.html').href
const key='iselan.ep01.preview.run'
const sizes=[[1280,800],[390,844],[844,390],[320,568]]

// Measure what is actually painted in the window, even halfway through a dissolve.
function inspectArt() {
  const scene=document.querySelector('.scene-art')
  const rect=scene.getBoundingClientRect()
  const frames=[]
  for(const image of scene.querySelectorAll('img')) {
    const src=image.getBoundingClientRect()
    if(!src.width || !src.height)continue
    const crop=image.parentElement.getBoundingClientRect()
    const cell=image.dataset.cell
    const left=(Math.max(crop.left,rect.left)-src.left)/src.width
    const right=(Math.min(crop.right,rect.right)-src.left)/src.width
    const top=(Math.max(crop.top,rect.top)-src.top)/src.height
    const bottom=(Math.min(crop.bottom,rect.bottom)-src.top)/src.height
    frames.push({left,right,top,bottom,cell,side:image.matches('.diptych')?Number(image.matches('.second')):-1})
  }
  return {frames,art:scene.dataset.art,insert:scene.dataset.insert,
    animations:scene.getAnimations({subtree:true}).map(a=>a.animationName)}
}
function inBounds({frames,art}) {
  assert.ok(frames.length)
  for(const {left,right,top,bottom,cell,side} of frames) {
    assert.ok(left>=-.001 && right<=1.001 && top>=-.001 && bottom<=1.001)
    if(cell!=null) {
      assert.ok(cell%2?left>.5:right<.5)
      assert.ok(cell>=2?top>.5:bottom<.5)
    } else if(side>=0) {
      assert.equal(side,Number(['model','hearth','hands'].includes(art)))
      assert.ok(side?left>=.499:right<=.501)
    }
  }
}
async function sample(browser,width,height,quiet) {
  const mobile=width!==1280
  const p=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile,offline:true,
    reducedMotion:quiet?'reduce':'no-preference'})
  const errors=[]
  p.setDefaultTimeout(6500)
  p.on('pageerror',e=>errors.push(e.message))
  p.on('request',r=>{if(!/^(blob:|data:|file:)/.test(r.url()))errors.push(r.url().slice(0,100))})
  const tap=async(q,index=0)=>{
    const el=p.locator(q).nth(index)
    await (mobile?el.tap():el.click())
  }
  const contents=()=>p.evaluate(()=>[...document.querySelectorAll('.speaker,.line p,.gain,.choices button')].map(n=>n.textContent))
  const saves=()=>p.evaluate(k=>[localStorage['iselan.ep01.v1'],localStorage['iselan.ep01.display'],localStorage[k]],key)
  const view=async()=>{
    await p.evaluate(()=>Promise.all([...document.querySelectorAll('.scene-art img')].map(i=>i.decode())))
    const art=await p.evaluate(inspectArt)
    inBounds(art)
    if(quiet)assert.deepEqual(art.animations,[])
    return art
  }
  try {
    await p.goto(url)
    await p.evaluate(()=>{
      localStorage['iselan.ep01.v1']='original'
      localStorage['iselan.ep01.display']='{"quiet":true,"size":0}'
    })
    await tap('.preview-full')
    await tap('.start')
    await tap('.advance')
    await tap('.menu-btn')
    await tap('.select-clip')
    const before=await saves()
    assert.deepEqual(before.slice(0,2),['original','{"quiet":true,"size":0}'])
    assert.equal(JSON.parse(before[2]).run.page,1)
    await tap('[data-clip="repair"]')
    const inserts=['water','laugh',undefined,'plug','home']
    for(const [i,art] of ['flat','mother','mother','model','mother'].entries()){
      const line=await contents()
      const current=await view()
      assert.equal(current.art,art)
      assert.equal(current.insert,inserts[i])
      assert.equal(await p.locator('.gain').count(),Number(i===4))
      if(!quiet && i===0) {
        assert.ok(current.animations.includes('trailing'))
        await tap('.menu-btn')
        assert.equal(await p.locator('.directed').evaluate(el=>el.getAnimations({subtree:true})
          .some(a=>a.animationName==='catchlight'&&a.playState==='paused')),true)
        if(await p.locator('.close').isVisible())await tap('.close')
        else await p.keyboard.press('Escape')
        await p.waitForSelector('dialog[open]',{state:'detached'})
      }
      await tap('.comparison button',0)
      const original=await view()
      assert.equal(original.art,art)
      assert.equal(original.insert,undefined)
      assert.equal(await p.locator('.directed').count(),0)
      assert.deepEqual(await contents(),line)
      await tap('.comparison button',1)
      assert.deepEqual(await contents(),line)
      if(i===3) {
        assert.equal((await view()).frames.length,quiet?1:2)
        if(!quiet && width===390) {
          await p.waitForFunction(()=>Number(getComputedStyle(document.querySelector('.recollection')).opacity)<.01)
          assert.deepEqual(await contents(),line)
        }
      }
      await tap('.advance')
    }
    assert.equal(await p.locator('.gain').count(),0)
    await tap('.comparison button',2)
    await tap('[data-clip=meal]')
    const options=await contents()
    assert.equal(await p.locator('.choices button').count(),3)
    await view()
    await tap('.comparison button',0)
    await view()
    assert.deepEqual(await contents(),options)
    await tap('.choices button',0)
    await tap('.comparison button',1)
    assert.equal((await view()).insert,'water')
    await tap('.comparison button',2)
    for(const [index,inserts] of [[0,[undefined,'ledger']],[1,['resign','collar',undefined]]]) {
      await tap('[data-clip=homeward]')
      assert.equal((await view()).insert,'ask')
      assert.equal(await p.locator('.choices button').count(),2)
      await tap('.choices button',index)
      for(const [j,insert] of inserts.entries()){
        if(j)await tap('.advance')
        assert.equal((await view()).insert,insert)
      }
      await tap('.comparison button',2)
    }
    assert.deepEqual(await saves(),before)
    await p.reload()
    await tap('.preview-full')
    await tap('.start')
    assert.equal((await view()).art,'hands')
    assert.equal(await p.locator('.comparison').count(),0)
    assert.deepEqual(await saves(),before)
    assert.deepEqual(errors,[])
    console.log(width+'×'+height,quiet?'reduced':'normal','A/B, clips, hit targets and isolated save OK')
  } finally { await p.close() }
}

async function run() {
  const browser=await chromium.launch({channel:'chrome'})
  try {
    for(const [w,h] of sizes)await Promise.all([false,true].map(q=>sample(browser,w,h,q)))
  } finally { await browser.close() }
}
run().catch(e=>{console.error(e);process.exitCode=1})
