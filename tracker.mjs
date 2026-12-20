import {readFileSync, writeFileSync, renameSync, unlinkSync} from 'node:fs'

const file = name => new URL(name, import.meta.url)
const read = name => JSON.parse(readFileSync(file(name), 'utf8'))
export const course = read('course/info.json')
export const days = read('course/days.json')
export const refs = read('course/sources.json')
export function today() {
  const date = new Date()
  return [date.getFullYear(), date.getMonth()+1, date.getDate()].map(x=>String(x).padStart(2,'0')).join('-')
}
export function requireValid(condition, message) {
  if (!condition) throw new Error(message)
}
function dayNumber(raw) {
  const day=Number(raw)
  requireValid(Number.isInteger(day) && day>=1 && day<=days.length, 'Choose a day from 1 to 30.')
  return day
}
function date(value=today()) {
  const parsed = new Date(value+'T00:00:00Z')
  requireValid(/^\d{4}-\d{2}-\d{2}$/.test(value) && !isNaN(+parsed) && parsed.toISOString().slice(0,10)===value, 'Use a real date in YYYY-MM-DD format.')
  return value
}
function addDays(d,n) {
  return new Date(Date.parse(d+'T00:00:00Z')+86400000*n).toISOString().slice(0,10)
}
function field(value,label) {
  requireValid(typeof value==='string' && value.trim().length>0 && value.length<=2000, 'Enter '+label+' (up to 2,000 characters).')
  return value.trim()
}
export function state() {
  const value=read('progress.json')
  requireValid(Array.isArray(value.events) && value.course===course.id,'Check this project’s progress.json before continuing.')
  return value
}
export function status(s=state(),asOf=today()) {
  date(asOf)
  const {events,decision}=s
  const latest=days.map(({day})=>events.findLast(e=>e.day===day)??null)
  const passed=days.filter(d=>latest[d.day-1]?.score>=2)
  const foundationsMissing=days.filter(d=>d.day<=14 && !(latest[d.day-1]?.score>=2)).map(d=>d.day)
  const paused=events.filter(e=>e.kind==='pause' && latest[e.day-1]===e).reverse()
  const repairs=latest.filter(e=>e?.score<2)
  const due=latest.filter(e=>e?.due && e.due<=asOf).sort((a,b)=>a.due.localeCompare(b.due))
  const unattempted=days.find(d=>!latest[d.day-1])?.day
  const resume=paused[0]?.day??repairs[0]?.day??unattempted??due[0]?.day??30
  return {asOf,scheduled:days.find(d=>d.date===asOf)?.day??null,passed:passed.length,
    total:days.length,minutesPassed:passed.reduce((m,d)=>m+d.minutes,0),due,paused,repairs,
    resume:!decision && resume>=15 && resume<=24 && foundationsMissing.length ? foundationsMissing[0]:resume,
    foundationsMissing,decision,revision:events.length+(decision?1:0)}
}
export function lesson(n) {
  const d=days[dayNumber(n)-1],s=state()
  return {...d,reading:refs[d.ref],readings:d.refs.map(k=>refs[k]),history:s.events.filter(e=>e.day===d.day),decision:s.decision}
}
export function snapshot() {
  const s=state()
  return {course,days,refs,events:s.events,stats:status(s)}
}
function edit(s,data) {
  const info=status(s)
  if(data.revision!==undefined) requireValid(data.revision===info.revision,'Progress changed in another window. Reload and try again.')
  if(data.kind==='choose') {
    requireValid(!s.decision,'Project choice already saved.')
    requireValid(info.foundationsMissing.length===0,'Pass the 14 foundation days of this course first.')
    const chosen={}
    for(const [key,label] of Object.entries(course.fields)) chosen[key]=field(data.choices?.[key],label)
    s.decision={...chosen,recorded:today()}
    return s.decision
  }
  const {kind}=data,day=dayNumber(data.day)
  requireValid(['pause','save','review'].includes(kind),'Choose a valid activity.')
  const when=date(data.date)
  const previous=s.events.findLast(e=>e.day===day)
  requireValid(!previous || when>=previous.date,'Choose the last attempt date or later.')
  const entry={day,kind,date:when,next:field(data.next,'a next step')}
  if(kind!=='pause') {
    if(day>=15 && day<=24) requireValid(s.decision,'Choose your project and tools on day 15 first.')
    requireValid(/^[0-3]$/.test(String(data.score)),'Select a score from 0 to 3.')
    const score=Number(data.score)
    if(kind==='review') requireValid(previous?.score>=2,'Save a successful attempt before recording a review.')
    const step=kind==='save'||score<2?0:Math.min(3,previous.step+1)
    Object.assign(entry,{score,evidence:field(data.evidence,'your evidence'),step,
      due:step<3?addDays(when,[1,3,7][step]):null})
  }
  s.events.push(entry)
  return entry
}
export function record(data) {
  const tmp=file('progress.json.tmp')
  try {writeFileSync(tmp,'',{flag:'wx'})}
  catch(e){if(e.code==='EEXIST') throw new Error('A save is in progress. Try again after it finishes.'); throw e}
  try {
    const current=state()
    const result=edit(current,data)
    writeFileSync(tmp,JSON.stringify(current,null,2)+'\n')
    renameSync(tmp,file('progress.json'))
    return result
  } catch(e){unlinkSync(tmp);throw e}
}
