const $=id=>document.getElementById(id)
let model, current, pending=false
const pad=n=>String(n).padStart(2,'0')
const last=n=>model.events.findLast(e=>e.day===n)
const shortDate=d=>new Date(d.date+'T12:00:00Z').toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric',weekday:'short'})
const state=n=>{const e=last(n); return !e?'new':e.kind==='pause'?'paused':e.score>=2?'passed':'repair'}
const labels={new:'Not started',passed:'Passed',paused:'Paused',repair:'Revisit'}
function add(parent,tag,txt,cls){
  const el=document.createElement(tag)
  el.textContent=txt
  if(cls)el.className=cls
  parent.append(el)
  return el
}
function rich(parent,tag,value,cls){
  const el=add(parent,tag,'',cls)
  value.split('`').forEach((s,i)=>{if(i%2)add(el,'code',s);else el.append(s)})
  return el
}
function payment(parent){
  const box=add(parent,'section','','payment')
  add(box,'h3','Replay Maya’s payment')
  const choices=add(box,'div','','choices')
  const out=add(box,'div','','result')
  out.setAttribute('aria-live','polite')
  const phases=[
    ['Signed','5 ETH','2 ETH','Only Maya has the signed request. It already has a hash.'],
    ['Pending','5 ETH','2 ETH','A node has the request. Leo has no credit yet.'],
    ['Included','3.99958 ETH','3 ETH','The block includes the successful transfer. Maya paid 1 ETH plus the 0.00042 ETH fee.'],
    ['Finalized','3.99958 ETH','3 ETH','The block is now settled. There is no second payment.']
  ]
  const buttons=phases.map(([label],i)=>{
    const b=add(choices,'button',label)
    b.onclick=()=>{
      buttons.forEach((item,j)=>item.setAttribute('aria-pressed',String(i===j)))
      out.replaceChildren()
      const balances=add(out,'div','','balances')
      for(const [j,actor] of ['Maya','Leo'].entries()){
        const cell=add(balances,'div',actor)
        add(cell,'strong',phases[i][j+1])
      }
      add(out,'p',phases[i][3])
    }
    return b
  })
  buttons[0].click()
}
function renderLesson(d,refs){
  const target=$('lessonBody')
  target.replaceChildren()
  rich(target,'p',d.intro,'lead')
  if(d.day===15){
    add(target,'p','When the first 14 lessons have passed, record your choices below. The examples are options. The project remains yours to choose.','hint')
  }
  if(d.day===26)add(target,'p','The complete practice contract is in practice/Refund.sol inside your project folder.','hint')
  if(d.day===30)add(target,'p','Use field-guide/Interview-rubric.md in the project folder to review your results.','hint')
  for(const part of d.parts){
    if(part.type==='text'){
      add(target,'h3',part.title,'topic')
      rich(target,'p',part.body)
    }
    if(part.type==='diagram'){
      const fig=add(target,'figure','','diagram')
      add(fig,'figcaption',part.title)
      const route=add(fig,part.fork?'ul':'ol','',part.fork?'branch':'steps')
      for(const [label,note] of part.steps){
        const li=add(route,'li','')
        rich(li,'strong',label)
        rich(li,'span',note)
      }
    }
    if(part.type==='code'){
      const code=add(target,'pre','')
      code.tabIndex=0
      add(code,'code',part.body)
    }
    if(part.type==='example'){
      const box=add(target,'section','','worked')
      add(box,'h3','Worked example')
      rich(box,'p',part.body)
      if(d.day===2)payment(target)
    }
    if(part.type==='check'||part.type==='practice'){
      const box=add(target,'section','',part.type)
      add(box,'h3',part.title)
      rich(box,'p',part.body)
      const more=add(box,'details','')
      add(more,'summary',part.type==='check'?'Check your answer':'Compare your work')
      rich(more,'p',part.answer)
    }
  }
  $('focus').textContent=d.focus
  const links=$('reading')
  links.replaceChildren()
  for(const k of d.refs){
    const link=add(links,'a',refs[k].label+' ↗')
    link.href=refs[k].url
    link.target='_blank'
    link.rel='noopener noreferrer'
  }
}

