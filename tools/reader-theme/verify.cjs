// Optional end-to-end check with Playwright. Use an isolated browser profile.
// Default: local files served under the same project subpath as GitHub Pages.
'use strict'
const assert=require('node:assert/strict')
const path=require('node:path')
const fs=require('node:fs')
const http=require('node:http')
const {pathToFileURL}=require('node:url')
const engine=process.argv[2]||'chromium',mode=process.argv[3]||'local'
const playwright=require('playwright')
const repo=path.resolve(__dirname,'../..'),prefix='/clrs-4e/'
const gh='https://github.com/EPower233/clrs-4e'
const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml',
 '.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf'}
// Only the selected test asset is delayed and cacheable. Intercepting
// requests through Playwright would disable the actual browser cache.
const delayedPlates=new Map()
const server=http.createServer((req,res)=>{
 const fail=()=>{res.writeHead(404);res.end()}
 let name
 try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{return fail()}
 if(!name.startsWith(prefix))return fail()
 name=name.slice(prefix.length)||'index.html'
 const file=path.resolve(repo,name),type=mime[path.extname(file)]
 if(!type||!file.startsWith(repo+path.sep)||!(name.startsWith('书库/')||/^[^/\\]+\.html$/.test(name)))return fail()
 fs.readFile(file,async(err,body)=>{
  if(err)return fail()
  const delayed=delayedPlates.get(name)
  if(delayed){
   delayed.requests++
   await delayed.ready
   if(res.destroyed)return
  }
  res.writeHead(200,{'Content-Type':type+(type.startsWith('text/')?'; charset=utf-8':''),'Cache-Control':delayed?'private, max-age=120':'no-store'})
  res.end(body)
 })
})
async function verifyResponsivePlates(browser,open){
 for(const [section,row,stem,last,width,other] of [
  ['clrs-2-3',19,'i1698','h',390,1440],
  ['clrs-2-3',19,'i1698','h',1440,390],
  ['clrs-2-1',12,'i1622','f',600,601]
 ]){
  const size=w=>({width:w,height:870})
  const file=w=>stem+(w<=600?'-narrow':'')+'.svg'
  const context=await browser.newContext({viewport:size(width),locale:'zh-CN',reducedMotion:'reduce'})
  let release
  const delayed={requests:0,ready:new Promise(r=>release=r)}
  const name='书库/assets/merge-redraw/'+file(width)
  delayedPlates.set(name,delayed)
  try{
   const page=await open(context,'#read/'+section+'/'+row)
   const source=page.locator('#b'+row+' picture img')
   const steps=page.locator('#media .plate-steps button')
   const selected=()=>page.locator('#viewer-img').evaluate(el=>new URL(el.src).pathname.split('/').pop())
   const decoded=async expected=>{
    const image=page.locator('#viewer-img[src$="'+expected+'"]')
    await image.evaluate(el=>el.decode())
    await image.waitFor()
    assert.equal(await image.evaluate(el=>el.naturalWidth>0&&el.complete),true)
   }
   await source.click()
   const original=await source.evaluate(el=>({complete:el.complete,current:el.currentSrc.split('/').pop()}))
   const opened=await selected()
   await steps.nth(1).click()
   await decoded(stem+'-a.svg')
   await steps.nth(1).press('End')
   await decoded(stem+'-'+last+'.svg')
   assert(delayed.requests>0&&!original.complete,'Expected an outstanding picture request')
   await steps.last().press('Home')
   const restored=await selected()
   console.log('Delayed plate',width,stem,original,'open',opened,'Home',restored)
   assert.equal(restored,file(width))
   assert.equal(opened,file(width))
   release()
   await source.evaluate(el=>el.decode())
   await decoded(file(width))

   // Reopen from cache, then change orientation with a panel selected.
   const before=delayed.requests
   await page.keyboard.press('Escape')
   await source.click()
   await decoded(file(width))
   await steps.last().click()
   await decoded(stem+'-'+last+'.svg')
   await steps.last().press('Home')
   await decoded(file(width))
   assert.equal(delayed.requests,before,'A warm overview should reuse the cached response')
   await steps.last().click()
   await decoded(stem+'-'+last+'.svg')
   await page.setViewportSize(size(other))
   await decoded(stem+'-'+last+'.svg')
   await steps.last().press('Home')
   await decoded(file(other))
   await page.setViewportSize(size(width))
   await decoded(file(width))
   console.log('Cached plate and resize',width,'→',other,'→',width,'OK')
  }finally{
   release()
   delayedPlates.delete(name)
   await context.close()
  }
 }
}
async function run(){
 let base
 if(mode==='file')base=pathToFileURL(path.join(repo,'双语书架.html')).href
 else if(mode==='pages')base='https://epower233.github.io'+prefix
 else{
  assert.equal(mode,'local')
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  base='http://127.0.0.1:'+server.address().port+prefix
 }
 const browser=await playwright[engine].launch({
  ...(engine==='chromium'&&process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
 })
 const watchdog=setTimeout(()=>{console.error('Timed out at',browser.contexts().flatMap(c=>c.pages().map(p=>p.url())));browser.close()},mode==='pages'?420000:95000)
 const failures=[]
 async function open(context,url){
  const p=await context.newPage()
  p.setDefaultTimeout(mode==='pages'?75000:9500)
  p.on('pageerror',e=>failures.push(e.message))
  p.on('response',r=>{if(r.status()>=400)failures.push([r.url(),r.status()])})
  await p.goto(base+url,{waitUntil:'domcontentloaded'})
  return p
 }
 const visible=async(p,sel)=>p.locator(sel).first().waitFor()
 const measure=async p=>p.evaluate(async()=>{
  await document.fonts.ready
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
  return {width:Math.max(0,document.documentElement.scrollWidth-document.documentElement.clientWidth),errors:document.querySelectorAll('.katex-error,[data-narrow-error]').length}
 })
 try{
  console.log(engine,browser.version(),mode)
  if(mode==='local'&&!process.argv.includes('--state-only'))await verifyResponsivePlates(browser,open)
  if(process.argv.includes('--steps-only')){assert.equal(mode,'local');assert.deepEqual(failures,[]);return}
  if(mode==='local')await require('./reader-state.cjs')({browser,base,open,visible,measure,engine})
  if(process.argv.includes('--state-only')){assert.deepEqual(failures,[]);return}
  for(const width of [1440,390]){
   const ctx=await browser.newContext({viewport:{width,height:870},locale:'zh-CN',colorScheme:'light'})
   const p=await open(ctx,'')
   await visible(p,'.folio')
   const action=act=>p.locator('[data-act="'+act+'"]:visible').first().click()
   const close=async()=>{await p.keyboard.press('Escape');await p.locator('#modal').waitFor({state:'hidden'})}
   const aa=()=>p.locator('.book-type-toggle:visible').first().click()
   const github=async()=>{
    const selector='.VPNav a[href="'+gh+'"]:visible'
    if(width<768)await p.locator('.VPNavBarHamburger').click()
    const link=p.locator(selector).first()
    await link.waitFor()
    assert.equal(await link.getAttribute('target'),'_blank')
    if(width<768){
     await p.keyboard.press('Escape')
     await link.waitFor({state:'hidden'})
    }else{
     assert(await link.evaluate(e=>{
      const r=e.getBoundingClientRect()
      return [2,r.width/2,r.width-2].every(x=>e.contains(document.elementFromPoint(r.x+x,r.y+r.height/2)))
     }))
    }
   }
   await github()
   await p.locator('.guide-head button').click()
   await p.locator('#query').fill('２．１－２')
   await p.locator('#query').press('Enter')
   await visible(p,'#b46.focus-row')
   assert.equal(new URL(p.url()).hash,'#read/clrs-2-1/46')
   assert.equal(await p.locator('#b46 a[href="#read/clrs-2-1/47"]').first().innerText(),'SUM-ARRAY')
   const preview=p.locator('#b46 .answer-preview')
   await preview.click()
   await visible(p,'.preview-body .katex')
   assert(await p.locator('.answer-actions a').evaluate(a=>a.hash==='#read/clrs-sup-3-s-2-1-2/0'))
   await close()
   assert(await preview.evaluate(el=>el===document.activeElement))
   await preview.click()
   await p.locator('.answer-actions a').click()
   await visible(p,'#flow[data-section="clrs-sup-3-s-2-1-2"]')
   await p.locator('.related a[href="#read/clrs-2-1/46"]').first().click()
   await visible(p,'#b46.focus-row')
   assert.deepEqual(await measure(p),{width:0,errors:0})
   await github()
   await aa()
   await visible(p,'dialog.settings .size-step')
   await action('size:1');await action('set:face:serif');await action('set:leading:2.12')
   await close()
   await p.reload({waitUntil:'domcontentloaded'})
   await visible(p,'#b10 .part-link')
   assert.deepEqual(await p.evaluate(()=>[opts.size,opts.face,opts.leading]),[18,'serif',2.12])
   assert.equal(await p.locator('#b10 .part-link').first().evaluate(a=>a.hash),'#read/clrs-2-1/10')
   await aa()
   await visible(p,'dialog.settings[aria-label="阅读设置"]')
   assert.equal(await p.locator('dialog.settings .reading-tools,dialog.settings .mark-list').count(),0)
   await action('reset');await close()
   await p.locator('.book-mark-toggle:visible').first().click()
   await visible(p,'dialog.bookmarks .mark-list')
   assert.equal(await p.locator('dialog.bookmarks .size-step').count(),0)
   await close()
   async function guide(id){
    if(width<1280)await p.locator('.local-guide-toggle:visible').click()
    await p.locator('.guide-choice [data-list="'+id+'"]').click()
   }
   await guide('tasks')
   const task=p.locator('.task-guide input')
   await task.fill('手册 ２．１－２')
   await task.press('Enter')
   await visible(p,'#flow[data-section="clrs-sup-2-s-2-1-2"]')
   await p.locator('.related a[href="#read/clrs-2-1/46"]').first().click()
   await visible(p,'#b46.focus-row')
   await guide('plates')
   const field=p.locator('.plate-guide input:visible').first()
   await field.fill('图2.3')
   await field.press('Enter')
   await visible(p,'#b19.focus-row')
   assert.equal(new URL(p.url()).hash,'#read/clrs-2-3/19')
   const target=await p.locator('#b19').boundingBox()
   assert(target.y>40&&target.y<175)
   await p.locator('#b19 img').click()
   const steps=p.locator('#media .plate-steps button')
   assert.equal(await steps.count(),9)
   await steps.nth(1).click()
   const stepImage=async suffix=>{
    await p.locator('#viewer-img[src$="'+suffix+'"]').evaluate(el=>el.decode())
    assert.equal(await p.locator('#viewer-img').evaluate(el=>getComputedStyle(el).filter),'none')
    assert.equal(await p.locator('#media').evaluate(el=>el.scrollWidth>el.clientWidth+1),false)
   }
   await stepImage('i1698-a.svg')
   await steps.nth(1).press('End')
   await stepImage('i1698-h.svg')
   await steps.last().press('Home')
   await stepImage(width<=600?'i1698-narrow.svg':'i1698.svg')
   await p.keyboard.press('Escape')
   await p.goBack()
   await visible(p,'#flow[data-section=clrs-2-1]')
   await p.locator('#b12 img').click()
   assert.equal(await steps.count(),7)
   await steps.last().click()
   await stepImage('i1622-f.svg')
   await p.keyboard.press('Escape')
   const search=async (term,target)=>{
    await p.keyboard.press('Control+k')
    await p.locator('#query').fill(term)
    await p.locator('#query').press('Enter')
    await visible(p,'#flow[data-section="'+target.split('/')[0]+'"]')
    assert.equal(new URL(p.url()).hash,'#read/'+target)
   }
   await search('答案 ８．２－２','clrs-sup-3-s-8-2-3/0')
   const sources=await p.locator('#article>.related a[href^="#read/clrs-8-2/"]').evaluateAll(a=>a.map(x=>x.hash))
   assert.deepEqual(sources,['#read/clrs-8-2/13','#read/clrs-8-2/14'])
   await p.keyboard.press('Control+k')
   await p.locator('#query').fill('insertion sort')
   const hits=p.locator('#search-results a.hit')
   await hits.first().waitFor()
   await p.locator('#search-results[data-search-state="ready"]').waitFor()
   assert(await hits.count()>10)
   if(await p.locator('.search-more:visible').count())await p.locator('.search-more:visible').click()
   const urls=await hits.evaluateAll(links=>links.map(a=>a.hash))
   assert.equal(new Set(urls).size,urls.length)
   await close()
   await search('图9.2','clrs-9-2/22')
   // A missing or flattened figure must fail the test. Both language
   // switches should update the same plate, even in the zoom dialog.
   await aa()
   await action('set:mode:bi')
   await action('set:tone:cream')
   await close()
   const image=p.locator('#b22 img:visible')
   const checkPlate=async (img,lang)=>{
    await img.waitFor()
    await img.evaluate(el=>el.decode())
    assert((await img.getAttribute('src')).endsWith('/art4/i5407-'+lang+'.svg'))
    assert.equal(await img.evaluate(el=>getComputedStyle(el).filter),'none')
    assert(await img.evaluate(el=>el.naturalWidth>0&&el.naturalHeight>0))
   }
   await checkPlate(image,'zh')
   await p.waitForFunction(()=>document.documentElement.dataset.tone==='cream')
   const surface=await p.evaluate(()=>{
    const bg=el=>getComputedStyle(document.querySelector(el)).backgroundColor
    return [bg('body'),bg('.VPSidebar'),bg('#b22 img')]
   })
   assert.equal(surface[0],'rgb(249, 244, 232)')
   assert.equal(surface[2],'rgba(0, 0, 0, 0)')
   assert.notEqual(surface[1],'rgb(246, 246, 247)')
   await image.click()
   await visible(p,'#media[open]')
   const zoom=p.locator('#viewer-img')
   await checkPlate(zoom,'zh')
   await p.locator('#media [data-act="figure-lang:22:en"]').click()
   await checkPlate(zoom,'en')
   await action('hide-media')
   assert.equal(await p.locator('.tk-image-viewer__mask:visible,dialog[open]').count(),0)
   await checkPlate(image,'en')
   await action('figure-lang:22:zh')
   await checkPlate(image,'zh')
   await aa()
   await action('set:mode:zh')
   await action('set:tone:dark')
   await close()
   assert.equal(await image.evaluate(el=>getComputedStyle(el).colorScheme),'dark')
   await aa()
   await action('set:tone:day')
   await close()
   assert.deepEqual(await measure(p),{width:0,errors:0})

   // Exercise the real theme control and leave the pointer still during the wheel.
   if(width===1440){
    const lamp=await open(ctx,'#read/clrs-2-1/3')
    await visible(lamp,'#b3 .cn')
    await measure(lamp)
    const control=lamp.locator('#reader-theme-trigger:visible')
    await control.hover()
    await control.focus()
    await lamp.waitForTimeout(520)
    assert.equal(await control.getAttribute('aria-expanded'),'false')
    await control.click()
    const option=async label=>{
     const item=lamp.locator('label.tk-segmented-item[aria-label="'+label+'"]:visible,label.tk-segmented-item[title="'+label+'"]:visible').first()
     await item.click()
    }
    await option('开启')
    await option('置于底部')
    await lamp.keyboard.press('Escape')
    await lamp.mouse.move(800,45)
    await lamp.locator('.tk-segmented-item:visible').first().waitFor({state:'hidden'})
    const point=await lamp.locator('#b3 .cn').first().evaluate(e=>{
     const box=e.getBoundingClientRect(),line=parseFloat(getComputedStyle(e).lineHeight)
     return {x:Math.round(box.x+box.width*.4),y:Math.round(box.y+line*1.5),line}
    })
    for(const style of ['under','aside']){
     if(style==='aside'){
      await lamp.locator('.book-type-toggle:visible').first().click()
      await lamp.locator('[data-act="set:spotlight:aside"]').click()
      await lamp.keyboard.press('Escape')
     }
     const checkBand=()=>lamp.waitForFunction(({y,style})=>{
      const bands=document.querySelectorAll('[data-reader-spotlight="'+style+'"]')
      const r=bands[0]?.getBoundingClientRect()
      return bands.length===1&&r.height>8&&r.height<70&&r.top<=y&&r.bottom>=y
     },{...point,style})
     await lamp.mouse.move(point.x,point.y)
     await checkBand()
     for(const sign of [1,-1]){
      const before=await lamp.evaluate(()=>{
       const beam=document.querySelector('#reader-beam')
       const data={frames:[],recording:true}
       window.bookSamples=data
       function sample(){
        data.frames.push(beam.getBoundingClientRect().top)
        if(data.recording)requestAnimationFrame(sample)
       }
       sample()
       return [scrollY,data.frames[0]]
      })
      await lamp.mouse.wheel(0,sign*Math.round(point.line*1.68))
      await lamp.waitForFunction(({sign,before})=>(scrollY-before[0])*sign>25,{sign,before})
      await lamp.waitForTimeout(275)
      await checkBand()
      const band=await lamp.locator('#reader-beam').boundingBox()
      assert(Math.abs(band.y-before[1])>2)
      const frames=await lamp.evaluate(()=>{window.bookSamples.recording=false;return window.bookSamples.frames})
      const moving=frames.filter(y=>y>Math.min(before[1],band.y)+.15&&y<Math.max(before[1],band.y)-.15)
      assert(moving.length>0,style+' must animate through intermediate positions: '+frames)
      console.log(style,sign,'wheel',before[0],'→',await lamp.evaluate(()=>scrollY),'band',before[1],'→',band.y,'moving frames',moving.length)
     }
     await lamp.keyboard.press('Escape')
     await lamp.locator('#reader-beam').waitFor({state:'hidden'})
    }
    await lamp.close()
    await p.bringToFront()
    console.log('Spotlight follows stationary pointer after wheel OK')
   }

   // A scroll in an older tab must not discard a newly written note.
   const q=await open(ctx,'#read/clrs-2-1/5')
   await visible(q,'#b5')
   await p.bringToFront()
   await p.locator('.book-mark-toggle:visible').first().click()
   await p.locator('.mark-choices button').last().click()
   await p.locator('#memo').fill('reader check')
   await p.locator('.note-box .primary').click()
   await visible(p,'.note-line')
   const note=await p.locator('.note-line').first().getAttribute('data-act')
   await q.bringToFront()
   await q.evaluate(()=>scrollBy(0,400))
   await q.waitForTimeout(560)
   await p.bringToFront()
   await p.reload({waitUntil:'domcontentloaded'})
   await visible(p,'.note-line')
   assert.equal(await p.locator('.note-line').first().getAttribute('data-act'),note)
   await aa()
   assert.equal(await p.locator('.book-actions a').innerText(),'无脚本版')
   const downloaded=p.waitForEvent('download')
   await action('md')
   const file=await downloaded,md=fs.readFileSync(await file.path(),'utf8')
   assert.match(md,/RANDOMIZED-SELECT/)
   assert(!/reader check|file:\/\//.test(md))
   await aa()
   await p.locator('.book-actions a').click()
   await visible(p,'#flow')
   assert(decodeURI(p.url()).includes('/静态/zh/clrs-9-2.html'))
   assert.equal(await p.locator('script').count(),0)
   assert.equal(await p.locator('body').innerText().then(t=>t.includes('reader check')),false)
   assert.deepEqual(await measure(p),{width:0,errors:0})
   await p.goto(new URL('校对记录.html',base).href)
   await visible(p,'#landing')
   await p.locator('#book').selectOption('0')
   await p.locator('#q').fill('第３２１頁')
   const links=await p.locator('#results article h3 a').evaluateAll(a=>a.map(x=>x.hash))
   assert(links.includes('#read/clrs-9-2/23')&&links.includes('#read/clrs-9-2/27'))
   await p.reload()
   assert.equal(await p.locator('#book').inputValue(),'0')
   assert.equal(await p.locator('#q').inputValue(),'第３２１頁')
   await p.locator('#clear').click()
   await p.locator('#next').click()
   await p.reload()
   assert.match(await p.locator('#where').innerText(),/^第 2 /)
   assert.deepEqual(await measure(p),{width:0,errors:0})
   await ctx.close()
   console.log(width,'navigation, search, appearance, anchors, figure, notes, static page OK')
  }
  if(mode==='local'){
   // A slow font must not suppress a mode change or rewind the user.
   const slow=await browser.newContext({viewport:{width:1760,height:900},locale:'zh-CN',reducedMotion:'reduce'})
   let releaseData,releaseFonts,fonts=0
   const data=new Promise(r=>releaseData=r),gate=new Promise(r=>releaseFonts=r)
   await slow.route('**/*',async request=>{
    if(request.request().url().endsWith('/clrs-9-2.js'))await data
    if(request.request().resourceType()==='font'){fonts++;await gate}
    await request.continue()
   })
   try{
    const p=await open(slow,'#read/clrs-9-2/22')
    const change=lang=>p.locator('.bilingual-btn[data-act="mode:'+lang+'"]:visible').first().click()
    await change('en')
    releaseData()
    await visible(p,'#b22 img[src$="i5407-en.svg"]')
    assert.match(await p.title(),/selection|expected/i)
    await change('bi')
    await visible(p,'#b22 .figure-language')
    await p.locator('#b22 [data-act="figure-lang:22:en"]').click()
    await visible(p,'#b22 img[src$="i5407-en.svg"]')
    assert(fonts>0)
    assert.equal(await p.evaluate(()=>document.fonts.status),'loading')
    await p.evaluate(()=>{location.hash='#read/clrs-9-2/3'})
    await visible(p,'#b3.focus-row')
    await p.evaluate(()=>document.querySelector('#b8').scrollIntoView({block:'start',behavior:'instant'}))
    await p.waitForFunction(()=>lastBlock===8)
    const anchor=p.locator('#b8'),y=(await anchor.boundingBox()).y
    releaseFonts()
    await measure(p)
    assert(Math.abs((await anchor.boundingBox()).y-y)<8)
    assert.equal(await p.evaluate(()=>lastBlock),8)
    console.log('Slow chapter, font fallback, language and reading position OK')
   }finally{
    releaseData();releaseFonts()
    await slow.close()
   }
  }
  const ctx=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:800}})
  const page=await open(ctx,'')
  await page.locator('#reader-help > p a').click()
  await page.locator('a[href="zh/clrs-2-2.html"]').first().click()
  await visible(page,'.k-math .katex:visible')
  assert.equal(await page.locator('script').count(),0)
  const plain=await page.evaluate(()=>[
   document.documentElement.scrollWidth<=document.documentElement.clientWidth,
   document.querySelectorAll('.katex-error').length
  ])
  assert.deepEqual(plain,[true,0])
  await page.goto(new URL('书库/静态/zh/clrs-2-1.html#b46',base).href)
  await page.locator('#b46 a[href^="clrs-sup-3"]').click()
  await page.locator('.resources a[href="clrs-2-1.html#b46"]').click()
  await page.locator('#b46 a.pair').click()
  assert(decodeURI(page.url()).endsWith('/静态/en/clrs-2-1.html#b46'))
  for(const book of [2,3]){
   const file='clrs-sup-'+book+'-s-2-1-2.html'
   await page.goto(new URL('书库/静态/zh/'+file+'#b1',base).href)
   await visible(page,'#b0:has(> #b1:target) .katex')
   await page.locator('#b0 a.pair').click()
   assert(decodeURI(page.url()).endsWith('/静态/en/'+file+'#b0'))
  }
  await page.goto(new URL('校对记录.html',base).href)
  await visible(page,'#fallback a')
  assert.equal(await page.locator('#landing').isVisible(),false)
  await ctx.close()
  assert.deepEqual(failures,[])
  console.log('320 no-script catalogue and KaTeX OK')
 }finally{
  clearTimeout(watchdog)
  if(failures.length)console.error(failures.slice(0,6))
  await browser.close()
 }
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close())
