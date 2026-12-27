import {problems,why,reasons,same,divide,feedback,recover} from './math.mjs'
const $=id=>document.getElementById(id)
const key='same-size-progress-v1'
let entries=[]
try{entries=recover(JSON.parse(localStorage.getItem(key)))}catch{}
let phase='guess',index=entries.length,answer=-1,parts=4,tries=0,explanations=0,saved=true
function persist(){try{localStorage.setItem(key,JSON.stringify(entries))}catch{saved=false}}
const frac=([m,n])=>'<span class="fraction" role="img" aria-label="'+m+' over '+n+'"><b>'+m+'</b><b>'+n+'</b></span>'
const text=f=>f.join('/')
const sparks='<svg viewBox="0 0 60 55" aria-hidden="true"><path d="m9 32 4-24m10 33 19-21m-5 31 18-7"/></svg>'
const note='<span class="hint">One whole<svg aria-hidden="true" viewBox="0 0 100 71"><path d="M4 6q8-4 15 0t15 0t15 0t17 0t17 0M44 16Q38 56 86 65M74 51 88 65 70 68"/></svg></span>'
function strip(n,a,red=false,b=0){
 let cuts=''
 for(let i=1;i<n;i++)cuts+='<span class="cut" style="left:'+100*i/n+'%"></span>'
 return '<div aria-hidden="true" class="tape'+(red?' red':'')+(Number.isInteger(a)?'':' miss')+'" style="--edge:'+100*a/n+'%"><i style="left:0;width:'+100*a/n+'%"></i>'+
 (b?'<i class="warm" style="left:'+100*a/n+'%;width:'+100*b/n+'%"></i>':'')+cuts+'</div>'
}
const problem=()=>problems[index]
function progress(){
 $('progress').innerHTML=problems.map((_,i)=>'<li '+(i<entries.length?'class="complete"':i===index?'aria-current="step"':'')+' aria-label="Lesson '+(i+1)+(i<entries.length?' complete':'')+'">'+(i<entries.length?'✓':i+1)+'</li>').join('')
 $('page').textContent=entries.length>=problems.length?'All 5 complete':'Lesson '+(index+1)+' of 5'
}
function show(title,heading,content){
 const moveFocus=document.activeElement!==document.body
 progress()
 $('lab').innerHTML='<div class="kicker">'+title+'</div><h2 tabindex="-1" id="heading">'+heading+sparks+'</h2>'+content
 if(moveFocus)$('heading').focus({preventScroll:true})
 window.scrollTo(0,0)
}
function choose(items,action){
 return items.map((value,i)=>'<button class="option" id="'+action+i+'" aria-pressed="false"><span class="letter">'+String.fromCharCode(65+i)+'</span>'+value+'</button>').join('')
}
const primary=(id,name,disabled=false)=>'<button id="'+id+'" class="primary" '+(disabled?'disabled':'')+'>'+name+' <span aria-hidden="true">→</span></button>'
function select(i){
 document.querySelectorAll('.option').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
}
function predict(){
 if(index===problems.length){finish();return}
 phase='guess';answer=-1;parts=4;tries=1;explanations=0
 const p=problem()
 const term=([a,b],red)=>'<div class="term">'+(red?'':note)+strip(b,a,red)+frac([a,b])+'</div>'
 show('01 / Predict','What do you think the sum is?',
 '<div class="equation">'+term(p.x,false)+'<span class="plus">+</span>'+term(p.y,true)+'</div><div class="choices">'+choose(p.options.map(frac),'guess')+'</div>'+primary('test','Test my guess',true))
 p.options.forEach((_,i)=>$('guess'+i).onclick=()=>{answer=i;select(i);$('test').disabled=false})
 $('test').onclick=experiment
}
function diagram(sum){
 const p=problem(),v=divide(p,parts)
 const row=(label,k,red)=>'<div>'+frac(label)+strip(parts,k,red)+'<span class="readout">'+(Number.isInteger(k)?k+' / '+parts:'Miss')+'</span></div>'
 return row(p.x,v.x,false)+row(p.y,v.y,true)+(sum&&v.match?'<div class="total"><b>+</b>'+strip(parts,v.x,false,v.y)+'<span class="readout">'+v.total+' / '+parts+'</span></div>':'')
}
function adjust(n){
 if(parts!==n)tries++
 parts=n
 const v=divide(problem(),parts)
 $('parts').value=parts;$('number').textContent=parts
 $('bars').innerHTML=diagram(false)
 $('less').disabled=parts===2;$('more').disabled=parts===24
 $('status').className=v.match?'ok':''
 $('status').textContent=v.match?'Both edges line up. Now count the colored pieces.':(Number.isInteger(v.x)?'The red edge misses.':Number.isInteger(v.y)?'The blue edge misses.':'Neither edge lines up.')+' Try another number of pieces.'
 $('together').disabled=!v.match
}
function experiment(){
 phase='divide'
 const p=problem()
 show('02 / Test','Can both edges line up?',
 '<p class="sub">'+feedback(p,p.options[answer])+'</p><div class="stack" id="bars"></div>'+
 '<div class="control"><label for="parts">Pieces per whole</label><button aria-label="Fewer pieces" id="less">−</button><output id="number" for="parts"></output><input id="parts" type="range" min="2" max="24"><button id="more" aria-label="More pieces">+</button></div>'+
 '<p id="status" role="status"></p>'+primary('together','Join the pieces',true))
 $('parts').oninput=()=>adjust(+$('parts').value)
 $('less').onclick=()=>adjust(parts-1);$('more').onclick=()=>adjust(parts+1)
 $('together').onclick=explain
 adjust(parts)
}
function explain(){
 phase='why'
 const p=problem(),{x,y,total}=divide(p,parts)
 show('03 / Explain','Why can we add the counts?',
 '<p class="sub">'+x+'/'+parts+' + '+y+'/'+parts+' = '+total+'/'+parts+(p.correct[1]===parts?'':' = '+text(p.correct))+'</p>'+
 '<div class="stack">'+diagram(true)+'</div><div class="steps">'+choose(reasons[index],'reason')+'</div><p id="status" role="status">Pick the explanation that fits the strips.</p><div id="move"></div>')
 reasons[index].forEach((_,i)=>$('reason'+i).onclick=()=>{
   if(phase!=='why')return
   explanations++;select(i)
   if(i!==why[index]){
     $('status').textContent='Look at the widths of the small pieces. Try again.'
     return
   }
   phase='solved'
   entries.push({answer,tries,explanations,parts})
   persist();progress()
   $('status').className='ok'
   $('status').textContent='Exactly. The pieces are equal in size. '+(same(p.options[answer],p.correct)?'Your prediction checks out.':'You predicted '+text(p.options[answer])+'. The strips show '+text(p.correct)+'.')
   $('move').innerHTML=primary('next',index===problems.length-1?'See my work':'Next lesson')
   $('next').onclick=()=>{index++;predict()}
   $('next').scrollIntoView({block:'nearest'})
 })
}
function summary(){
 if(!entries.length)return '<p>Complete a lesson to see a record here.</p>'
 return '<table><thead><tr><th>Sum</th><th>Guess</th><th>Pieces</th><th>Answer</th></tr></thead><tbody>'+entries.map((e,i)=>{
   const p=problems[i]
   return '<tr><td>'+text(p.x)+' + '+text(p.y)+'</td><td>'+text(p.options[e.answer])+'</td><td>'+e.parts+'</td><td>'+text(p.correct)+'</td></tr>'
 }).join('')+'</tbody></table>'
}
function download(){
 const rows=['lesson,left,right,guess,subdivision,settings_tried,explanation_attempts,sum']
 entries.forEach((e,i)=>{
   const p=problems[i]
   rows.push([i+1,text(p.x),text(p.y),text(p.options[e.answer]),e.parts,e.tries,e.explanations,text(p.correct)].join(','))
 })
 const a=document.createElement('a');a.download='same-size.csv'
 const url=URL.createObjectURL(new Blob([rows.join('\r\n')],{type:'text/csv'}))
 a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function finish(){
 phase='finish'
 show('All five lessons','Equal pieces, then add.',summary()+'<p class="sub">Can you show a friend why 1/3 and 2/6 cover the same length?</p>'+primary('download','Save my work'))
 $('download').onclick=download
}
function modal(name,html){
 $('dialogTitle').textContent=name;$('body').innerHTML=html;$('dialog').showModal()
}
$('notes').onclick=()=>{
 modal('Teacher notes','<p>Ask the learner to estimate first. Both strips stand for a whole of exactly the same length. A mark in the middle of a piece means the new units do not fit yet.</p><p>Invite a second solution. Try six and twelve pieces for the first sum. Ask which numbers change and what stays the same. The three explanations check reasoning after the prediction.</p>'+summary()+'<p>'+(saved?'Completed lessons stay in this browser. Restart before sharing a device.':'Storage is unavailable. Save the record before reloading.')+' The CSV includes the first guess, settings tried and explanation attempts. Use the lesson as a discussion prompt.</p>'+(entries.length?primary('downloadNotes','Save CSV'):''))
 if(entries.length)$('downloadNotes').onclick=download
}
$('restart').onclick=()=>{
 modal('Start again?','<p>This clears the current work and all completed lessons on this device.</p>'+primary('confirm','Clear and restart'))
 $('confirm').onclick=()=>{entries=[];index=0;persist();$('dialog').close();predict()}
}
addEventListener('keydown',e=>{
 if($('dialog').open||e.ctrlKey||e.metaKey||e.altKey)return
 const i='abc'.indexOf(e.key.toLowerCase())
 if(i>=0&&e.key.length===1&&['why','guess'].includes(phase))document.querySelectorAll('.option')[i].click()
})
predict()
