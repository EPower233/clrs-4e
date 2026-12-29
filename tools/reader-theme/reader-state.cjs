'use strict'
// Reproduce old data in a throw-away profile. Do not read a user's storage
// or replace their clipboard. Capture the exact payload passed to writeText.
const assert=require('node:assert/strict')
const fs=require('node:fs')
module.exports=async function verifyState({browser,base,open,visible,measure,engine}){
 const context=await browser.newContext({viewport:{width:1440,height:920},colorScheme:'light',locale:'zh-CN'})
 const old={sid:'clrs-2-1',i:46,label:'2.1-2',note:'legacy CLRS note',updated:12}
 const extra={sid:'other-book',i:0,note:'unrelated note',updated:14}
 const solution={sid:'clrs-sup-3-s-2-1-2',i:0}
 const legacy={pressVersion:3,tone:'cream',marks:{'clrs-2-1:46':old,'other-book:0':extra},
  recent:{clrs:solution,other:extra},last:solution,spots:{
   clrs:{sid:old.sid,i:old.i},lecture:{sid:'clrs-sup-1-l-2-1',i:0},
   manual:{sid:'clrs-sup-2-s-2-1-2',i:0},solution,other:extra
  }}
 await context.addInitScript(data=>{
  const path=new URL('.',location.href).pathname
  const k='epower:cs-library:1'+(location.protocol==='file:'?'':':'+path)
  if(!localStorage.getItem(k)){
   localStorage.setItem(k,JSON.stringify(data))
   localStorage.setItem('epower:beam:1:clrs:'+path,'under')
  }
  Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.copyPayload=text}}})
  window.print=()=>{window.testPrint=Array.from(document.querySelectorAll('#flow img'),img=>img.complete&&img.naturalWidth>0)}
 },legacy)
 try{
  const p=await open(context,'')
  const click=async s=>p.locator(s).first().click()
  await visible(p,'.folio')
  assert.equal(await p.locator('[data-volume] [data-resume]').count(),3)
  assert.equal(await p.locator('.folio-actions .start').getAttribute('href'),'#read/'+solution.sid+'/0')
  assert.equal(await p.evaluate(()=>readerTheme.spotlight),'under')
  assert.equal(await p.evaluate(()=>document.documentElement.dataset.tone),'cream')
  const switcher='.VPSwitchAppearance:visible'
  await click(switcher)
  await p.waitForFunction(()=>document.documentElement.dataset.tone==='dark')
  await click(switcher)
  await p.waitForFunction(()=>document.documentElement.dataset.tone==='cream')
  // Re-open an old file: backup and verify a repeated import cannot duplicate a note.
  await click('.shelf-foot [data-act="marks"]')
  await visible(p,'.mark-list a')
  const download=p.waitForEvent('download')
  await click('[data-act="backup"]')
  const file=await download,backup=fs.readFileSync(await file.path())
  assert.deepEqual(JSON.parse(backup.toString()),[old])
  await p.locator('#marksfile').setInputFiles({name:'legacy.json',mimeType:'application/json',buffer:backup})
  await p.waitForFunction(()=>document.querySelector('#hint').textContent.includes('跳过 1'))
  assert.equal(await p.locator('.mark-list a').count(),1)
  p.once('dialog',d=>d.accept())
  await click('#modal [data-act="clear-progress"]')
  await p.waitForFunction(()=>!document.querySelector('.last-read'))
  assert.equal(await p.locator('[data-volume] [data-resume]').count(),0)
  const persisted=await p.evaluate(()=>JSON.parse(localStorage.getItem(settingsName)))
  assert.equal(persisted.last,null)
  assert.deepEqual(persisted.spots,{other:extra})
  assert.deepEqual(persisted.recent,{other:extra})
  assert.deepEqual(persisted.marks,{'other-book:0':extra})
  await click('.mark-list a')
  await visible(p,'#b46 .note-line')
  assert.match(await p.locator('#b46 .note-line').innerText(),/legacy CLRS note/)
  await p.reload({waitUntil:'domcontentloaded'})
  await visible(p,'#b46 .note-line')
  assert.equal(await p.evaluate(()=>document.documentElement.dataset.tone),'cream')
  await p.emulateMedia({media:'print'})
  assert.equal(await p.locator('#b46 .note-line').isVisible(),false)
  assert.equal(await p.locator('#b47 code').first().isVisible(),true)
  if(engine==='chromium'){
   const pdf=await p.pdf({format:'A4',printBackground:true})
   assert(pdf.length>10000&&pdf.subarray(0,4).toString()==='%PDF')
  }
  await p.emulateMedia({media:'screen'})
  await click('.book-type-toggle:visible')
  await click('[data-act="print"]')
  await p.waitForFunction(()=>window.testPrint?.length&&window.testPrint.every(Boolean))
  await p.goto(base+'#read/clrs-2-3/28')
  const formula=p.locator('#b28 [data-tex]:visible').first()
  const tex=await formula.getAttribute('data-tex')
  await formula.click()
  await click('#media .detail-copy')
  assert.equal(await p.evaluate(()=>window.copyPayload),tex)
  await p.keyboard.press('Escape')
  await p.setViewportSize({width:320,height:800})
  await p.goto(base+'#read/clrs-33-1/10')
  await visible(p,'#b10 img')
  await click('.book-type-toggle:visible')
  await click('[data-act="set:mode:bi"]')
  await p.keyboard.press('Escape')
  for(const [row,n] of [[10,12],[78,4]]){
   const box='#b'+row+' .diagram-tables'
   await click(box+' summary')
   assert.equal(await p.locator(box+' tbody tr').count(),n)
   for(const lang of ['zh','en']){
    await click(box+' [data-act="copy-tab:'+row+':'+lang+'"]')
    const text=await p.evaluate(()=>window.copyPayload)
    assert.equal(text.split('\n').filter(line=>line.startsWith('| (')).length,n)
    assert(text.includes(lang==='zh'?'分图':'Panel'))
   }
   await click(box+' [data-act="view-table"]')
   assert.equal(await p.locator('#media tbody tr').count(),n)
   await p.keyboard.press('Escape')
   assert.deepEqual(await measure(p),{width:0,errors:0})
  }
  // Switching languages and toggling wraps must preserve every original
  // line and its whitespace, including code that contains inline KaTeX.
  for(const [id,i] of [['clrs-2-1',9],['clrs-sup-1-l-23-2',26],['clrs-sup-1-l-32-3',24]]){
   await p.goto(base+'#read/'+id+'/'+i)
   const row=p.locator('#b'+i),pre=row.locator('pre')
   await pre.waitFor()
   const copy=async(wrapped,lang)=>{
    await row.locator('[data-act="copy:'+i+'"]').click()
    const result=await pre.evaluate((el,lang)=>{
     const b=blocks[Number(el.closest('.row').dataset.i)]
     const source=lang==='en'?b.e:b.z||b.e
     const raw=document.createElement('code')
     raw.innerHTML=source
     return {
      extra:el.scrollWidth-el.clientWidth,lang:el.lang,lines:source.split('\n').length,
      rendered:el.querySelectorAll('.code-line').length,
      copy:window.copyPayload,original:readableCode(raw)
     }
    },lang)
    assert.equal(result.lang,lang)
    assert.equal(result.lines,result.rendered)
    assert.equal(result.copy,result.original)
    if(wrapped)assert(result.extra<3,'Code overflow at '+id+' '+lang)
    if(i===26)assert(result.copy.includes('\\min\\left'))
    if(i===24)assert(result.copy.includes('\\left(d(t_s-T[s+1]h)+T[s+m+1]\\right)\\bmod q'))
   }
   await copy(true,'zh-Hans')
   await row.locator('.code-switch').click()
   await copy(true,'en')
   await row.locator('[data-act="wrap:'+i+'"]').click()
   await copy(false,'en')
   await row.locator('[data-act="wrap:'+i+'"]').click()
   await copy(true,'en')
  }
  // Matrix-chain multiplication must retain all six dimension columns.
  await p.goto(base+'#read/clrs-14-2/44')
  await visible(p,'#b44 table')
  for(const mode of ['zh','en','bi']){
   await click('.book-type-toggle:visible')
   await click('[data-act="set:mode:'+mode+'"]')
   await p.keyboard.press('Escape')
   const view=p.locator('#b44 .table-view:visible').first()
   await view.waitFor()
   const restored=await view.evaluate(node=>({
    width:node.scrollWidth-node.clientWidth,
    dims:Array.from(bookTables.fullCopy(node).querySelectorAll('tbody td')).slice(1).map(el=>el.textContent.trim())
   }))
   assert(restored.width<3,'Matrix dimension table overflow at '+mode)
   assert.equal(restored.dims.length,6)
   assert(restored.dims[0].includes('30')&&restored.dims[5].includes('25'))
  }
  // Old links and notes saved against the continuation must both resolve
  // to the full formula while keeping the original note slot editable.
  for(const book of [2,3]){
   const id='clrs-sup-'+book+'-s-2-1-2'
   const item={sid:id,i:1,note:'merged note '+book,label:'SUM-ARRAY',updated:14}
   await click('.book-mark-toggle:visible')
   await p.locator('#marksfile').setInputFiles({name:'alias.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify([item]))})
   const link=p.locator('.mark-list a[href="#read/'+id+'/1"]')
   await link.click()
   await visible(p,'#b0.focus-row:has(> #b1.block-anchor[data-target="0"]) .katex')
   const note=p.locator('#b0 > .note-line[data-act="mark:1"]')
   await note.click()
   assert.equal(await p.locator('#memo').inputValue(),item.note)
   assert.match(await p.locator('#modal .quote-note').innerText(),/循环不变式|Loop invariant/i)
   await p.locator('#memo').fill(item.note+' edited')
   await click('#modal [data-act="store:1"]')
   await p.reload({waitUntil:'domcontentloaded'})
   await note.waitFor()
   assert.equal((await note.innerText()).trim(),item.note+' edited')
  }
  console.log('Legacy records, merged anchors and notes, four volume positions, safe print, TeX and data tables OK')
 }finally{await context.close()}
 const denied=await browser.newContext({viewport:{width:390,height:844}})
 try{
  await denied.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Disabled','SecurityError')}}))
  const p=await open(denied,'#read/clrs-2-1/46')
  await visible(p,'#b46')
  await p.keyboard.press('m')
  await p.locator('#memo').fill('Temporary note')
  await p.locator('.note-box .primary').click()
  await visible(p,'.note-line')
  assert.equal(await p.evaluate(()=>notes.temporary),true)
  await p.locator('.book-mark-toggle:visible').first().click()
  await visible(p,'.record-warning')
  assert.equal(await p.locator('.mark-list a').count(),1)
  console.log('Unavailable browser storage degrades to temporary notes OK')
 }finally{await denied.close()}
}
