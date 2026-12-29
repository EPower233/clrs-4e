'use strict';
// Narrow layouts for the specific grids in this edition. The keys are
// section, block, number of rows and number of columns. A revised grid
// keeps its original layout until its reading order has been reviewed.
(function(){
 const layouts={
  '1-problems:2:9x8':['index',[4,3],[3,2,2],[2,2,2,1]],
  '3-2:75:5x5':['logic'],
  '3-problems:14:5x6':['growth'],
  'part-ii:21:8x3':['costs',[1,1]],
  '9-2:4:7x16':['index',[8,7],[5,5,5]],
  '9-2:4:7x6':['labels',[3,2]],
  '9-problems:16:3x8':['index',[4,3]],
  '10-problems:2:8x5':['blanks',[2,2],[1,1,1,1]],
  '14-1:60:3x12':['index',[6,5]],
  '14-2:44:2x7':['index',[3,3],[2,2,2],[1,1,1,1,1,1]],
  '14-5:47:3x9':['index',[4,4],[3,3,2]],
  '15-3:3:4x7':['words',[3,3],[2,2,2]],
  '16-1:18:18x10':['bits'],
  '19-1:10:9x2':['sets'],
  '27-2:7:5x6':['search',[2,3],[1,2,2]],
  '31-6:3:2x14':['period',[6,7],[3,3,3,4]],
  '31-6:5:2x14':['period',[6,7],[3,3,3,4]],
  '32-5:57:4x26':['index',[13,12],[9,8,8],[7,6,6,6]],
  '32-problems:20:6x13':['tokens',[6,6],[3,3,3,3],[2,2,2,2,2,2]],
  '32-problems:29:3x20':['index',[9,10],[6,6,7]],
  'l-10-2:57:3x13':['queue',[6,6],[4,4,4]],
  'l-15-4:4:4x7':['words',[3,3],[2,2,2]],
  'l-16-4:22:5x4':['amortized'],
  'l-16-5:43:6x9':['credit'],
  'l-30-2:44:3x4':['arrows'],
  'l-32-4:20:4x15':['state',[7,7],[5,5,4],[4,4,3,3]],
  's-3-2:0:7x8':['relations'],
  's-14-5-2:3:9x9':['intervals'],
  's-15-4-2:1:7x14':['cache',[6,7],[3,3,3,4]],
  's-16-2-2:6:12x4':['ledger',[2,1]],
  's-19-1:4:10x14':['extraction',[7,6],[4,3,3,3],[3,2,2,3,3],[3,2,2,2,2,2]],
  's-20-4-1:1:3x15':['index',[7,7]]
 }
 const panels='.table-panels'
 const originals=new WeakMap()
 function restore(root){
  for(const group of root.querySelectorAll(panels)){
   const source=originals.get(group)
   if(source)group.replaceWith(source)
  }
  for(const grid of root.querySelectorAll('.table-view table[data-layout]'))delete grid.dataset.layout
 }
 function fullCopy(view){
  const copy=view.cloneNode(true),groups=view.querySelectorAll(panels)
  copy.querySelectorAll(panels).forEach((panel,i)=>{
   const source=originals.get(groups[i])
   if(source)panel.replaceWith(source.cloneNode(true))
  })
  for(const grid of copy.querySelectorAll('[data-layout]'))delete grid.dataset.layout
  return copy
 }
 function fits(grid,width){
  if(Math.max(grid.offsetWidth,grid.scrollWidth)>width+1)return false
  return ![...grid.querySelectorAll('td,th')].some(c=>c.clientWidth&&c.scrollWidth>c.clientWidth+1)
 }
 function panel(source,parts,width){
  const group=document.createElement('div')
  group.className='table-panels'
  group.append(...parts)
  source.replaceWith(group)
  if(parts.every(grid=>fits(grid,width))){
   originals.set(group,source)
   return true
  }
  group.replaceWith(source)
  return false
 }
 function bands(source,sizes,width){
  const rows=[...source.rows],n=rows[0].cells.length
  if(source.querySelector('[colspan],[rowspan],[id],table')||
     sizes.reduce((s,t)=>s+t,1)!==n||rows.some(row=>row.cells.length!==n))return false
  let first=1
  const parts=sizes.map(length=>{
   const grid=source.cloneNode(true)
   grid.dataset.columns=first+'-'+(first+length-1)
   // Repeat the complete stub (both languages and any KaTeX), never
   // flatten it to text. Empty exercise cells retain their position.
   for(const row of grid.rows){
    for(let c=n-1;c>0;c--)if(c<first||c>=first+length)row.deleteCell(c)
   }
   first+=length
   return grid
  })
  return panel(source,parts,width)
 }
 function costs(grid,width){
  const [header,...rows]=grid.rows
  if(rows.some(row=>row.cells.length!==4)||grid.querySelector('[id],[rowspan],[colspan]'))return false
  const parts=[]
  for(const [i,row] of rows.entries()){
   const block=grid.cloneNode(false)
   if(i===1){
    // A single explanatory note under ΔΦ, between PUSH and POP.
    const filled=[...row.cells].filter(c=>c.textContent.trim())
    if(filled.length!==1||filled[0]!==row.cells[2]||!parts.length)return false
    parts[0].rows[2].cells[1].append(document.createElement('br'),...filled[0].cloneNode(true).childNodes)
    continue
   }
   for(const [j,cell] of [...row.cells].entries()){
    const line=block.insertRow(),key=header.cells[j].cloneNode(true)
    key.scope='row'
    line.append(key,cell.cloneNode(true))
   }
   parts.push(block)
  }
  return panel(grid,parts,width)
 }
 function sets(grid,width){
  const copy=grid.cloneNode(true)
  // Only wrap at the \quad *between* two complete sets. A set's braces
  // and its members always stay together, including on a small screen.
  for(const layer of copy.querySelectorAll('td:nth-child(2) .katex-html')){
   // A source \allowbreak can start a fresh KaTeX base *inside* a set.
   // Gather all bases before splitting, with one strut per complete set.
   const bases=[...layer.children]
   if(!bases.every(b=>b.matches('.katex-base,.base')))return false
   const items=bases.flatMap(b=>[...b.children]),pieces=[]
   let piece=document.createElement('span')
   for(const n of items){
    if(n.matches('.mspace')&&n.style.marginRight==='1em'){
     pieces.push(piece);piece=document.createElement('span')
    }else piece.append(n)
   }
   pieces.push(piece)
   if(!pieces.every(p=>/^\{[^{}]+\}$/.test(p.textContent.trim())))return false
   layer.classList.add('set-list')
   layer.replaceChildren(...pieces)
  }
  return panel(grid,[copy],width)
 }
 // In the polynomial multiplication diagram, move the representation
 // names and horizontal edge labels outside the square. Never rotate an
 // arrow, transpose the four corners or separate an edge from its cost.
 function diagram(grid,width){
  const [top,middle,bottom]=grid.rows
  if(![top,middle,bottom].every(r=>r.cells.length===4)||
    middle.cells[1].textContent.trim()||middle.cells[3].textContent.trim())return false
  function edge(cell,suffix){
   const name=cell.cloneNode(true)
   name.style.removeProperty('white-space')
   const arrows=[...name.querySelectorAll('[data-tex]')].filter(t=>t.dataset.tex.endsWith(suffix))
   if(!arrows.length||arrows.length>2||arrows.some(t=>t.dataset.tex!==arrows[0].dataset.tex))return null
   const axis=document.createElement('span')
   axis.className='axis'
   for(const arrow of arrows){
    const before=arrow.previousElementSibling,after=arrow.nextElementSibling
    if(before?.tagName!=='BR'||after?.tagName!=='BR')return null
    if(suffix==='longrightarrow')before.replaceWith(document.createTextNode('\u2002'))
    after.remove()
    arrow.remove()
   }
   axis.append(arrows[0])
   return {name,axis}
  }
  const direct=edge(top.cells[1],'longrightarrow'),point=edge(bottom.cells[1],'longrightarrow')
  const evaluate=edge(middle.cells[0],'downarrow'),interpolate=edge(middle.cells[2],'uparrow')
  if(!direct||!point||!evaluate||!interpolate)return false
  const alt=grid.cloneNode(false)
  function label(cell){cell.colSpan=3;alt.insertRow().append(cell)}
  function corner(row,arrow){
   const line=alt.insertRow(),bridge=document.createElement('td')
   bridge.append(arrow)
   line.append(row.cells[0].cloneNode(true),bridge,row.cells[2].cloneNode(true))
  }
  label(top.cells[3].cloneNode(true))
  label(direct.name)
  corner(top,direct.axis)
  evaluate.name.append(evaluate.axis)
  interpolate.name.prepend(interpolate.axis)
  alt.insertRow().append(evaluate.name,document.createElement('td'),interpolate.name)
  corner(bottom,point.axis)
  label(point.name)
  label(bottom.cells[3].cloneNode(true))
  return panel(grid,[alt],width)
 }
 function fit(grid,width){
  const page=grid.closest('#flow,.preview-body')?.dataset.section?.replace(/^clrs-(?:sup-\d+-)?/,'')
  const row=grid.closest('.row.k-table,.preview-item.k-table')?.dataset.i
  const plan=layouts[[page,row,grid.rows.length+'x'+grid.rows[0]?.cells.length].join(':')]
  if(!plan||grid.parentElement?.matches('.table-view')!==true)return false
  const [kind,...options]=plan
  grid.dataset.layout=kind
  delete grid.dataset.records
  grid.dataset.fit='tight'
  if(kind==='sets'&&sets(grid,width))return true
  if(fits(grid,width))return true
  if(kind==='amortized'&&costs(grid,width))return true
  if(kind==='arrows'&&diagram(grid,width))return true
  if(options.some(sizes=>bands(grid,sizes,width)))return true
  // For inherently spatial diagrams use an intact, legible scroll region.
  grid.dataset.layout='intact'
  return true
 }
 window.bookTables={fit,restore,fullCopy}
})()
