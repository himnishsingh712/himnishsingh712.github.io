'use strict'
const $ = selector => document.querySelector(selector)
const board = $('.board')
const dialog = $('dialog')
const flow = createFlow(board, $('.threads'))
const route = []
const work = projects.filter(p => p.category === 'work')
const lab = projects.filter(p => p.category === 'lab')
const destinations = [...work.slice(0,5), {
  id:'lab', title:'The Lab', lines:['The Lab'],
  status:lab.length + ' experiments'
}]
const pieces = []
const motionPref = matchMedia('(prefers-reduced-motion: reduce)')
let paused = motionPref.matches
let opener

function create(parent, tag, text, props = {}) {
  const el = document.createElement(tag)
  if (text) el.textContent = text
  Object.assign(el, props)
  parent.append(el)
  return el
}
function animate(el, frames, duration, delay=0) {
  if (paused) return
  el.getAnimations().filter(a=>a.constructor.name==='Animation').forEach(a=>a.cancel())
  el.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.78,.2,1)',fill:'backwards'})
}
function updateMotion() {
  document.body.classList.toggle('paused', paused)
  $('#motion').textContent = paused ? 'Play motion' : 'Pause motion'
  $('#wave').hidden = paused
  flow.pause(paused || dialog.open)
  if (paused) {
    document.getAnimations().filter(a=>a.constructor.name==='Animation').forEach(a=>a.cancel())
    pieces.forEach(p=>p.style.removeProperty('translate'))
  }
}
motionPref.onchange = () => { paused = motionPref.matches; updateMotion() }
$('#motion').onclick = () => { paused = !paused; updateMotion() }
function wave(origin=0) {
  if(paused) return
  flow.pulse()
  pieces.forEach((p,i)=>animate(p,[
    {translate:'0 0',rotate:'0deg'},
    {translate:'0 -6%',rotate:(i%2?5:-5)+'deg',offset:.36},
    {translate:'0 1%',rotate:'1deg',offset:.72},
    {translate:'0 0',rotate:'0deg'}
  ],640,Math.abs(i-origin)*58))
}
$('#wave').onclick = () => wave()

destinations.forEach((p,i)=>{
  const button=create(board,'button','',{className:'piece c'+i})
  button.style.setProperty('--ink',inks[i])
  button.innerHTML='<svg aria-hidden="true" class="paper" preserveAspectRatio="none" viewBox="0 0 100 100"><path d="'+paper[i]+'"/></svg>'+emblem(i)
  const label=create(button,'b')
  for(const line of p.lines || [p.title]) create(label,'span',line)
  create(button,'small',(p.status==='Ready'?'● ':'')+p.status+'   ↗')
  button.setAttribute('aria-label',p.title+', '+p.status)
  button.dataset.open=p.id
  pieces.push(button)
  create($('#stubs'),'i')
})
for(const p of work.slice(5)) create($('#extra'),'button',p.title+' · '+p.status+' ↗').dataset.open=p.id
$('#count').textContent='0/6'
function stamp(i){
  if(i<0 || route.includes(i)) return
  route.push(i)
  create(pieces[i],'span','✓',{className:'seal',ariaHidden:'true'})
  pieces[i].setAttribute('aria-label',pieces[i].getAttribute('aria-label')+', viewed')
  $('#stubs').children[route.length-1].style.background=inks[i]
  $('#count').textContent=route.length+'/6'
}

board.onpointermove=e=>{
  if(paused || e.pointerType==='touch') return
  const box=board.getBoundingClientRect()
  pieces.forEach(p=>{
    const dx=e.clientX-box.left-p.offsetLeft-p.offsetWidth/2
    const dy=e.clientY-box.top-p.offsetTop-p.offsetHeight/2
    const force=.086*Math.exp(-Math.hypot(dx,dy)/210)
    p.style.translate=dx*force+'px '+dy*force+'px'
  })
}
board.onpointerleave=()=>pieces.forEach(p=>p.style.removeProperty('translate'))

const art=$('.art'), copy=$('#copy'), links=$('#links'), back=$('#back'), next=$('#next')
art.onpointermove=e=>{
  if(art.classList.contains('viewer')||paused || e.pointerType==='touch') return
  const b=art.getBoundingClientRect()
  art.style.setProperty('--angle',((e.clientX-b.left)/b.width-.5)*95+'deg')
  art.style.setProperty('--zoom',1.38-.5*(e.clientY-b.top)/b.height)
}
art.onpointerleave=()=>{art.style.removeProperty('--angle');art.style.removeProperty('--zoom')}

