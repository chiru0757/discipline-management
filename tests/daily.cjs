// Run with Node 22+ without network or production credentials.
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const source = fs.readFileSync(__dirname+'/../staff-portal/index.html','utf8').split('<script>')[1].split('</script>')[0]
for(const faculty of [true,false]){
 const nodes = {}
 const noop = ()=>{}
 const context = vm.createContext({assert,URLSearchParams,faculty,location:{protocol:'file:',hash:''},localStorage:{theme:'light'},sessionStorage:{},scrollTo:noop,
   document:{getElementById:id=>nodes[id]??={close:noop,showModal:noop},body:{classList:{toggle:noop}}},
   window:{addEventListener:noop},setInterval:noop,console})
 vm.runInContext(source,context)
 vm.runInContext(`
 demo(faculty)
 go('Daily')
 assert.match(root.innerHTML,/Daily Register/)
 assert.equal(root.innerHTML.includes('Faculty access'),!faculty)
 assert.equal(results.length,3)
 const original=db.cases[0]
 db.cases=[{...original,id:101,incident:'2024-02-29T18:29:59Z'},{...original,id:102,incident:'2024-02-29T18:30:00Z',status:'Closed'}]
 showDay('2024-02-29')
 assert.equal(($('view').innerHTML.match(/aria-pressed=/g)||[]).length,29)
 assert.equal(results.length,1)
 assert.equal(results[0].id,101)
 assert.match($('view').innerHTML,/1 case · 1 open/)
 let exported
 csv=(_,rows)=>exported=rows
 exportCases()
 assert.equal(exported.length,2)
 assert.equal(exported[1][0],'DT-0101')
 shiftMonth(1)
 assert.equal(registerDate,'2024-03-01')
 assert.equal(results[0].id,102)
 assert.match($('view').innerHTML,/1 resolved or closed/)
 detail(102)
 assert.match(dlg.innerHTML,/Case history/)
 assert.equal(dlg.innerHTML.includes('Delete record'),!faculty)
 showDay('2025-01-31')
 shiftMonth(-1)
 assert.equal(registerDate,'2024-12-01')
 assert.match($('view').innerHTML,/No visible cases/)
 assert.equal(results.length,0)
 console.log(faculty?'Faculty passed':'Admin passed')
 `,context)
}
