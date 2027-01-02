// Shown instead of a blank canvas when the browser can't draw 3D (WebGL off, blocked or unsupported).
// The script tag carries the world's name and an optional screenshot from assets/approved.
(function(){
  var tag=document.currentScript
  var world=tag.dataset.world||'this world'
  var still=tag.dataset.still
  var shown=false
  function show(){
    if(shown)return
    shown=true
    var box=document.createElement('div')
    box.setAttribute('role','alert')
    box.style.cssText='position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;background:#10302d;color:#f5f1ea;font:16px/1.5 system-ui,sans-serif;overflow:auto'
    var card=document.createElement('div')
    card.style.cssText='max-width:720px;text-align:center'
    var h=document.createElement('h1')
    h.textContent='This browser can’t show '+world+' in 3D'
    h.style.cssText='font-size:22px;margin:0 0 8px'
    var p=document.createElement('p')
    p.textContent='The simulation needs WebGL, which is turned off or blocked here. Chrome, Edge, Safari or Firefox with hardware acceleration on will open it.'
    p.style.margin='0 0 16px'
    card.append(h,p)
    if(still){
      var img=document.createElement('img')
      img.src=still
      img.alt='A still of '+world+' from an earlier run'
      img.style.cssText='width:100%;height:auto;border-radius:12px;margin:0 0 16px'
      card.append(img)
    }
    var back=document.createElement('a')
    back.href='../../#project/civilisation'
    back.textContent='← Back to the portfolio'
    back.style.cssText='display:inline-block;padding:12px 18px;border-radius:999px;background:#9fe8bf;color:#10302d;font-weight:600;text-decoration:none'
    card.append(back)
    box.append(card)
    document.body.append(box)
    back.focus()
  }
  function supported(){
    try{
      var c=document.createElement('canvas')
      return !!(window.WebGLRenderingContext&&(c.getContext('webgl2')||c.getContext('webgl')))
    }catch(e){return false}
  }
  function watch(){
    if(!supported())return show()
    // A check can pass and the real context still fail; the bundles then print an error into their status line.
    var status=document.getElementById('boot')||document.getElementById('loading')
    if(!status)return
    var seen=function(){if(/webgl/i.test(status.textContent||''))show()}
    new MutationObserver(seen).observe(status,{childList:true,characterData:true,subtree:true})
    seen()
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch)
  else watch()
})()
