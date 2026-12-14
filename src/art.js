// Shared drawing vocabulary for the board, project spreads and downloadable print.
const repeat = (n, draw) => Array.from({length:n}, (_,i)=>draw(i)).join('')
const inks = ['#c2c5f1','#b2cfc7','#dba9b8','#b6b0d8','#a9c2db','#e5bc99']
const paper = [
  // A continuous scalloped contour
  'M50 3 Q60 -4 67 8 Q80 0 81 16 Q97 10 92 28 Q106 30 96 43 Q108 51 95 59 Q104 74 88 74 Q93 91 77 85 Q75 102 62 92 Q51 108 42 94 Q27 103 26 87 Q10 94 13 78 Q-2 80 6 64 Q-6 57 5 48 Q-6 37 9 33 Q0 18 18 20 Q16 4 32 12 Q37 -2 50 3Z',
  'M21 1 H78 C108 1 107 99 78 99 H21 C-7 99 -7 1 21 1',
  'M0 91V55C0 -17 100 -17 100 55V91Q100 100 92 100H8Q0 100 0 91',
  'M12 0 H88 Q100 0 100 18V36 Q90 50 100 64V82 Q100 100 88 100H12Q0 100 0 82V64 Q10 50 0 36V18 Q0 0 12 0',
  'M0 18 Q8 0 17 6 T34 6 T51 6 T68 6 T85 6 Q100 0 100 18 V82 Q100 100 84 94 T67 94 T50 94 T33 94 T16 94 Q0 100 0 82Z',
  'M16 1 H84 C105 1 105 99 84 99H16C-5 99 -5 1 16 1'
]
function shape(i,color){
 switch(i%6){
 case 0:return repeat(19,k=>'<ellipse cx="230" cy="250" rx="102" ry="196" transform="rotate('+k*9.47+' 230 250)" fill="none" stroke="'+color+'" stroke-width="4"/>')
 case 1:return repeat(12,k=>'<rect x="91" y="111" width="278" height="278" rx="28" transform="rotate('+k*6+' 230 250) scale(1)" stroke="#191918" stroke-width="3" fill="'+color+'"/>')
 case 2:return repeat(24,k=>'<path d="M215 167L220 '+(k%2?70:32)+'H240L245 167Z" fill="'+color+'" transform="rotate('+k*15+' 230 250)"/>')
 case 3:return repeat(28,k=>'<rect x="'+(52+k*13)+'" y="'+(138+67*Math.sin(k/4))+'" width="'+(k%2?5:11)+'" height="224" rx="3" fill="'+color+'"/>')
 case 4:return repeat(12,k=>'<path d="M42 '+(90+k*28)+'q47 -48 94 0t94 0t94 0t94 0" stroke="'+color+'" stroke-width="11" fill="none"/>')
 default:return repeat(16,k=>'<ellipse cx="230" cy="174" rx="54" ry="124" fill="none" stroke="'+color+'" stroke-width="5" transform="rotate('+k*22.5+' 230 250)"/>')
 }}

function emblem(i){
  return '<svg class="mark" aria-hidden="true" viewBox="0 0 460 500">'+shape(i,'currentColor')+'</svg>'
}
function illustration(i,monogram=false){
  const center=monogram ? '<text x="230" y="290" text-anchor="middle" fill="#eee9de" font-family="Arial" font-weight="700" font-size="114" letter-spacing="-10">HS</text>' :
    '<g class="layer reverse"><g transform="translate(230 250) scale(.32) translate(-230 -250)">'+shape(i+2,'#f6efdf')+'</g></g>'
  return '<svg viewBox="0 0 460 500"><g class="field"><g class="layer">'+shape(i,inks[i%6])+'</g>'+center+'</g></svg>'
}
function printArt(route){
 const sequence=route.map(i=>String(i+1).padStart(2,'0')).join(' · ') || 'Your first mark'
 const layers=route.map((i,j)=>{
   const x=[270,550,280,555,350,485][j], y=[370,475,685,855,850,584][j]
   const angle=(i*23+j*71)%180-90
   return '<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+(j>=4?.68:1.08)+') translate(-230 -250)">'+shape(i,inks[i])+'</g>'
 }).join('')
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 1160" width="840" height="1160" fill="#fff8ed" font-family="Arial,sans-serif">
 <rect width="840" height="1160" fill="#211e30"/>
 <text x="50" y="87" font-weight="bold" font-size="62" letter-spacing="-4">Himnish Singh</text>
 <text x="787" y="84" text-anchor="end" font-size="24">Cutouts / ${route.length} of 6</text>
 <path d="M50 120H790M50 1040H790" stroke="#fff8ed"/>
 <svg x="0" y="122" width="840" height="916" viewBox="0 122 840 916">${layers}</svg>
 <text x="50" y="1107" font-size="30">${sequence}</text>
 <text x="790" y="1107" text-anchor="end" font-family="Georgia,serif" font-style="italic" font-size="28">Strategy × Marketing × AI</text></svg>`
}
