// 鼠标跟随光
const root=document.documentElement;
addEventListener('pointermove',e=>{root.style.setProperty('--mx',e.clientX+'px');root.style.setProperty('--my',e.clientY+'px')},{passive:true});
document.querySelectorAll('.tile').forEach(t=>t.addEventListener('pointermove',e=>{
  const r=t.getBoundingClientRect();t.style.setProperty('--tx',(e.clientX-r.left)+'px');t.style.setProperty('--ty',(e.clientY-r.top)+'px');
}));

// 滚动浮现
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// 终端打字
const lines=[
  ['p','$ ls ~/AI项目 --portfolio'],
  ['','<span class="v">halo-studio/</span>      多 Agent 运营中台'],
  ['','<span class="v">ad-review/</span>        广告审核 · 4 轮评测'],
  ['','<span class="v">mugou/</span>            家具二选一 · 已上线'],
  ['','<span class="v">video-subtitle/</span>   20 语种字幕审核'],
  ['','<span class="v">zhide-ai/</span>         对话式求职助手'],
  ['c','… 以及 5 个实验室项目'],
  ['',''],
  ['p','$ eval --gate halo-studio'],
  ['','审核红线漏放 ........ <span class="ok">0</span>'],
  ['','必转人工漏转 ........ <span class="ok">0 / 311</span>'],
  ['','活动数字错误拦截 .... <span class="ok">15 / 15</span>'],
  ['ok','✓ gate passed — 分数未下降，允许上线'],
  ['',''],
  ['p','$ whoami'],
  ['w','设计出身的 AI 产品经理，会自己把方案跑起来'],
];
const term=document.getElementById('term');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function render(n,partial){
  return lines.slice(0,n).map(([c,t])=>c?`<span class="${c}">${t}</span>`:t).join('\n')+(partial!==undefined?'\n'+partial:'');
}
if(reduce){term.innerHTML=render(lines.length)}
else{
  let i=0;
  const next=()=>{
    if(i>=lines.length){term.innerHTML=render(i)+'<span class="caret">▍</span>';return}
    const [c,t]=lines[i];
    if(c==='p'){ // 命令逐字打出
      let k=0;const plain=t;
      const tick=()=>{k++;term.innerHTML=render(i,`<span class="p">${plain.slice(0,k)}</span><span class="caret">▍</span>`);
        if(k<plain.length)setTimeout(tick,28+Math.random()*40);else{i++;setTimeout(next,260)}};
      tick();
    }else{i++;term.innerHTML=render(i);setTimeout(next,t?70:140)}
  };
  setTimeout(next,500);
}

// 图片放大
document.querySelectorAll('.thumbs img').forEach(img=>img.addEventListener('click',()=>{
  const lb=document.createElement('div');lb.className='lb';lb.innerHTML=`<img src="${img.src}" alt="">`;
  lb.onclick=()=>{lb.classList.remove('on');setTimeout(()=>lb.remove(),250)};
  document.body.appendChild(lb);requestAnimationFrame(()=>lb.classList.add('on'));
}));
