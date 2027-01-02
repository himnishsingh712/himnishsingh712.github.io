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

function addMedia(p,hasViewer=false,hasLaunch=false){
  for(const image of [p.cover,...(p.gallery||[])].filter(Boolean)){
    create(copy,'img','',{src:image.src,alt:image.alt,loading:'lazy'})
  }
  if(p.video){
    const player=create(copy,'video','',{src:p.video.src,controls:true,preload:'none',playsInline:true})
    if(p.video.captions) create(player,'track','',{src:p.video.captions,kind:'captions',srclang:'en',label:'English',default:true})
  }
  for(const [key,label] of [['url','Visit project'],['demo','Open demo'],['repo','View source']]){
    if(key==='url'&&(hasLaunch||hasViewer&&p.category==='personal')) continue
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
  const notes=id==='field-notes'
  const log=id==='changelog'
  const link=log?'#changelog':notes?'#field-notes':p?'#project/'+p.id:'#work'
  dialog.dataset.route=link
  if(log||notes||p||location.hash==='#changelog'||location.hash==='#field-notes'||location.hash.startsWith('#project/'))history.replaceState(null,'',link)
  document.title=log?'Changelog · Himnish Singh':notes?'AI Field Notes · Himnish Singh':p?p.title+' · Himnish Singh':homeTitle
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
  } else if(log){
    heading('Changelog','Latest updates')
    for(const [date,text,target,label] of [
      ['2 Jan 2027','CrowdRead v2.1 audited and hardened for ₹0 reliability: cut live runs from 52.7s timeouts to 1.7s–6.0s with a 4-tier Gemini 3 circuit breaker, auto-compressed poster uploads, wired emotionalTone calibration, and verified desktop + 390 px mobile.','market-simulation','Explore CrowdRead'],
      ['29 Dec 2026','Onion V3 is live. Read offline and pick up on another paired device.','onion','Open the Onion story'],
      ['29 Dec 2026','Kinetic Lab now withholds four misleading angles. The nine projects passed all 144 fixed stress and task checks on replay.','kinetic-lab','See the test limits'],
      ['29 Dec 2026','HimFit now uses wake time to distinguish an afternoon sleep from one that crosses midnight.','health','Explore HimFit'],
      ['29 Dec 2026','Kalga Valley joins Island and Campus. Follow 19 fictional travellers through a winter storm.','civilisation','Play the simulations'],
      ['28 Dec 2026','Added V2 and V3 results side by side, with the original test cases and decisions behind the changes.','field-notes','Read AI Field Notes']
    ]){
      const entry=create(copy,'section')
      create(entry,'h3',date,{className:'noteGroup'})
      create(entry,'p',text)
      create(entry,'button',label+' ↗',{onclick:()=>show(target)})
    }
  } else if(notes){
    heading('AI Field Notes','Build diaries · Experiments · Playbook')
    create(copy,'strong','Where did the first version fall short?')
    create(copy,'p','I build with AI, then check the result against a question I can answer myself. These are the decisions I kept and the tests that changed my mind.')
    const note=(label,paragraphs,project)=>{
      const item=create(copy,'details',null,{className:'note'})
      create(item,'summary',label)
      for(const paragraph of paragraphs)create(item,'p',paragraph)
      if(project){
        const target=projects.find(p=>p.id===project)
        create(item,'button','Explore '+target.title+' ↗',{onclick:()=>show(project)})
      }
    }
    const group=title=>create(copy,'h3',title,{className:'noteGroup'})
    group('Build diaries')
    note('CrowdRead v2.1 · Reverse-engineering a 52.7-second production stall down to 3.3s',[
      'Re-testing the deployed AI Market Simulation app live caught a brutal failure: a single simulation stalled 52.7 seconds and returned HTTP 502. Direct model probes showed gemini-3.5-flash hanging past 16s and gemini-3-flash-preview burning dynamic thinking past 16s, while gemini-3.1-flash-lite with ThinkingLevel.MINIMAL answered in 3.7s.',
      'A full code audit uncovered six more silent bugs: 4 MB raw posters blew past Vercel’s 4.5 MB base64 body limit (HTTP 413 in A/B mode), JSON/Zod parsing sat outside the fallback loop, custom timestamped ICP IDs could silently drop, stacked bars could round to 101%, saved-run fallback buttons showed on form typos, and the Human Check emotionalTone dropdown was unwired.',
      'I shipped a 4-tier circuit-broken Gemini 3 chain, moved validation inside failover with safe trimming, added client canvas poster compression (2.8 MB A/B cap), 3-tier ICP resolution, largest-remainder 100% bar math, and live emotionalTone calibration. All 6 live flows (including A/B N=1,000 in 6.0s and PNG poster reading in 3.5s) plus desktop and 390 px mobile E2E passed with 0 errors.'
    ],'market-simulation')
    note('Portfolio hardening · Closing 20 real L2/L3 bugs across four builds',[
      'Running scoped L2/L3 stress ledgers across my four flagship tools exposed concrete bugs that unit tests missed: GEO credited “apple for breakfast” and “Air India Express”, Brand Twin let a passing duplicate hide a failing claim check while stalling 78s on primary model hangs, Agentic Commerce rounded ₹1,000.25 under a ₹1,000 cap, and CrowdRead missed Devanagari Hindi urgency.',
      'I fixed every deterministic parser, rubric, paise-math, entity-matching, Wikidata Q-ID and 18-second failover gap across all four repos, lifting GEO, Brand Twin and Agentic Commerce to 8/8 · 8/8 and CrowdRead to 8/8 · 7/8 (leaving the free-tier Gemini 503 spike honestly marked as a Miss).',
      'To protect live recruiter demos from transient free-tier 503 spikes without faking reliability, I added a clearly labelled one-click saved reference run fallback and Vercel Web Analytics across all three deployed Vercel apps.'
    ],'market-simulation')
    note('AI Market Simulation · Cutting a complex v1 into Brand ICP Crowds',[
      'My first version forced six fixed generic Indian profiles and dense KPI cards onto every ad. Stepping back, a real brand manager wants something much simpler: drop your ad, enter or auto-suggest your brand’s own Ideal Customer Profiles, and watch a crowd of 100 or 1,000 people split by traction.',
      'To keep 1,000-person crowds honest and ₹0 without running 1,000 slow API calls or faking numbers, one structured Gemini call evaluates three real archetypes per ICP (Eager, Pragmatic, Skeptical) while a deterministic stratified TypeScript engine models the paired crowd — with that method disclosed right under the dot matrix.',
      'Re-testing live verified all three v1 blind spots fixed (a 5-word chai slogan fell from 81 to 21 clarity, Hinglish urgency/COD fees jumped from 0 to 2 flags, predatory weight-loss risk climbed from 62 to 98) and tightened 3× repeatability on N=1,000 from ±19 pts down to ±2% traction.'
    ],'market-simulation')
    note('Agentic Commerce · From USD sliders to an Indian D2C URL checkup',[
      'My first version opened with dollar sliders, technical rubric labels and dark Schema.org JSON-LD boxes. When I stepped back as a marketer, it read like an engineer’s console rather than a tool an Indian brand manager would actually try.',
      'I rebuilt v2 around one URL bar in Indian Rupees (₹): paste any Indian D2C link to get deterministic AI Readability, Navigability and Shoppability scores plus a visual Before vs After Agentic storefront diff catching COD fees, pincode walls and unboxing-video return clauses.',
      'Live testing also caught gemini-3.5-flash hanging past Vercel’s 60-second limit. Adding an 18-second per-model timeout failover, a 40-case deterministic eval benchmark (62.5% → 100%) and a 1-click Paste Text fallback for bot-shielded marketplaces made the free-tier demo reliable.'
    ],'commerce')
    note('Brand Twin · Why scraping Nike gave me VideoJS as a brand font',[
      'My first extractor scraped raw website CSS and refused to infer anything not written verbatim on Wikipedia. On Nike, that left motion and visual identity half-empty while pulling a video-player library font into the brand typography.',
      'I added rendered homepage screenshots, filtered third-party CSS noise, and split every layer into Verified, Synthesized or Unobserved with a one-line basis. When four parallel Gemini calls tripped the 5-requests-per-minute free limit, I consolidated the rubric into one structured multimodal pass with cross-model fallback.',
      'In Stage 2, pasting a live campaign URL or uploading a short reel audits both visual and verbal drift against the twin and returns prioritized fixes tied to the exact layer that broke.'
    ],'brand')
    note('Daybreak · A fight over a room',[
      '“Two people disagreed” sounded like a story until I tried to explain what happened. The old event feed gave me the ending and skipped the decision.',
      'I cut routine updates and connected the journal to the simulation. In one run, Resident 11 challenged Resident 18 over a room at Mango Court. The claimant refused to share. Trust fell on both sides.',
      'Now I can check a claim against a building, a decision and a consequence. The journal screenshot preserves that particular run.'
    ],'civilisation')
    note('Civilisation · What changes when deliveries arrive?',[
      'To keep the island running without paying for an AI call on every turn, I gave each resident rules that weigh needs, personality and remembered encounters. I could carry that approach into a second environment.',
      'On the island, a shortage has to be solved locally. On the campus, supplies can come through an order gate. Housing and geography changed as well, so I can’t credit a difference in behaviour to deliveries alone.',
      'The cleaner test would keep one map and one starting population fixed, then switch deliveries on and off.'
    ],'civilisation')
    note('Prominence · The screenshot I could cherry-pick',[
      'In the fictional sunscreen report, the first ChatGPT sample for oily skin names SunVeil. The second omits it. I could make two opposing arguments by choosing which screenshot to present.',
      'I kept each reply under its question, alongside the mention rates and sample sizes. A reader can inspect both runs before deciding how convincing the aggregate is. The example demonstrates the calculation with invented answers.'
    ],'geo')
    note('HimFit · Monday’s workout, entered Wednesday',[
      'I sometimes write my workouts down before I enter them. If the app used the entry date, a late update could move an entire workout into the wrong week.',
      'I tied the log to the day of the workout. The question I still want to test is whether an empty day reads as rest or missing data.'
    ],'health')
    note('Prep Only · The question behind a CV bullet',[
      'I used to have the role description, research and CV open separately. Putting them together helped me see which claim I needed to defend.',
      'Take the practice claim that a campaign improved recall. A brand manager might ask who was supposed to remember it. An analyst might ask how I measured the change. I built the rehearsal around those follow-ups.'
    ],'prep')
    group('Experiments')
    note('02 · Find the missing mentions',[
      'Which answers mentioned a tracked competitor but left out SunVeil? I asked Claude Code, Gemini via Antigravity and Codex to add a filter to the same fictional GEO report.',
      'All three found exactly 5 of 14 answers. Each scored 8/8 for including every match, excluding the rest, showing the count, resetting, preserving the summary tables, opening the evidence, keyboard access and a 390px layout.',
      'The difference was how much I could learn at a glance. Claude kept the list compact and explained why the totals stayed the same. Gemini opened every match. Codex listed the competitors beside each result, so I could see who appeared without opening five answers.',
      'Codex needed a second launch. Its first session reported a rejected file read before producing any code. I verified the HTML against the original and passed it directly into a fresh session. I scored the first implementation from each tool with no revisions. Claude and Gemini ran once each. The live GEO report is unchanged.'
    ])
    note('01 · Can another assistant pick up the work?',[
      'I gave Claude Code and Gemini the same small assignment. Count the portfolio entries, identify the two personal builds and leave a note for Codex.',
      'Claude Code read the list but needed permission to write its note. I granted access to that file. The older Gemini CLI rejected my individual account after sign-in. Gemini wrote its note through Antigravity.',
      'Codex checked both files against the same revision. Both counted 6 work projects, 4 lab experiments and 2 personal builds. Both identified HimFit and Prep Only. This tested a handoff, not coding quality.'
    ])
    group('AI playbook')
    note('How I compare tools fairly',[
      'For a handoff, I ask for the starting revision, what changed, the test result and one next step. I verify the result before building on it.',
      'For a comparison, I give each assistant a fresh copy of the same files and decide what counts as correct in advance. I save the first attempt. A polished interface can still show the wrong answers.'
    ])
    create(links,'button','See the GEO project ↗',{onclick:()=>show('geo')})
    next.textContent='The Lab →'
    next.onclick=()=>show('lab')
  } else if(id==='lab'||id==='personal'){
    heading(id==='lab'?'The Lab':'Personal Builds',id==='lab'?'Experiments':'For my own use')
    listGroup(id)
  } else if(id==='about'){
    heading('Himnish Singh','About')
    create(copy,'strong','I turn questions about consumer behaviour into products people can try.')
    create(copy,'p','I’m a PGDM student at MICA (2025–27), with experience at Escalent and L&T Strategy. I build AI tools to explore questions that come up in marketing and business.')
    create(copy,'p','I use AI coding tools to build prototypes, choose what to measure and test where the idea breaks. Start with my three live apps — Brand Twin, Agentic Commerce and CrowdRead — or explore Prominence and Daybreak.')
    create(links,'button','Brand Twin ↗',{onclick:()=>show('brand')})
    create(links,'button','Agentic Commerce ↗',{onclick:()=>show('commerce')})
    create(links,'button','AI Market Simulation ↗',{onclick:()=>show('market-simulation')})
    create(links,'a','Email ↗',{href:'mailto:himnishsingh@gmail.com'})
    create(links,'a','LinkedIn ↗',{href:'https://www.linkedin.com/in/himnishsingh',target:'_blank',rel:'noopener noreferrer'})
    create(links,'a','GitHub ↗',{href:'https://github.com/himnishsingh712',target:'_blank',rel:'noopener noreferrer'})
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
  // A newer fragment can open before the previous close event runs.
  if(dialog.open)return
  copy.querySelectorAll('video').forEach(v=>v.pause())
  if(location.hash===dialog.dataset.route&&dialog.dataset.route!=='#work')history.replaceState(null,'','#work')
  document.title=homeTitle
  opener.focus({preventScroll:true})
  flow.pause(paused)
  wave(Math.max(0,pieces.indexOf(opener)))
}
updateMotion()

// Contact line under the name, so a visitor can reach out without opening About.
{
  const line=create($('.identity'),'p',null,{className:'contact'})
  create(line,'span','PGDM, MICA 2025–27')
  create(line,'a','Email',{href:'mailto:himnishsingh@gmail.com'})
  create(line,'a','LinkedIn ↗',{href:'https://www.linkedin.com/in/himnishsingh',target:'_blank',rel:'noopener noreferrer'})
}

const homeTitle=document.title
function fromLink(){
  const id=location.hash.split('#project/')[1]
  if(location.hash==='#changelog')show('changelog')
  else if(location.hash==='#field-notes')show('field-notes')
  else if(projects.some(item=>item.id===id))show(id)
  else if(dialog.open)dialog.close()
}
window.addEventListener('hashchange',fromLink)
fromLink()