function show(n){
  if(!model||n<1||n>model.days.length)return
  const changed=n!==current
  const jump=changed && current!==undefined && $('lesson').getBoundingClientRect().top<0
  current=n
  const {days,stats,refs}=model,d=days[n-1],e=last(n)
  const phase=$('phase')
  if(phase.value && d.phase!==phase.value)phase.value=''
  $('count').textContent=stats.passed+' / '+stats.total
  $('hours').textContent=stats.minutesPassed/60+' / 39'
  $('due').textContent=stats.due.length
  $('label').textContent=Math.round(stats.passed*100/stats.total)+'% complete · '+(stats.decision?'Project selected':'Project choice on day 15')
  const nav=$('days'), rail=$('segments')
  nav.replaceChildren();rail.replaceChildren()
  for(const item of days){
    const s=state(item.day)
    const segment=add(rail,'button','',s+(item.day===n?' active':''))
    segment.title='Day '+item.day+' · '+item.topic+' · '+labels[s]
    segment.setAttribute('aria-label',segment.title)
    segment.onclick=()=>show(item.day)
    if(phase.value && item.phase!==phase.value)continue
    const btn=add(nav,'button','',s+(item.day===n?' current':''))
    btn.setAttribute('aria-current',String(item.day===n))
    add(btn,'span',pad(item.day),'num')
    const title=add(btn,'span',item.topic)
    add(title,'small',shortDate(item)+' · '+item.minutes+' min'+(s==='new'?'':' · '+labels[s]))
    btn.onclick=()=>show(item.day)
  }
  const active=nav.querySelector('.current')
  if(active){
    if(active.offsetTop<nav.scrollTop||active.offsetTop+active.offsetHeight>nav.scrollTop+nav.clientHeight)nav.scrollTop=active.offsetTop-80
    if(nav.scrollWidth>nav.clientWidth)nav.scrollLeft=active.offsetLeft
  }
  $('lesson').hidden=false
  $('date').textContent='Day '+pad(n)+' · '+shortDate(d)+' · '+d.minutes+' min'
  $('badge').textContent=labels[state(n)]+(e?.score!==undefined?' · '+e.score+'/3':'')
  $('badge').className='badge '+state(n)
  $('title').textContent=d.topic
  if(changed)renderLesson(d,refs)
  if(jump)$('lesson').scrollIntoView({block:'start'})
  $('latest').hidden=!e
  $('latest').textContent=e?'Next step — '+e.next+(e.due?' · Review '+e.due:''):''
  const build=n>=15 && n<=24
  $('checkpoint').hidden=!build
  $('choose').hidden=!!stats.decision || stats.foundationsMissing.length>0
  $('decision').textContent=stats.decision?Object.entries(model.course.fields).map(([k,label])=>label+' — '+stats.decision[k]).join(' · '):
    stats.foundationsMissing.length?'Complete the remaining foundation days before choosing a project ('+stats.foundationsMissing.join(', ')+').':'Choose both financial workflows and the local tools you want to use. You can record them here or discuss them with Codex.'
  $('log').textContent=build&&!stats.decision?'Save a pause':'Log progress'
  $('copy').textContent='Copy Codex prompt';$('fallback').hidden=true
  $('index').textContent='Day '+n+' of '+days.length
  $('prev').disabled=n===1;$('next').disabled=n===days.length
}
function dialog(title){
  $('dialogTitle').textContent=title
  $('details').replaceChildren();$('fields').replaceChildren()
  $('form').hidden=true;$('formError').textContent=''
  $('dialog').showModal()
}
function logList(onlyDay=false){
  dialog(onlyDay?'Day '+current+' history':'Progress log')
  const events=model.events.filter(e=>!onlyDay||e.day===current).reverse()
  if(!events.length)add($('details'),'p','No sessions recorded yet. Log an attempt or save your next question to resume later.')
  for(const e of events){
    const line=add($('details'),'section','')
    add(line,'strong','Day '+e.day+' · '+e.date+' · '+(e.kind==='pause'?'Paused':(e.kind==='review'?'Review':'Attempt')+' '+e.score+'/3'))
    if(e.evidence)add(line,'p',e.evidence)
    add(line,'div','Next — '+e.next)
  }
}
function reviews(){
  dialog('Review queue')
  const queue=model.stats.due
  if(!queue.length)add($('details'),'p','No reviews due. Successful attempts schedule recall after 1, 3 and 7 days.')
  for(const r of queue){
    const b=add($('details'),'button','Day '+r.day+' · '+r.due+' — '+r.next)
    b.onclick=()=>{$('dialog').close();show(r.day)}
  }
}
function field(name,label,type='textarea',options=[]){
  const holder=add($('fields'),'label',label)
  const control=add(holder,type,'')
  control.required=true;control.name=name;control.maxLength=2000
  if(type==='select')for(const [value,label] of options)add(control,'option',label).value=value
  return control
}
function entry(choose=false){
  const n=current,{stats,course}=model
  const open=n>=15 && n<=24 && !stats.decision
  dialog(choose?'Record your choices':'Day '+n+' · Session notes')
  add($('details'),'p',choose?'Save your two financial workflows, tools and demo. These choices apply to this course.':model.days[n-1].topic)
  $('form').hidden=false
  let kind,score,proof,next
  if(choose){
    for(const [key,title] of Object.entries(course.fields))field(key,title,'input')
  }else{
    const options=open?[]:[['save','Record a scored attempt']]
    if(state(n)==='passed'&&!open)options.unshift(['review','Record a recall check'])
    options.push(['pause','Pause here and resume later'])
    kind=field('kind','Activity','select',options)
    score=field('score','Score','select',[['','Choose a score'],['0','0 · Incorrect or unsafe'],['1','1 · Partial or needed hints'],['2','2 · Independent and correct'],['3','3 · Handled a new constraint']])
    proof=field('evidence','What did you explain, build or test?')
    next=field('next','Next question or action')
    kind.onchange=()=>{for(const el of [score,proof])el.parentElement.hidden=el.disabled=kind.value==='pause'}
    kind.onchange()
  }
  $('form').onsubmit=async event=>{
    event.preventDefault()
    const input={revision:stats.revision,day:n,kind:choose?'choose':kind.value}
    if(choose)input.choices=Object.fromEntries(new FormData($('form')))
    else Object.assign(input,{score:score.value,evidence:proof.value,next:next.value})
    $('submit').disabled=true
    try{
      const response=await fetch('/api/progress',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(input)})
      const result=await response.json()
      if(!response.ok)throw Error(result.error)
      model=result;$('dialog').close();show(n)
      $('sync').textContent='Saved locally · '+new Date().toLocaleTimeString()
    }catch(e){$('formError').textContent=e.message}
    finally{$('submit').disabled=false}
  }
}
async function refresh(){
  if(pending||$('dialog').open||document.hidden&&model)return
  pending=true
  const before=model
  try{
    const res=await fetch('/api/course')
    if(!res.ok)throw Error('Could not read progress.')
    const data=await res.json()
    if(model!==before||$('dialog').open)return
    $('error').hidden=true
    if(!model){
      for(const phase of new Set(data.days.map(x=>x.phase)))add($('phase'),'option',phase)
    }
    if(!model || data.stats.revision!==model.stats.revision || data.stats.asOf!==model.stats.asOf){
      model=data;show(current??model.stats.resume)
    }
    $('sync').textContent='Local server connected · '+data.stats.asOf
  }catch{
    $('error').textContent='Cannot refresh progress. Check that npm start is running in this project.'
    $('error').hidden=false;$('sync').textContent='Offline'
  }finally{pending=false}
}
$('copy').onclick=async()=>{
  const n=current
  const instruction=n>=25?'Run the scheduled mock. Ask one question at a time and hold feedback until the debrief.':
    n>=15&&!model.stats.decision?'Check my foundations. Ask me about the project and tools before starting the build.':
    'Start at the first unfinished concept. Explain it in plain language with the lesson example, define new terms, then ask one self-check and wait. Avoid programming analogies.'
  const prompt='Use $study-day for '+model.course.name+', day '+n+'. '+instruction
  try{await navigator.clipboard.writeText(prompt);$('copy').textContent='Prompt copied ✓'}
  catch{$('fallback').hidden=false;$('fallback').value=prompt;$('fallback').select();$('copy').textContent='Select and copy'}
}
$('close').onclick=()=>$('dialog').close()
$('resume').onclick=()=>show(model.stats.resume)
$('phase').onchange=()=>show(model.days.find(d=>!$('phase').value||d.phase===$('phase').value).day)
$('next').onclick=()=>show(current+1)
$('prev').onclick=()=>show(current-1)
$('log').onclick=()=>entry()
$('choose').onclick=()=>entry(true)
$('showLog').onclick=()=>model&&logList()
$('history').onclick=()=>logList(true)
$('reviewBtn').onclick=()=>model&&reviews()
await refresh()
setInterval(refresh,5000)
window.addEventListener('focus',refresh)
