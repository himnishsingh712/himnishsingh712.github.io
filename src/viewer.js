function example(parent,id){
  const box=create(parent,'div',null,{className:'exercise'})
  const choices=create(box,'div',null,{className:'choices'})
  const stage=create(box,'div',null,{className:'stage'})
  stage.setAttribute('aria-live','polite')
  function render(i){
    stage.replaceChildren()
    Array.from(choices.children).forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)))
    if(id==='health'){
      create(stage,'h3',i?'Lunch · 22 g of protein':'Back training · weekly sets')
      const data=i?[['Dal',12],['Curd',6],['Rice',4]]:[['Week 1',6],['Week 2',9],['Week 3',8]]
      const note=create(stage,'p')
      data.forEach(([label,n],k)=>{
        const b=create(stage,'button',null,{className:'bar'})
        create(b,'span',label)
        const track=create(b,'i')
        track.style.setProperty('--fill',100*n/12+'%')
        create(b,'strong',n+(i?' g':' sets'))
        b.onclick=()=>{
          stage.querySelectorAll('.bar').forEach(el=>el.setAttribute('aria-pressed',String(el===b)))
          note.textContent=i?label+' contributes '+Math.round(n/22*100)+'% of this example meal’s protein.':['Two sessions · 3 + 3 sets','Three sessions · 3 + 3 + 3 sets','Two sessions · 4 + 4 sets'][k]
        }
        if(k===1)b.click()
      })
    }else{
      create(stage,'p','Practice claim · “Our campaign improved brand recall.”')
      create(stage,'h3',i?'How did you measure the change?':'Who did you want to remember the brand?')
      const action=create(stage,'button','Reveal follow-up +')
      const detail=create(stage,'p',i?'Were the two groups comparable before the campaign?':'Which part of the creative would you keep for a second audience?',{hidden:true})
      action.setAttribute('aria-expanded','false')
      action.onclick=()=>{
        detail.hidden=!detail.hidden
        action.textContent=detail.hidden?'Reveal follow-up +':'Hide follow-up −'
        action.setAttribute('aria-expanded',String(!detail.hidden))
      }
    }
  }
  const labels=id==='health'?['Training','Nutrition']:['Brand strategy','Analytics']
  labels.forEach((label,i)=>create(choices,'button',label,{onclick:()=>render(i)}))
  render(0)
}
function projectVisual(p,s){
  if(!s.shots)return
  art.replaceChildren()
  art.removeAttribute('aria-hidden')
  art.classList.add('viewer')
  const sample=['health','prep'].includes(p.id)
  const tabs=create(art,'div',null,{className:'switcher'})
  const screen=create(art,'div',null,{className:'screen'})
  const caption=create(art,'p',null,{className:'caption'})
  const items=sample?[[null,'Try example','Interactive illustration · fictional data'],...s.shots]:s.shots
  function select(i){
    Array.from(tabs.children).forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)))
    screen.replaceChildren()
    const [key,label,desc]=items[i]
    caption.textContent=desc
    if(key){
      const image=create(screen,'button',null,{className:'enlarge'})
      image.setAttribute('aria-label','Enlarge '+label)
      create(image,'img',null,{src:'assets/approved/'+key+'.webp',alt:desc})
      create(image,'span','Expand ⤢')
      image.onclick=()=>{
        const zoom=document.querySelector('#zoom')
        zoom.querySelector('img').src=image.firstChild.src
        zoom.querySelector('img').alt=desc
        zoom.showModal()
        zoom.scrollLeft=(zoom.scrollWidth-zoom.clientWidth)/2
      }
    }else example(screen,p.id)
  }
  items.forEach((e,i)=>create(tabs,'button',e[1],{onclick:()=>select(i)}))
  caption.setAttribute('aria-live','polite')
  select(0)
  const actions=create(art,'div',null,{className:'launch'})
  for(const [label,slug] of s.actions||[])create(actions,'a',label+' ↗',{href:'demo/'+slug+'/',target:'_blank',rel:'noopener'})
  if(sample&&p.url)create(actions,'a','Open '+p.title+' ↗',{href:p.url,target:'_blank',rel:'noopener noreferrer'})
}
function projectStory(p){
  const s=stories[p.id]
  const concept=p.status==='Planned'
  const topic=create(copy,'div',s.field+(s.name?'  /  '+s.name:''),{className:'topic'})
  $('#title').before(topic)
  projectVisual(p,s)
  create(copy,'strong',p.utility)
  create(copy,'p',p.summary)
  const section=(title,body)=>{
    if(!body)return
    const group=create(copy,'section')
    create(group,'h3',title)
    create(group,'p',body)
    return group
  }
  section('What I built',p.done)
  section(concept?'How I’d test it':'Under review',s.approach)
  if(p.decision){
    const block=section('Decision journal',p.decision)
    block.className='journal'
    if(s.decisionTitle)block.firstChild.after(create(block,'b',s.decisionTitle))
  }
  section('Open decision',s.question)
  section('In progress',p.current)
  section('Try this',s.experiment)
  section('Next experiment',p.planned)
  if(s.evidence)create(copy,'p',s.evidence,{className:'evidence'})
  addMedia(p,!!s.shots)
  const share=create(links,'button','Copy project link')
  share.onclick=async()=>{
    try{await navigator.clipboard.writeText(location.href);share.textContent='Link copied ✓'}
    catch{const input=create(links,'input',null,{value:location.href,readOnly:true});input.setAttribute('aria-label','Project link');input.select()}
  }
}
const zoom=document.querySelector('#zoom')
zoom.querySelector('button').onclick=()=>zoom.close()
zoom.onclick=e=>{if(e.target===zoom)zoom.close()}