function addMedia(p,hasViewer=false){
  for(const image of [p.cover,...(p.gallery||[])].filter(Boolean)){
    create(copy,'img','',{src:image.src,alt:image.alt,loading:'lazy'})
  }
  if(p.video){
    const player=create(copy,'video','',{src:p.video.src,controls:true,preload:'none',playsInline:true})
    if(p.video.captions) create(player,'track','',{src:p.video.captions,kind:'captions',srclang:'en',label:'English',default:true})
  }
  for(const [key,label] of [['url','Visit project'],['demo','Open demo'],['repo','View source']]){
    if(hasViewer&&key==='url'&&p.category==='personal') continue
    if(p.status==='Ready' && p[key]?.startsWith('https://')){
      create(links,'a',label+' ↗',{href:p[key],target:'_blank',rel:'noopener noreferrer'})
    }
  }
}
function listGroup(group){
  for(const p of projects.filter(p=>p.category===group)){
    const row=create(copy,'button','',{className:'row'})
    create(row,'b',p.title)
    create(row,'span',p.status+' ↗')
    row.onclick=()=>show(p.id)
  }
}
function show(id,trigger){
  const initial=!dialog.open
  if(initial) opener=trigger||document.querySelector('[data-open="'+id+'"]')||$('#work')
  $('.topic')?.remove()
  art.classList.remove('viewer')
  art.setAttribute('aria-hidden','true')
  const p=projects.find(item=>item.id===id)
  const index=destinations.findIndex(item=>item.id===id)
  const group=p?.category
  dialog.classList.toggle('study',!!p)
  const link=p?'#project/'+p.id:'#work'
  if(p||location.hash.startsWith('#project/'))history.replaceState(null,'',link)
  document.title=p?p.title+' · Himnish Singh':homeTitle
  const motif=index>=0 ? index : group==='lab' ? lab.indexOf(p)+1 : id==='about'?5:3
  const siblings=projects.filter(item=>item.category===group)
  const continuation=index>=0 ? destinations[(index+1)%6] : group==='personal'||group==='lab'?siblings[(siblings.indexOf(p)+1)%siblings.length]:destinations[0]
  stamp(index)
  dialog.style.setProperty('--ink',inks[motif%6])
  art.classList.toggle('print',id==='print')
  art.onpointerleave()
  art.innerHTML=illustration(motif,id==='about')
  copy.replaceChildren()
  links.replaceChildren()
  back.textContent=group==='lab'?'← The Lab':group==='personal'?'← Personal Builds':'← All work'
  back.onclick=()=>group==='lab'||group==='personal'?show(group):dialog.close()
  next.textContent=continuation.id==='lab'?'The Lab →':index>=0?'Next project →':group==='personal'||group==='lab'?continuation.title+' →':'GEO →'
  next.onclick=()=>show(continuation.id)
  const heading=(title,status)=>{
    $('#title').textContent=title
    $('#status').textContent=status
  }
  if(p){
    heading(p.title,p.status)
    if(stories[id])projectStory(p)
    else{
    create(copy,'strong',p.utility)
    create(copy,'p',p.summary)
    const rows = [['done','Built'],['decision','Key decision'],['current','In progress'],['planned','Planned']].filter(([key])=>p[key])
    if(rows.length){
      const progress=create(copy,'dl',null,{className:'progress'})
      for(const [key,label] of rows){
        create(progress,'dt',label)
        create(progress,'dd',p[key])
      }
    }
    addMedia(p)
    }
  } else if(id==='lab'||id==='personal'){
    heading(id==='lab'?'The Lab':'Personal Builds',id==='lab'?'Experiments':'For my own use')
    listGroup(id)
  } else if(id==='about'){
    heading('Himnish Singh','About')
    create(copy,'strong','I turn questions about consumer behaviour into products people can try.')
    create(copy,'p','I’m a PGDM student at MICA (2025–27), with experience at Escalent and L&T Strategy. I build AI tools to explore questions that come up in marketing and business.')
    create(copy,'p','I use AI coding tools to build prototypes, choose what to measure and test where the idea breaks. Start with Prominence for a marketing question or Daybreak for an experiment in collective behaviour.')
    create(links,'button','Explore GEO ↗',{onclick:()=>show('geo')})
    create(links,'button','Play Daybreak ↗',{onclick:()=>show('civilisation')})
    create(copy,'p','I keep a bucket list. On this site, every project you visit adds a layer to a print you can take with you.')
    create(links,'button','See my print ↗',{onclick:()=>show('print')})
  } else if(id==='print'){
    heading('Your print',route.length+' of 6 collected')
    if(route.length){
      const svg=printArt(route)
      art.innerHTML=svg
      create(copy,'strong','One layer for each stop, in the order you explored.')
      create(copy,'p',route.map(i=>destinations[i].title).join(' → '))
      create(links,'a','Save print ↓',{href:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),download:'Himnish-Singh-'+route.map(i=>i+1).join('')+'.svg'})
    } else {
      create(copy,'strong','Start with any cutout.')
      create(copy,'p','Each of the five projects and The Lab adds one layer to a poster. Choose your own order and save it at any point. Refreshing starts a new print.')
    }
  }
  if(initial){
    dialog.showModal()
    flow.pause(true)
    const b=opener.getBoundingClientRect()
    const x=b.left+b.width/2-innerWidth/2,y=b.top+b.height/2-innerHeight/2
    animate(dialog,[{transform:'translate('+x+'px,'+y+'px) scale(.34) rotate(-4deg)',borderRadius:'28%'},{transform:'none',borderRadius:'16px'}],360)
  }
  dialog.scrollTop=0
  $('.info').scrollTop=0
  $('#exit').focus({preventScroll:true})
  animate($('#title'),[{translate:'0 18px'},{translate:'0 0'}],340)
  if(!art.classList.contains("viewer"))animate(art.firstElementChild,[{rotate:'-16deg',scale:.68},{rotate:'0deg',scale:1}],480)
}
for(const b of document.querySelectorAll('[data-open]')){
  b.setAttribute('aria-haspopup','dialog')
  b.onclick=()=>show(b.dataset.open,b)
}
$('#exit').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog) dialog.close()}
dialog.onclose=()=>{
  copy.querySelectorAll('video').forEach(v=>v.pause())
  if(location.hash.startsWith('#project/'))history.replaceState(null,'','#work')
  document.title=homeTitle
  opener.focus({preventScroll:true})
  flow.pause(paused)
  wave(Math.max(0,pieces.indexOf(opener)))
}
updateMotion()

const homeTitle=document.title
function fromLink(){
  const id=location.hash.split('#project/')[1]
  if(projects.some(item=>item.id===id))show(id)
  else if(dialog.open)dialog.close()
}
window.addEventListener('hashchange',fromLink)
fromLink()
