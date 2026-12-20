import {status,lesson,record,course} from './tracker.mjs'
const [command='status',...args]=process.argv.slice(2)
function main() {
  switch (command) {
    case 'status': return status(undefined,args[0])
    case 'day': return lesson(args[0])
    case 'choose': {
      const keys=Object.keys(course.fields)
      if(args.length!==keys.length) throw new Error('Required fields in order: '+keys.join(', '))
      return record({kind:command,choices:Object.fromEntries(keys.map((k,i)=>[k,args[i]]))})
    }
    case 'pause': return record({kind:command,day:args[0],next:args[1],date:args[2]})
    case 'save':
    case 'review': {
      const [day,score,evidence,next,date]=args
      return record({kind:command,day,score,evidence,next,date})
    }
    default: throw new Error('Use status, day, pause, save, review or choose. See README.md.')
  }
}
try{console.log(JSON.stringify(main(),null,2))}
catch(e){console.error(e.message);process.exitCode=1}
