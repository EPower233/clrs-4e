// Run without --write to check the bilingual manuscript and search index.
// One local page uses the reader's own export and section order. Do not
// regenerate from rendered MathML or the narrow version of a table.
'use strict'
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const fs=require('node:fs'),path=require('node:path')
const assert=require('node:assert/strict')
const repo=path.resolve(__dirname,'../..')
const library=path.join(repo,'书库')
const write=process.argv.includes('--write')
const read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
async function main(){
 const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
 try{
  const p=await browser.newPage()
  const errors=[],result=[],batch=[]
  let listings=0,lines=0,embedded=0
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(pathToFileURL(path.join(repo,'双语书架.html')).href)
  await p.locator('.folio').waitFor({timeout:12000})
  const routes=await p.evaluate(()=>Array.from(table.values(),s=>[s.id,s.n]))
  const ids=routes.map(([id])=>id),tocFile=path.join(library,'文稿','目录.md')
  const toc=read(tocFile),files=new Map([[tocFile,0]])
  for(const [id,n] of routes)for(const lang of ['zh','en'])files.set(path.join(library,'文稿',lang,id+'.md'),n)
  let references=0,anchors=0
  const assets=new Set()
  function validateLinks(file,doc){
   for(const [,href] of doc.matchAll(/(?:\]\(|(?:src|href)=")([^\s()"]+\.(?:md|html|jpg|jpeg|svg|webp|png)(?:#[^"\s)]*)?)[)"]/gi)){
    if(/^https?:\/\//i.test(href))continue
    const [name,hash]=href.split('#'),target=path.resolve(path.dirname(file),decodeURIComponent(name))
    const message=path.relative(repo,file)+' → '+href
    assert(target.startsWith(repo+path.sep),message)
    if(name.endsWith('.md')){
     assert(files.has(target),message)
     if(hash){
      assert(/^b\d+$/.test(hash)&&Number(hash.slice(1))<files.get(target),message)
      anchors++
     }
    }else if(!write||!name.endsWith('.html')){
     assert(fs.existsSync(target),message)
     if(!name.endsWith('.html'))assets.add(target)
    }
    references++
   }
  }
  validateLinks(tocFile,toc)
  for(const id of ids)for(const lang of ['zh','en'])assert(toc.includes('('+lang+'/'+id+'.md)'),id+' missing from manuscript catalogue')
  for(let i=0;i<ids.length;i+=12){
   const docs=await p.evaluate(async ids=>{
    const items=[]
    for(const id of ids){
     const s=table.get(id),rows=await fetchSection(id)
     const index=searchRows(rows)
     let listings=0,lines=0,embedded=0
     for(const row of rows){
      if(row.k!=='code')continue
      for(const source of [row.e,row.z].filter(Boolean)){
       const plain=document.createElement('code'),wrapped=document.createElement('code')
       plain.innerHTML=source
       wrapped.innerHTML=codeLines(source)
       const n=source.split('\n').length
       if(plain.textContent!==wrapped.textContent||readableCode(plain)!==readableCode(wrapped)||
          wrapped.querySelectorAll('.code-line').length!==n||
          plain.querySelectorAll('.ln').length!==wrapped.querySelectorAll('.ln').length)
        throw Error(id+': code layout changed the listing')
       const tex=wrapped.querySelectorAll('[data-tex]')
       if(tex.length){
        const text=readableCode(plain)
        for(const item of tex)if(!text.includes(item.dataset.tex))throw Error(id+': missing formula in code')
        renderTypography(wrapped)
        if(text!==readableCode(wrapped))throw Error(id+': copied rendered formula differs')
        embedded++
       }
       listings++
       lines+=n
      }
     }
     items.push({id,index,listings,lines,embedded,order:readingOrder(s,rows),n:s.n,
      zh:mdDocument(s,rows,'zh',true),en:mdDocument(s,rows,'en',true)})
    }
    return items
   },ids.slice(i,i+12))
   for(const doc of docs){
    const {id,index,order,n,zh,en}=doc
    listings+=doc.listings
    lines+=doc.lines
    embedded+=doc.embedded
    assert.equal(index.length,n,id)
    assert.deepEqual(order.slice().sort((a,b)=>a-b),Array.from({length:n},(_,i)=>i),id)
    result.push([id,index])
    for(const [lang,doc] of Object.entries({zh,en})){
     const file=path.join(library,'文稿',lang,id+'.md')
     assert.deepEqual([...doc.matchAll(/<a id="b(\d+)"><\/a>/g)].map(m=>Number(m[1])),order,id)
     assert(!/file:\/\/|\/original\/|\/references\/|#source\//.test(doc),id)
     validateLinks(file,doc)
     if(!fs.existsSync(file)||read(file)!==doc)batch.push([file,doc])
    }
   }
  }
  assert.deepEqual(errors,[])
  const search=path.join(library,'search','clrs.js')
  const data='Reader.index("clrs",'+JSON.stringify(result)+');'
  if(!fs.existsSync(search)||read(search)!==data)batch.push([search,data])
  console.log(references,'local references,',anchors,'paragraph links,',assets.size,'unique images')
  console.log(listings,'listings,',lines,'lines,',embedded,'with embedded formulas')
  console.log(ids.length*2,'documents,',result.reduce((sum,[,rows])=>sum+rows.length,0),'search entries,',batch.length,'files to update')
  if(batch.length&&!write)throw Error('Run npm run sync. First outdated files: '+batch.slice(0,8).map(([file])=>path.relative(repo,file)).join(', '))
  for(const [file,doc] of batch)fs.writeFileSync(file,doc)
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
