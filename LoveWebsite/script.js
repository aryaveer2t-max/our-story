const stars=document.getElementById('stars');
for(let i=0;i<180;i++){
 let s=document.createElement('div');s.className='star';
 s.style.left=Math.random()*100+'vw';s.style.top=Math.random()*100+'vh';
 stars.appendChild(s);
}
const env=document.querySelector('.env');
env.onclick=()=>{
 document.getElementById('envelope').classList.add('hidden');
 document.getElementById('content').classList.remove('hidden');
 document.getElementById('music').play().catch(()=>{});
 let msg="Hey Beautiful... ❤️";
 let i=0;
 let t=setInterval(()=>{
  document.getElementById('typing').textContent+=msg[i++];
  if(i>=msg.length){clearInterval(t);}
 },90);
 setTimeout(()=>document.getElementById('rose').style.opacity=1,1500);
 setTimeout(()=>document.getElementById('rose').style.transform='scale(1)',1500);
 setTimeout(()=>document.getElementById('love').style.opacity=1,3200);
 setTimeout(()=>document.getElementById('letter').style.opacity=1,4800);
 setInterval(makeHeart,180);
 setTimeout(fireworks,5200);
};
function makeHeart(){
 let h=document.createElement('div');
 h.className='heart';
 h.textContent=['❤️','💕','💖','💗'][Math.floor(Math.random()*4)];
 h.style.left=Math.random()*100+'vw';
 h.style.top='100vh';
 document.body.appendChild(h);
 setTimeout(()=>h.remove(),6000);
}
function fireworks(){
 for(let i=0;i<120;i++){
  let f=document.createElement('div');
  f.className='fire';f.textContent='✨';
  f.style.left='50vw';f.style.top='45vh';
  f.style.setProperty('--x',(Math.random()*600-300)+'px');
  f.style.setProperty('--y',(Math.random()*600-300)+'px');
  document.body.appendChild(f);
  setTimeout(()=>f.remove(),1000);
 }
}
document.getElementById('more').onclick=()=>{
 document.getElementById('content').classList.add('hidden');
 document.getElementById('final').classList.remove('hidden');
};