import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {course,snapshot,record} from './tracker.mjs'

const port=Number(process.env.PORT ?? course.port)
if(!Number.isInteger(port)||port<0||port>65535) throw new Error('Invalid PORT')
const pages=new Map([
  ['/', ['index.html','text/html']],
  ['/index.html',['index.html','text/html']],
  ['/style.css',['style.css','text/css']],
  ['/app.js',['app.js','text/javascript']],
  ['/art.svg',['art.svg','image/svg+xml']]
])
const server=createServer(async(req,res)=>{
  const hosts=['127.0.0.1','localhost'].map(name=>name+':'+server.address().port)
  const send=(code,body,type='application/json')=>{
    res.writeHead(code,{'content-type':type+'; charset=utf-8','cache-control':'no-store',
      'x-content-type-options':'nosniff','referrer-policy':'no-referrer',
      'content-security-policy':"default-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"})
    res.end(type==='application/json'?JSON.stringify(body):body)
  }
  if(!hosts.includes(req.headers.host))return send(403,{error:'Use the local address printed at startup.'})
  const path=req.url.split('?')[0]
  try {
    if(req.method==='GET' && pages.has(path)){
      const [name,type]=pages.get(path)
      return send(200,readFileSync(new URL('./public/'+name,import.meta.url)),type)
    }
    if(req.method==='GET' && path==='/api/course')return send(200,snapshot())
    if(req.method==='POST' && path==='/api/progress'){
      if(req.headers.origin!=='http://'+req.headers.host || req.headers['content-type']?.split(';')[0]!=='application/json')
        return send(403,{error:'Use the dashboard to save changes.'})
      let raw=''
      req.setEncoding('utf8')
      for await (const piece of req){
        raw+=piece
        if(raw.length>20000)return send(413,{error:'Please shorten your entry.'})
      }
      const input=JSON.parse(raw)
      if(!Number.isInteger(input?.revision) || !['save','review','pause','choose'].includes(input?.kind))
        return send(400,{error:'Invalid entry. Reload the dashboard.'})
      record(input)
      return send(200,snapshot())
    }
    return send(404,{error:'Page not found.'})
  } catch(e){
    const error=e.code?'Could not access the local study files. Check the project folder.':e.message
    return send(e.code?500:400,{error})
  }
})
let fallback=false
server.on('listening',()=>console.log(course.name+'  http://127.0.0.1:'+server.address().port+'/'))
server.on('error',e=>{
  if(e.code==='EADDRINUSE' && process.env.PORT===undefined && !fallback){
    fallback=true
    console.log('Port '+port+' is in use. Open the new Blockchain Lab address printed below.')
    server.listen(0,'127.0.0.1')
    return
  }
  console.error(e.code==='EADDRINUSE'?'Port '+port+' is in use. See README.md to choose a different port.':e.message)
  process.exitCode=1
})
server.listen(port,'127.0.0.1')
