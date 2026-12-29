'use strict'
// Pure layout helpers shared by the live reader and the static builders.
// Preserve every source character, including literal newlines and spaces,
// in both the interactive and script-free listings. CSS alone controls
// whether a logical line hangs under its statement or stays on one line.
function codeLines(source){
 const rows=source.split('\n').map(line=>{
  const [,number='',indent,statement]=line.match(/^(<span class="ln"> *\d+<\/span>)?([ \t]*)(.*)$/)
  return {number,indent,statement,n:indent.replaceAll('\t','    ').length}
 })
 // Compress proportionally on narrow screens. Even the deepest loop keeps
 // a distinct column, leaving most of the width for the statement.
 const longest=Math.max(12,...rows.map(row=>row.n))
 return rows.map(({number,indent,statement,n})=>{
  const offset=n?' style="--indent:min('+n+'ch,'+Number((32*n/longest).toFixed(3))+'%)"':''
  const gutter='<span class="code-indent">'+number+'<span>'+indent+'</span></span>'
  return '<span class="code-line'+(number?' numbered':'')+'"'+offset+'>'+gutter+'<span class="statement">'+statement+'</span></span>'
 }).join('\n')
}
// An empty continuation in older data still has a public URL and may
// have its own notes. Keep each ID alongside the text of its full paragraph.
function mergedSlots(rows){
 const slots=rows.map((_,i)=>[i])
 rows.forEach((b,i)=>{if(b.merged!=null)slots[b.merged].push(i)})
 return slots
}

// The numerator of the recurrence in Exercise 7.4-2 is wider than a
// phone screen. Break after the first summand without changing operands.
// The original expression remains available for export, zoom and copy.
function compactFormula(tex){
 const source=String.raw`\begin{aligned}f'(q)&=\frac{d}{dq}\left(\frac{q\ln q+(n-q-1)\ln(n-q-1)}{\ln 2}\right)\\&=\frac{\ln q+1-\ln(n-q-1)-1}{\ln 2}\\&=\frac{\ln q-\ln(n-q-1)}{\ln 2}.\end{aligned}`
 if(tex!==source)return ''
 return String.raw`\begin{aligned}&f'(q)\\&=\frac{d}{dq}\left(\frac{\begin{aligned}&q\ln q\\&{}+(n-q-1)\ln(n-q-1)\end{aligned}}{\ln 2}\right)\\[.35em]&=\frac{\begin{aligned}&\ln q+1\\&{}-\ln(n-q-1)-1\end{aligned}}{\ln 2}\\[.35em]&=\frac{\ln q-\ln(n-q-1)}{\ln 2}.\end{aligned}`
}

// Auto-sized delimiters make the entire rolling update an atomic KaTeX
// group. Fixed-size delimiters admit a break between its two summands.
function inlineBreaks(tex){
 if(tex!==String.raw`t_{s+1}=\left(d(t_s-T[s+1]h)+T[s+m+1]\right)\bmod q`)return tex
 return String.raw`t_{s+1}=\bigl({d(t_s-T[s+1]h)}+{T[s+m+1]}\bigr)\bmod q`
}
