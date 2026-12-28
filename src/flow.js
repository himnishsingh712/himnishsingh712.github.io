// Sample a continuous curve by arc length. Dots detach and rejoin its moving rails.
function createFlow(board,canvas) {
  const ctx=canvas.getContext('2d')
  const path=document.createElementNS('http://www.w3.org/2000/svg','path')
  const palette=['#9affed','#b4a1ff','#e4e4ff','#6bd6ff']
  const dots=Array.from({length:820},(_,i)=>({
    lane:i%5-2, speed: .000019+(i%5)*.000003, seed:Math.random(), offset:Math.random()
  }))
  let samples=[],w,h,raf,paused=false,elapsed=0,prev=0,mouse=null,burst=-3000
  const scale=()=>Math.min(1,w/900)
  function resize(){
    const d=Math.min(window.devicePixelRatio||1,2)
    w=canvas.clientWidth;h=canvas.clientHeight
    canvas.width=w*d;canvas.height=h*d
    ctx.setTransform(d,0,0,d,0,0)
    const phone=h>w
    path.setAttribute('d',phone?
      'M-30 58 C130 -15 202 89 185 173 S-23 277 12 151 S315 -33 344 83 S243 213 194 232 S33 316 60 396 S390 458 342 259 S106 362 218 467 S420 543 415 482':
      'M-80 392 C94 623 522 301 387 101 S-24 112 70 286 S485 162 571 288 S395 634 243 498 S820 123 882 278 S781 562 1026 583 S1330 140 1115 58 S759 238 977 326 S1290 275 1370 410')
    const len=path.getTotalLength(),sx=w/(phone?360:1280),sy=h/(phone?540:600)
    samples=Array.from({length:1600},(_,i)=>{
      let at=i/1600*len,a=path.getPointAtLength(at),b=path.getPointAtLength(at+1)
      let angle=Math.atan2((b.y-a.y)*sy,(b.x-a.x)*sx)
      return {x:a.x*sx,y:a.y*sy,nx:-Math.sin(angle),ny:Math.cos(angle)}
    })
    draw()
  }
  function draw(){
    if(!samples.length)return
    ctx.clearRect(0,0,w,h)
    const t=elapsed*.001,s=scale(),phase=(elapsed-burst)/1100
    const wave=phase<1?Math.sin(phase*Math.PI):0
    for(let lane=-1;lane<=1;lane++){
      ctx.beginPath()
      for(let j=0;j<samples.length;j+=3){
        let p=samples[j],a=(lane*7+6*Math.sin(j*.032-t*2+lane))*s
        ctx.lineTo(p.x+p.nx*a,p.y+p.ny*a)
      }
      ctx.strokeStyle=lane===0?'#9affed94':'#b3b2ff65'
      ctx.lineWidth=lane===0?1.15:.65;ctx.stroke()
    }
    for(let i=0;i<dots.length;i++){
      const dot=dots[i],u=(dot.offset+elapsed*dot.speed)%1,p=samples[Math.floor(u*samples.length)]
      let amount=Math.pow(.5+.5*Math.cos(u*61-t*2.6),4)
      let spread=(dot.lane*6+Math.sin(u*112+t*1.6)*9+(dot.seed-.5)*(amount*122+wave*230))*s
      let x=p.x+p.nx*spread,y=p.y+p.ny*spread
      if(mouse){
        const dx=x-mouse.x,dy=y-mouse.y,q=Math.max(0,1-(dx*dx+dy*dy)/50000)
        x-=dx*q*.58;y-=dy*q*.58
      }
      const r=(i%13===0?2.25:1.24)*(.6+dot.seed*.55)*(.68+s*.32)
      ctx.fillStyle=palette[i%4];ctx.globalAlpha=.38+dot.seed*.62
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
      if(i%13===0){ctx.globalAlpha=.13;ctx.beginPath();ctx.arc(x,y,r*3,0,Math.PI*2);ctx.fill()}
    }
    ctx.globalAlpha=1
  }
  function step(now){
    if(now-prev>=1000/45){elapsed+=Math.min(60,now-prev);prev=now;draw()}
    raf=requestAnimationFrame(step)
  }
  function pause(value){
    paused=value;cancelAnimationFrame(raf)
    if(!paused&&!document.hidden)raf=requestAnimationFrame(step)
  }
  document.addEventListener('visibilitychange',()=>pause(paused))
  board.addEventListener('pointermove',e=>{
    const rect=canvas.getBoundingClientRect()
    mouse={x:e.clientX-rect.left,y:e.clientY-rect.top}
  })
  board.addEventListener('pointerleave',()=>mouse=null)
  new ResizeObserver(resize).observe(canvas)
  return {pause,pulse(){burst=elapsed}}
}
