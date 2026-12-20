import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,copyFileSync,cpSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {course} from '../tracker.mjs'
test('progress survives a reload, respects prerequisites and schedules reviews',async t=>{
  const scratch=mkdtempSync(join(tmpdir(),'interview-lab-test-'))
  t.after(()=>rmSync(scratch,{recursive:true,force:true}))
  cpSync(new URL('../course',import.meta.url),join(scratch,'course'),{recursive:true})
  const file=join(scratch,'tracker.mjs')
  copyFileSync(new URL('../tracker.mjs',import.meta.url),file)
  writeFileSync(join(scratch,'progress.json'),JSON.stringify({course:course.id,events:[],decision:null}))
  const {status,record,days}=await import(pathToFileURL(file))
  assert.equal(days.reduce((total,d)=>total+d.minutes,0),2340)
  assert.equal(status().resume,1)
  const choice={kind:'choose',choices:Object.fromEntries(Object.keys(course.fields).map(k=>[k,'test']))}
  const attempt={kind:'save',day:1,score:2,date:'2026-12-20',evidence:'Worked example',next:'Explain a variation'}
  assert.throws(()=>record(choice),/foundation/)
  assert.throws(()=>record({...attempt,day:15}),/day 15/)
  record({...attempt,kind:'pause'})
  assert.equal(status().paused[0].next,attempt.next)
  record(attempt)
  assert.throws(()=>record({...attempt,revision:0}),/changed/)
  assert.equal(status(undefined,'2026-12-20').due.length,0)
  assert.equal(status(undefined,'2026-12-21').due.length,1)
  assert.equal(record({...attempt,kind:'review',date:'2026-12-21'}).due,'2026-12-24')
  assert.equal(record({...attempt,kind:'review',date:'2026-12-24'}).due,'2026-12-31')
  record({...attempt,kind:'review',score:1,date:'2026-12-31'})
  assert.equal(status().passed,0)
  for(let day=1;day<=14;day++)record({...attempt,day,date:'2027-01-02'})
  assert.equal(status().resume,15)
  record(choice)
  assert.throws(()=>record(choice),/already/)
  record({...attempt,day:15,date:'2027-01-03'})
  const reload=await import(pathToFileURL(file).href+'?reload')
  assert.equal(reload.status().passed,15)
  assert.equal(reload.status().decision.demo,'test')
})

test('all 30 lessons support independent study in order', async()=>{
  const {days,refs}=await import('../tracker.mjs')
  assert.equal(days.length,30)
  for(const [i,d] of days.entries()){
    assert.equal(d.day,i+1)
    const date=new Date(Date.UTC(2026,11,20+i))
    assert.equal(d.date,date.toISOString().slice(0,10))
    assert.equal(d.minutes,[0,6].includes(date.getUTCDay())?120:60)
    assert(d.refs.every(k=>refs[k]?.url.startsWith('https://')))
    assert(d.intro && d.example && d.practice && d.focus && d.bar)
    assert.equal(d.parts[0].type,'text')
    assert(d.parts.some(x=>x.type==='diagram' && x.steps.length>=3))
    const checks=d.parts.filter(x=>x.type==='check')
    assert(checks.length>=2 && checks.every(x=>x.answer && x.body))
    assert.equal(d.parts.filter(x=>x.type==='practice').length,1)
    assert(d.parts.findIndex(x=>x.type==='practice')>d.parts.findIndex(x=>x.type==='example'))
  }
  assert(days[0].parts.some(x=>x.title==='What is the EVM?'))
  assert.equal(days[1].parts.filter(x=>/^[1-7] · /.test(x.title)).length,7)
  assert(days.slice(0,7).every(d=>d.phase==='Ethereum fundamentals'))
})
