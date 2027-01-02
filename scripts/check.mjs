import assert from 'node:assert/strict'
import {readFileSync, existsSync} from 'node:fs'
import vm from 'node:vm'
const read=f=>readFileSync(f,'utf8')
const html=read('index.html')
const root='https://himnishsingh712.github.io/'
const canonical='<link rel="canonical" href="'+root+'">'
assert(html.includes(canonical))
const image='assets/share-portfolio.png'
for(const tag of ['og:image','twitter:image'])assert(html.includes(tag+'" content="'+root+image+'"'))
const png=readFileSync(image)
assert.equal(png.readUInt32BE(16),1200)
assert.equal(png.readUInt32BE(20),630)
for (const m of html.replace(canonical,'').matchAll(/(?:src|href)="([^"#]+)"/g)) assert(existsSync(m[1].split('?')[0]),m[1])
const js=['projects','art','flow','stories','project-sections','challenges','viewer','site'].map(n=>read('src/'+n+'.js'))
new vm.Script(js.join('\n'))
const {projects,inks,printArt}=vm.runInNewContext(js.slice(0,2).join('\n')+'\n;({projects,inks,printArt})')
assert.equal(new Set(projects.map(p=>p.id)).size,projects.length)
assert(projects.filter(p=>p.category==='work').length>=5)
for (const p of projects){
  assert(/^[a-z0-9-]+$/.test(p.id) && !['about','personal','lab','print','field-notes','changelog'].includes(p.id))
  assert(['work','lab','personal'].includes(p.category))
  assert(['Ready','Planned','In development','Status to confirm'].includes(p.status))
  for(const key of ['done','decision','current','planned']){
    if(key in p) assert(typeof p[key]==='string' && p[key].trim() && p[key].length<=320 && !/https?:|@|[<>]/i.test(p[key]),p.id+' '+key)
  }
  assert(p.status!=='Planned'||(!p.done&&!p.current),p.id+' needs a status review')
  assert(p.title && p.utility && p.summary)
  for (const value of [p.url,p.demo,p.repo].filter(Boolean)) {
    const u=new URL(value)
    assert(u.protocol==='https:' && !u.username && !u.password)
  }
  for (const f of [p.cover,...(p.gallery||[]),p.video].filter(Boolean)){
    assert((/^assets\/approved\/[\w.-]+$/.test(f.src) && existsSync(f.src)) || /^data:image\/(webp|png);base64,/.test(f.src))
    if (f!==p.video) assert(f.alt)
  }
}
const stories=vm.runInNewContext(read('src/stories.js')+'\n;stories')
const sections=vm.runInNewContext(read('src/project-sections.js')+'\n;projectSections')
assert.deepEqual(Object.keys(sections).sort(),Array.from(projects,p=>p.id).sort(),'project sections must match the registry')
for(const p of projects){
  const s=stories[p.id]
  const page=sections[p.id]
  assert(s, p.id+' needs a story')
  for(const [field,body] of Object.entries(page)){
    assert(['why','what','decision','insight','evaluation','cost'].includes(field),p.id+' unknown field '+field)
    assert(typeof body==='string'&&body.trim()&&body.length<=420,p.id+' invalid '+field)
  }
  assert(page.insight&& (page.decision||p.decision||s.question),p.id+' needs insight and a product decision')
  assert(p.done||s.approach,p.id+' needs an implementation or a proposed approach')
  assert(page.cost||p.status==='Planned',p.id+' needs a cost baseline')
}
for(const [id,category] of [['mandate','work'],['civilisation','lab']]){
  assert.equal(projects.find(p=>p.id===id)?.category,category,id+' classification differs from the reviewed placement')
}
// The editor must read the same registry build as the homepage, or it can save over newer entries.
const registry=f=>(read(f).match(/src\/projects\.js\?v=([\w.-]+)/)||[])[1]
assert(registry('index.html') && registry('index.html')===registry('manage.html'),'manage.html and index.html must load the same projects.js version')
for(const [id,s] of Object.entries(stories)){
  if(!s.glance)continue
  assert(Array.isArray(s.glance) && s.glance.length===3,id+' glance needs what it does, a result and a limit')
  for(const line of s.glance)assert(typeof line==='string' && line.trim() && line.length<=200 && !/https?:|[<>]/i.test(line),id+' glance line')
}
for(const [id,s] of Object.entries(stories)){
  assert(projects.some(p=>p.id===id),id)
  for(const [key,,desc] of s.shots||[])assert(desc&&existsSync('assets/approved/'+key+'.webp'),key)
  for(const [,slug] of s.actions||[])assert(existsSync('demo/'+slug+'/index.html'),slug)
}
const prints=new Set()
function visit(seq,remaining){
  const svg=printArt(seq)
  assert(svg.startsWith('<svg') && svg.endsWith('</svg>') && !svg.includes('undefined'))
  prints.add(svg.match(/<text x="50" y="1107".*?<\/text>/)[0])
  for(const i of remaining) visit([...seq,i],remaining.filter(j=>j!==i))
}
visit([],[0,1,2,3,4,5])
assert.equal(prints.size,1957)
function lum(hex){
  return hex.slice(1).match(/../g).map(n=>parseInt(n,16)/255)
    .reduce((v,c,i)=>v+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4),0)
}
const min=Math.min(...[...inks,'#f5f1ea'].map(c=>(lum(c)+.05)/(lum('#211e30')+.05)))
assert(min>4.5)
console.log(projects.length+' projects, 1956 nonempty routes, minimum palette contrast '+min.toFixed(2)+':1')
const challenges=vm.runInNewContext(read('src/challenges.js')+'\n;challenges')
for(const [id,s] of Object.entries(stories)){
  if(!s.evals)continue
  const review=challenges[id]
  assert(review && review.steps.length===3,id+' needs a review roadmap')
  assert.equal(review.cases.length,16)
  assert.equal(new Set(review.cases.map(row=>row[0])).size,16)
  const expected=['L2','L3'].map(level=>{
    const rows=review.cases.filter(row=>row[0].startsWith(level+'-'))
    assert.equal(rows.length,8)
    assert(rows.every(row=>row[4]===(row[2]===row[3]?'Pass':'Miss')))
    return level+' '+rows.filter(row=>row[4]==='Pass').length+'/8'
  }).join(' · ')
  assert.equal(review.score,expected,id+' score must match its case ledger')
}

const pairs=Object.values(challenges).filter(c=>c.comparison)
assert.equal(pairs.length,9)
for(const c of pairs){
  for(const row of c.cases)assert.equal(row[6],row[5]===row[2]?'Pass':'Miss')
  for(const [i,[level,a,b,total]] of c.comparison.entries()){
    assert.equal(total,i===0?40:8)
    if(i){
      const cases=c.cases.filter(r=>r[0].startsWith(level.slice(0,2)))
      assert.equal(a,cases.filter(r=>r[6]==='Pass').length)
      assert.equal(b,cases.filter(r=>r[4]==='Pass').length)
    }
  }
}
for(const [i,a,b] of [[0,360,359],[1,48,72],[2,48,72]]){
  assert.equal(pairs.reduce((n,c)=>n+c.comparison[i][1],0),a)
  assert.equal(pairs.reduce((n,c)=>n+c.comparison[i][2],0),b)
}
