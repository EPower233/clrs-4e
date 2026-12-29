'use strict'
// Audit the actual file: edition in a single temporary Chromium tab.
// One JSON line per route/language makes partial runs easy to compare.
const {chromium}=require('playwright')
const fs=require('node:fs'),path=require('node:path')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
const root=path.resolve(__dirname,'../..')
const book=path.join(root,'书库')
const raw=fs.readFileSync(path.join(book,'shelf.js'),'utf8')
const {routes}=JSON.parse(raw.slice(raw.indexOf('{'),raw.lastIndexOf('}')+1))
const [kind='reader',widthText='320',languages=kind==='static'?'zh,en':'bi',...ids]=process.argv.slice(2)
assert(['reader','static'].includes(kind))
const width=Number(widthText),langs=languages.split(',')
assert(Number.isInteger(width)&&width>=300&&langs.every(l=>['zh','en'].includes(l)||(kind==='reader'&&l==='bi')))
const selected=routes.filter(s=>!ids.length||ids.includes(s.id))
assert(selected.length&&(!ids.length||selected.length===new Set(ids).size),'Unknown route')
function measure(){
 const html=document.documentElement
 const over=[],local=[],broken=[]
 const nodes=document.querySelectorAll('#flow .row, #flow .cell, #flow .display, #flow .inline, #flow .katex-display, #flow .table-view, #flow .cfp, #flow .eq-pan, #flow .diagram-tables, #flow .scroll, #flow .statement, #flow .code-line, #flow .tex, #flow .production.steps')
 for(const node of nodes){
  const extra=node.scrollWidth-node.clientWidth
  if(!node.clientWidth||extra<3)continue
  const style=getComputedStyle(node),row=node.closest('.row')
  const item=[row?.id,node.classList[0],extra,row?.classList[1]]
  if(['auto','scroll'].includes(style.overflowX))local.push(item)
  else if(node.matches('.row,.cell,.statement,.code-line')||node.closest('.tex-display')?.scrollWidth<=node.clientWidth)over.push(item)
 }
 for(const img of document.querySelectorAll('#flow img')){
  if(!img.complete||!img.naturalWidth)broken.push(img.getAttribute('src'))
 }
 return {
  overflow:Math.max(0,html.scrollWidth-html.clientWidth),
  errors:document.querySelectorAll('.katex-error,[data-narrow-error]').length,
  rows:document.querySelectorAll('#flow [id^="b"]').length,
  tables:document.querySelectorAll('#flow table').length,
  listings:document.querySelectorAll('#flow .k-code pre').length,
  lines:document.querySelectorAll('#flow .k-code pre .code-line').length,
  over,local,broken
 }
}
async function main(){
 const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
 const start=Date.now(),errors=[]
 const count={pages:0,overflow:0,mathErrors:0,broken:0,local:0,over:0}
 try{
  const p=await browser.newPage({viewport:{width,height:850},locale:'zh-CN',colorScheme:'light',reducedMotion:'reduce',javaScriptEnabled:kind==='reader'})
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(15000)
  if(kind==='reader'){
   await p.goto(pathToFileURL(path.join(root,'双语书架.html')).href)
   await p.locator('.folio').waitFor()
  }
  for(const lang of langs){
   if(kind==='reader')await p.evaluate(mode=>{if(opts.mode!==mode)act('mode:'+mode)},lang)
   for(const s of selected){
    const file=kind==='reader'?path.join(book,'sections',s.id+'.js'):path.join(book,'静态',lang,s.id+'.html')
    const mtime=fs.statSync(file).mtimeMs
    if(kind==='reader'){
     await p.evaluate(id=>{location.hash='#read/'+id},s.id)
     await p.waitForFunction(id=>current?.id===id&&ready&&document.getElementById('flow')?.dataset.section===id,s.id)
    }else await p.goto(pathToFileURL(file).href)
    await p.evaluate(async js=>{
     await Promise.all(Array.from(document.querySelectorAll('#flow img'),img=>{
      img.loading='eager'
      return img.decode().catch(()=>{})
     }))
     await document.fonts.ready
     if(js){
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
     }
    },kind==='reader')
    const stats=await p.evaluate(measure)
    const data={kind,width,lang,id:s.id,mtime,...stats}
    console.log(JSON.stringify(data))
    assert.equal(stats.rows,s.n,s.id)
    count.pages++
    count.overflow+=Number(stats.overflow>1)
    count.mathErrors+=stats.errors
    count.broken+=stats.broken.length
    count.over+=stats.over.length
    count.local+=stats.local.length
    if(count.pages%100===0)console.error(count.pages,'pages',Math.round((Date.now()-start)/1000)+'s')
   }
  }
  console.error(JSON.stringify({...count,errors,duration:(Date.now()-start)/1000}))
  if(count.overflow||count.mathErrors||count.broken||count.over||errors.length)process.exitCode=1
 }finally{await browser.close()}
}
main().catch(error=>{console.error(error);process.exitCode=1})
