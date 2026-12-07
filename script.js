const $=id=>document.getElementById(id);
const views=['home','spirituality','practices','contact'];
function route(){
  const v=views.includes(location.hash.slice(1))?location.hash.slice(1):'home';
  views.forEach(n=>$('v-'+n).classList.toggle('show',n===v));
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.dataset.v===v));
  $('menu').classList.remove('open');$('menuBtn').setAttribute('aria-expanded','false');
  window.scrollTo(0,0);
}
addEventListener('hashchange',route);route();
$('menuBtn').addEventListener('click',()=>$('menuBtn').setAttribute('aria-expanded',$('menu').classList.toggle('open')));
$('year').textContent=new Date().getFullYear();

// Breathing guide
{const orb=$('orb'),txt=$('orbText'),btn=$('breathBtn');let on=false,t=[];
const cycle=()=>{if(!on)return;orb.className='orb inhale';txt.textContent='Breathe in';
t.push(setTimeout(()=>{orb.className='orb hold';txt.textContent='Hold'},4000));
t.push(setTimeout(()=>{orb.className='orb exhale';txt.textContent='Breathe out'},6000));
t.push(setTimeout(cycle,12000))};
btn.addEventListener('click',()=>{on=!on;btn.textContent=on?'Stop':'Start breathing';
if(on)cycle();else{t.forEach(clearTimeout);t=[];orb.className='orb';txt.textContent='Press start'}})}

// Quotes
{const q=[['The quieter you become, the more you can hear.','Ram Dass'],['What you seek is seeking you.','Rumi'],['Smile, breathe and go slowly.','Thich Nhat Hanh'],['Wherever you are, be there totally.','Eckhart Tolle'],['Let go of what was, and welcome what is.','Traditional teaching']];
let i=new Date().getDate()%q.length;const show=()=>{$('quoteText').textContent='“'+q[i][0]+'”';$('quoteAuthor').textContent=q[i][1]};
$('newQuote').addEventListener('click',()=>{i=(i+1)%q.length;show()});show()}

// Timer
{let min=5,left=300,tick=null;const s=$('timerStart');
const draw=()=>{$('clock').textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0')};
const bell=()=>{try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.frequency.value=528;o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.3,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+4);o.start();o.stop(c.currentTime+4)}catch(e){}};
const reset=()=>{clearInterval(tick);tick=null;left=min*60;s.textContent='Begin';draw()};
$('durations').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;document.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));c.classList.add('active');min=+c.dataset.min;reset()});
s.addEventListener('click',()=>{if(tick){clearInterval(tick);tick=null;s.textContent='Resume';return}s.textContent='Pause';
tick=setInterval(()=>{left--;draw();if(left<=0){reset();bell();$('clock').textContent='Namaste'}},1000)});
$('timerReset').addEventListener('click',reset)}

// Contact form
$('contactForm').addEventListener('submit',e=>{e.preventDefault();const m=$('formMsg');
if(!$('name').value.trim()||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('email').value.trim())){m.textContent='Enter your name and a valid email address.';m.className='msg error';return}
m.textContent='Thank you. Your message is ready to send.';m.className='msg ok';e.target.reset()});
