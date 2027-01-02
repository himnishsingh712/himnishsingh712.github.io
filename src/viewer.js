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
function renderTable(parent,headers,rows,className='evalTable'){
  const tableWrap=create(parent,'div',null,{className:'evalTableWrap'})
  tableWrap.tabIndex=0
  tableWrap.setAttribute('role','region')
  tableWrap.setAttribute('aria-label',headers.join(', '))
  const table=create(tableWrap,'table',null,{className})
  const thead=create(table,'thead')
  const hr=create(thead,'tr')
  for(const h of headers)create(hr,'th',h)
  const tbody=create(table,'tbody')
  for(const row of rows){
    const tr=create(tbody,'tr')
    for(const cell of row)create(tr,'td',String(cell))
  }
  return tableWrap
}
function renderEvalsSection(e,review){
  if(!e)return
  const wrap=create(copy,'section',null,{className:'evalSection'})
  create(wrap,'h3','Evals & System Decisions')
  if(review){
    const box=create(wrap,'div',null,{className:'challenge'})
    if(review.comparison){
      create(box,'h4','V2 → V3 · Same cases, two builds',{className:'evalHeadline'})
      const scores=create(box,'div',null,{className:'scoreCompare'})
      for(const [label,oldValue,newValue,total] of review.comparison){
        const line=create(scores,'div')
        create(line,'span',label)
        create(line,'strong',oldValue+'/'+total+' → '+newValue+'/'+total)
      }
      const all=create(box,'details',null,{className:'note allBuilds'})
      create(all,'summary','All nine projects · 96/144 → 144/144')
      create(all,'p','V2 passed 96 checks. V3 initially passed 140. After the camera guard was added, two runs of the same suite passed 144. L2 and L3 each rose from 48 to 72 out of 72. Withholding an unreliable angle counts as a pass. L1 remains separate at 359/360 on the original inputs.')
      const rows=projects.filter(p=>challenges[p.id]?.comparison).map(p=>[p.title,...challenges[p.id].comparison.map(([,a,b])=>a+' → '+b)])
      renderTable(all,['Project','L1 /40','L2 /8','L3 /8'],rows,'evalTable evalWideTable')
      create(all,'p','The tests target known issues. They do not measure success on unseen tasks or rank the products. CrowdRead has its own benchmark and is outside this comparison.')
    }else create(box,'b',review.score+' · '+review.date,{className:'evalHeadline'})
    create(box,'p',review.finding)
    create(box,'p','L2 tests robustness. L3 checks task quality. Each case counts once. These small samples do not estimate success rates in everyday use.',{className:'evalCaption'})
    const plan=create(box,'details',null,{className:'note roadmap',open:!review.comparison})
    create(plan,'summary',review.comparison?'Original V3 roadmap and targets':'V3 roadmap · proposed changes')
    for(const [order,basis,action,target] of review.steps){
      const step=create(plan,'div',null,{className:'step'})
      create(step,'strong',order+' · '+basis)
      create(step,'p',action)
      create(step,'p','Target · '+target,{className:'evalCaption'})
    }
    for(const [level,name] of [['L2','Stress tests'],['L3','Task quality']]){
      const rows=review.cases.filter(row=>row[0].startsWith(level))
      const details=create(box,'details',null,{className:'note challenges'})
      create(details,'summary',level+' · '+name+' · '+rows.filter(r=>r[4]==='Pass').length+'/8 passed')
      for(const [code,label,expected,actual,result,previous,priorResult] of rows){
        const item=create(details,'div',null,{className:'caseRow'})
        create(item,'b',code+' · '+(priorResult?priorResult+' → ':'')+result,{className:result==='Miss'?'miss':''})
        create(item,'p',label)
        create(item,'small','Expected '+expected+(priorResult?' · V2 '+previous+' · V3 ':' · Observed ')+actual)
      }
    }
    create(box,'p',review.scope,{className:'evalCaption'})
    create(box,'p',review.limit)
    create(wrap,'h3',review.comparison?'Original V2 scorecard and notes':e.local?'L1 · Implementation checks':'Earlier engineering and live results')
  }
  if(e.headline)create(wrap,'b',e.headline,{className:'evalHeadline'})
  if(e.metrics?.length){
    const grid=create(wrap,'div',null,{className:'evalGrid'})
    for(const [label,val] of e.metrics){
      const tile=create(grid,'div',null,{className:'evalTile'})
      create(tile,'span',label)
      create(tile,'strong',val)
    }
  }
  const addDetail=(title,build,open=false)=>{
    const d=create(wrap,'details',null,{className:'note evalNote',open})
    create(d,'summary',title)
    build(d)
  }
  const versions=e.local?['Earlier','Current']:['v1','v2']
  if(e.suite?.length){
    addDetail(e.local?'1 · Case results and availability':'1 · 40-case eval benchmark & live checks',d=>{
      renderTable(d,['Category',...versions,'What it validates'],e.suite)
      if(e.liveChecks?.length){
        create(d,'p',e.local?'Availability':'Live production checks:',{className:'evalSubhead'})
        const ul=create(d,'ul',null,{className:'evalList'})
        for(const [name,obs] of e.liveChecks){
          const li=create(ul,'li')
          create(li,'strong',name+': ')
          li.append(document.createTextNode(obs))
        }
      }
      if(e.allCases?.length){
        const sub=create(d,'details',null,{className:'evalSubDetails'})
        create(sub,'summary','Inspect all '+e.allCases.length+' individual test cases'+(e.local?'':' (ID · v1 → v2 · guardrail)'))
        renderTable(sub,['ID','Category','Scenario',...versions,e.local?'Expected':'Guardrail'],e.allCases,'evalTable evalCasesTable')
      }
    },true)
  }
  if(e.local)addDetail('2 · Earlier results and limits',d=>{
    create(d,'p',e.comparison)
    create(d,'p',e.next)
  })
  if(e.liveBenchmark?.rows?.length){
    addDetail('2 · Level 2 live production benchmark & honest gaps',d=>{
      if(e.liveBenchmark.summary)create(d,'p',e.liveBenchmark.summary,{className:'evalCaption'})
      renderTable(d,e.liveBenchmark.headers,e.liveBenchmark.rows,'evalTable evalWideTable')
      if(e.liveBenchmark.repeatability){
        create(d,'p','Repeatability check: '+e.liveBenchmark.repeatability,{className:'evalRouting'})
      }
      if(e.liveBenchmark.gaps?.length){
        create(d,'p','Honest gaps exposed (next version roadmap):',{className:'evalSubhead'})
        const ul=create(d,'ul',null,{className:'evalList'})
        for(const [gap,fix] of e.liveBenchmark.gaps){
          const li=create(ul,'li')
          create(li,'strong',gap+': ')
          li.append(document.createTextNode(fix))
        }
      }
    },true)
  }
  if(e.routing||e.stackTable?.length){
    addDetail('3 · Model routing, API stack & trade-offs',d=>{
      if(e.routing)create(d,'p',e.routing,{className:'evalRouting'})
      if(e.stackTable?.length){
        renderTable(d,['Layer','Chosen','Why chosen','Rejected & trade-off'],e.stackTable,'evalTable evalWideTable')
      }
    })
  }
  if(e.costTable?.length){
    addDetail('4 · Token economics, cost per task & observed latency',d=>{
      create(d,'p',e.costNote||'Actual cost today is ₹0 on free tiers. Paid-scale estimates use standard Gemini Flash API reference rates (~$0.15/1M input, ~$0.60/1M output; ₹85/USD).',{className:'evalCaption'})
      renderTable(d,['Workflow','Calls','Est. tokens (in / out)',e.local?'API cost':'Free cost',e.local?'API / 1k runs':'Paid / 1k runs',e.local?'p50 / p95':'Observed latency'],e.costTable,'evalTable evalWideTable')
    })
  }
  if(e.v1Fixes?.length){
    addDetail(e.local?'5 · Risks and safeguards':'5 · What broke in v1 → how I fixed it',d=>{
      renderTable(d,e.local?['Risk','Cause','Control','Evidence']:['Incident in v1','Root cause','v2 fix','Measured result'],e.v1Fixes,'evalTable evalWideTable')
    })
  }
  if(e.ownership?.length){
    addDetail(e.local?'6 · Product decisions and implementation':'6 · Ownership log: what I decided vs what AI built',d=>{
      renderTable(d,e.local?['Area','Product decision','Implementation']:['Decision area','What I decided (PM)','What AI executed'],e.ownership,'evalTable evalWideTable')
    })
  }
  if(e.qa)addDetail('7 · Interview questions',d=>{
    for(const [question,answer] of e.qa){create(d,'strong',question);create(d,'p',answer)}
  })
  return wrap
}
function projectStory(p){
  const s=stories[p.id]
  const concept=p.status==='Planned'
  const topic=create(copy,'div',s.field+(s.name?'  /  '+s.name:''),{className:'topic'})
  $('#title').before(topic)
  projectVisual(p,s)
  create(copy,'strong',p.utility)
  create(copy,'p',p.summary)
  if(s.glance){
    const box=create(copy,'dl',null,{className:'glance'})
    box.setAttribute('aria-label','At a glance')
    for(const [label,text] of [['What it does',s.glance[0]],['Result',s.glance[1]],['Limit',s.glance[2]]]){
      create(box,'dt',label)
      create(box,'dd',text)
    }
  }
  if(p.id==='onion'&&p.status==='Ready'&&p.url)create(copy,'a','Open Onion ↗',{href:p.url,target:'_blank',rel:'noopener noreferrer',className:'openOnion'})
  const review=challenges[p.id]
  let jump
  if(s.evals){
    const item=create(create(copy,'ul',null,{className:'evalList'}),'li')
    jump=create(item,'button','Evaluation check · '+(review?.comparison?'V2 → V3 · '+review.comparison.slice(1).map(([n,a,b])=>n.slice(0,2)+' '+a+'/8 → '+b+'/8').join(' · '):review?review.score+' · V3 roadmap':s.evals.headline),{className:'evalJump'})
  }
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
  const sectionEl=renderEvalsSection(s.evals,review)
  if(jump)jump.onclick=()=>{
    const summary=sectionEl.querySelector('summary')
    if(!summary.closest('.allBuilds'))summary.parentElement.open=true
    summary.focus({preventScroll:true})
    sectionEl.scrollIntoView({block:'start'})
  }
  if(s.evidence)create(copy,'p',s.evidence,{className:'evidence'})
  addMedia(p,!!s.shots,p.id==='onion')
  const share=create(links,'button','Copy project link')
  share.onclick=async()=>{
    try{await navigator.clipboard.writeText(location.href);share.textContent='Link copied ✓'}
    catch{const input=create(links,'input',null,{value:location.href,readOnly:true});input.setAttribute('aria-label','Project link');input.select()}
  }
}
const zoom=document.querySelector('#zoom')
zoom.querySelector('button').onclick=()=>zoom.close()
zoom.onclick=e=>{if(e.target===zoom)zoom.close()}
