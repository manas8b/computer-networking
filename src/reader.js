const $ = (sel, root=document)=>root.querySelector(sel);
const $$ = (sel,root=document)=>Array.from(root.querySelectorAll(sel));
const main=$('main'), panel=$('#panel'), rail=$('#rail');
const mobile=matchMedia('(max-width: 900px)');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const number=n=>String(n).padStart(2,'0');
const escapeHTML=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const store={
  read(key, fallback) {
    try { return JSON.parse(localStorage.getItem('cn-'+key)) ?? fallback; }
    catch { return fallback; }
  },
  write(key, data) {
    try { localStorage.setItem('cn-'+key, JSON.stringify(data)); } catch { /* session-only mode */ }
  }
};
const bookmarks=new Set(store.read('saved',[]));
let current=0, activeTopic='', zoomed=null;
const unitName=u=>u===4?'Network & Transport':units[u-1].title;
const outline=[];
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
if (navigator.platform.includes('Mac')) $('kbd').textContent='⌘ K';

function setTheme(isDark){
  document.documentElement.classList.toggle('dark',isDark);
  const btn=$('#theme');
  btn.innerHTML=icon(isDark?'sun':'moon');
  btn.title=isDark?'Light mode':'Dark mode';
  btn.setAttribute('aria-label',btn.title);
}
setTheme(store.read('dark',false));
$('#theme').onclick=()=>{
  const dark=!document.documentElement.classList.contains('dark');
  setTheme(dark);
  store.write('dark',dark);
};

function buildCourse() {
  units.forEach((unit,i)=>{
    const u=i+1;
    $('#unitnav').insertAdjacentHTML('beforeend',`<a href="#unit-${u}" class="unit-link">
      <span class="unit-ico">${icon(unit.icon)}</span><span><small>Unit ${number(u)}</small>${unitName(u)}</span>${icon('right')}</a>`);
    const article=document.createElement('article');
    article.id='unit-'+u;
    article.hidden=true;
    article.innerHTML=`<div class="hero">
        <div class="hero-copy"><span class="tag">Unit ${number(u)}</span><h1>${unit.title}</h1>
        <div class="meta"><span>${icon('clock')}${unit.hours} hours</span><i></i><span>${icon('chart')}${unit.weight}% weightage</span><i></i><span>${icon('book')}${unit.topics.length} topics</span></div>
        </div>
        ${heroArt(u).replaceAll('id="','id="unit'+u+'-').replaceAll('url(#','url(#unit'+u+'-')}
      </div>
      ${unit.topics.map((t,j)=>`<section id="topic-${u}-${j+1}" aria-labelledby="h-${u}-${j+1}">
        <div class="title-row"><h2 id="h-${u}-${j+1}"><span>${u}.${j+1}</span>${t.title}</h2>
        <button class="save square">${icon('bookmark')}</button></div>
        ${t.html}</section>`).join('')}
      <nav class="pager" aria-label="More units">
      ${i?`<a href="#unit-${i}">${icon('left')}<span><small>Unit ${number(i)}</small>${unitName(i)}</span></a>`:''}
      ${u<units.length?`<a href="#unit-${u+1}"><span><small>Unit ${number(u+1)}</small>${unitName(u+1)}</span>${icon('right')}</a>`:''}
      </nav>`;
    main.appendChild(article);
    $$('section',article).forEach((s,j)=>{
      const t=unit.topics[j];
      const body=$$('p,li,h3,td,th,.fig-label',s).map(e=>e.textContent.trim()).join(' ').replace(/\s+/g,' ');
      outline.push({id:s.id,u,j,title:t.title,nav:t.nav,body});
    });
    $$('.fig-no',article).forEach((b,j)=>b.textContent=`Fig. ${u}.${j+1}`);
  });
  refreshBookmarks();
}

function refreshBookmarks(){
  $$('.save').forEach(btn=>{
    const on=bookmarks.has(btn.closest('section').id);
    btn.title=on?'Remove from saved':'Save topic';
    btn.setAttribute('aria-label',btn.title);
    btn.setAttribute('aria-pressed',on);
  });
  $('#saved').classList.toggle('has-items',bookmarks.size>0);
}
function menu(open){
  $('#menu').setAttribute('aria-expanded',open);
  $('#menu').innerHTML=icon(open?'close':'menu');
  $('#shade').hidden=!open;
  document.body.classList.toggle('nav-open',open);
  rail.inert=mobile.matches && !open;
  main.inert=open;
}
$('#menu').onclick=()=>menu($('#shade').hidden);
$('#shade').onclick=()=>menu(false);
mobile.addEventListener('change',()=>menu(false));
function updateReading(){
  const list=$$('article:not([hidden]) section');
  if(!list.length) return;
  let id=list[0].id;
  const edge=window.innerHeight*.24;
  list.forEach(s=>{if(s.getBoundingClientRect().top<=edge)id=s.id;});
  if(window.innerHeight+scrollY>=document.documentElement.scrollHeight-8)id=list.at(-1).id;
  if(activeTopic===id)return;
  activeTopic=id;
  $$('#topicnav a').forEach(link=>{
    if(link.hash==='#'+id)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
function navigate(){
  if(panel.open)closePanel();
  menu(false);
  const match=location.hash.match(/^#(unit|topic)-([1-5])(?:-(\d+))?$/);
  const u=match?Number(match[2]):1;
  const target=match?.[1]==='topic'?document.getElementById(location.hash.slice(1)):null;
  if(current!==u){
    current=u;
    activeTopic='';
    document.title=unitName(u)+' · Computer Networking';
    $$('article').forEach((a,i)=>a.hidden=i!==u-1);
    $$('.unit-link').forEach((a,i)=>{
      if(i===u-1)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    $('#topicnav').innerHTML=outline.filter(t=>t.u===u).map(t=>`<a href="#${t.id}">${t.nav}</a>`).join('');
    rail.scrollTop=0;
  }
  if(target)target.scrollIntoView({block:'start'});
  else scrollTo(0,0);
  updateReading();
}
window.addEventListener('hashchange',navigate);
window.addEventListener('scroll',updateReading,{passive:true});
window.addEventListener('resize',updateReading);
document.addEventListener('click',e=>{
  const anchor=e.target.closest('a[href^="#"]');
  if(anchor&&anchor.hash!=='#reading'){
    if(panel.open)closePanel();
    menu(false);
    if(anchor.hash===location.hash){e.preventDefault();navigate();}
    main.focus({preventScroll:true});
  }
  const save=e.target.closest('.save');
  if(save){
    const id=save.closest('section').id;
    if(bookmarks.has(id))bookmarks.delete(id);else bookmarks.add(id);
    store.write('saved',[...bookmarks]);
    refreshBookmarks();
  }
  const zoom=e.target.closest('.zoom');
  if(zoom)enlarge(zoom.closest('figure'));
  const bit=e.target.closest('.bit');
  if(bit){
    const waves=bit.closest('.waves');
    bit.textContent=bit.textContent==='0'?'1':'0';
    bit.setAttribute('aria-pressed',bit.textContent==='1');
    const bits=$$('.bit',waves).map(b=>Number(b.textContent));
    $$('.signal',waves).forEach((path,i)=>path.setAttribute('d',signalPath(i,bits)));
  }
  const demo=e.target.closest('.run');
  if(demo)demonstrate(demo.closest('figure'));
});

function closePanel(){
  if(zoomed){
    const {fig,placeholder}=zoomed;
    placeholder.replaceWith(fig);
    zoomed=null;
  }
  panel.close();
  panel.innerHTML='';
  document.body.classList.remove('modal-open');
}
function openPanel(name,title,contents){
  menu(false);
  panel.className=name;
  panel.innerHTML=`<div class="dialog-top"><h2 id="panel-title">${title}</h2>
    <button class="square dismiss" title="Close" aria-label="Close">${icon('close')}</button></div>${contents}`;
  $('.dismiss',panel).onclick=closePanel;
  document.body.classList.add('modal-open');
  panel.showModal();
}
panel.oncancel=e=>{e.preventDefault();closePanel();};
panel.onclick=e=>{
  if(e.target!==panel)return;
  const r=panel.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel();
};
function enlarge(fig){
  const placeholder=document.createElement('div');
  placeholder.style.height=fig.offsetHeight+'px';
  placeholder.style.margin=getComputedStyle(fig).margin;
  fig.replaceWith(placeholder);
  zoomed={fig,placeholder};
  openPanel('enlarged',$('.fig-label',fig).textContent,'');
  panel.appendChild(fig);
}
function library(search){
  openPanel('library',search?'Search topics':'Saved topics',
    (search?`<label class="searchbox">${icon('search')}<input autofocus type="search" aria-label="Search all five units" placeholder="Search all five units" autocomplete="off"></label>`:'')+
    '<div class="results"></div>');
  const input=$('input',panel),results=$('.results',panel);
  function render() {
    const q=(input?.value||'').trim().toLowerCase();
    const tokens=q.split(/\s+/);
    const items=outline.flatMap(t=>{
      if(!search)return bookmarks.has(t.id)?[{...t,score:0}]:[];
      const name=[t.title,t.nav].join(' ').toLowerCase();
      const full=(name+' '+t.body+' unit '+t.u+' '+unitName(t.u)).toLowerCase();
      if(!tokens.every(x=>full.includes(x)))return [];
      const score=name.includes(q)?3:tokens.some(x=>name.includes(x))?2:full.includes(q)?1:0;
      return [{...t,score}];
    }).sort((a,b)=>b.score-a.score);
    results.innerHTML=items.map(t=>{
      let preview='';
      if(q){
        const pos=t.body.toLowerCase().indexOf(tokens[0]);
        if(pos>=0){
          const start=Math.max(0,pos-43);
          preview=`<small>${start?'…':''}${escapeHTML(t.body.slice(start,pos))}<mark>${escapeHTML(t.body.slice(pos,pos+tokens[0].length))}</mark>${escapeHTML(t.body.slice(pos+tokens[0].length,pos+78))}…</small>`;
        }
      }
      return `<div class="result"><a href="#${t.id}"><em>${t.u}.${t.j+1}</em><div><b>${t.title}</b><span>Unit ${number(t.u)} · ${unitName(t.u)}</span>${preview}</div></a>${search?icon('right'):`<button class="remove square" data-id="${t.id}" aria-label="Remove saved topic">${icon('close')}</button>`}</div>`;
    }).join('')||`<div class="empty">${icon(search?'search':'bookmark')}<b>${search?'No matching topics':'No saved topics yet'}</b>${search?'Try a shorter term, like TCP or routing.':'Use the bookmark beside any topic to save it here.'}</div>`;
    results.scrollTop=0;
  }
  results.onclick=e=>{
    const b=e.target.closest('.remove');
    if(b){bookmarks.delete(b.dataset.id);store.write('saved',[...bookmarks]);refreshBookmarks();render();}
  };
  if(input){input.oninput=render;input.focus();}
  panel.onkeydown=e=>{
    if(!panel.classList.contains('library'))return;
    const links=$$('.result a',results);
    if(e.key==='Enter'&&e.target===input){e.preventDefault();links[0]?.click();}
    if((e.key==='ArrowDown'||e.key==='ArrowUp')&&links.length){
      e.preventDefault();
      const i=links.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1);
      if(i<0&&input)input.focus();else links[(i+links.length)%links.length].focus();
    }
  };
  render();
}
$('#search').onclick=()=>library(true);
$('#saved').onclick=()=>library(false);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    e.preventDefault();
    if(panel.open)closePanel();
    else menu(false);
  }
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault();
    if(panel.open)closePanel();
    library(true);
  }
});
$('#print').onclick=()=>{
  openPanel('print-options','Print study notes',`<div class="choices"><button id="current-print">Unit ${number(current)} · ${unitName(current)}</button><button id="all-print">All five units</button></div>`);
  $('.choices',panel).onclick=e=>{
    if(e.target.tagName!=='BUTTON')return;
    document.body.classList.toggle('print-all',e.target.id==='all-print');
    closePanel();
    window.print();
  };
};
window.addEventListener('beforeprint',()=>{if(panel.open)closePanel();menu(false);});
window.addEventListener('afterprint',()=>document.body.classList.remove('print-all'));

function demonstrate(fig) {
  const kind=fig.dataset.demo,button=$('.run',fig),info=$('.live',fig);
  info.hidden=false;
  if(kind==='packet'){
    const packet=$('.packet',fig);
    const messages=[
      'The laptop creates a packet addressed to the web server.',
      'The router reads the destination and forwards the packet to the Internet provider.',
      'Routers across the Internet forward the packet one hop at a time.',
      'The server receives the request and sends a response back to the laptop.'
    ];
    const labels=$$('.device-names span',fig);
    button.disabled=true;
    packet.hidden=false;
    packet.style.transition='none';
    packet.style.left='12.5%';
    void packet.offsetWidth;
    packet.style.transition=reduced.matches?'none':'left 0.84s ease-in-out';
    function hop(i){
      labels.forEach((l,j)=>l.classList.toggle('now',j===i));
      info.textContent=messages[i];
      if(i<3){
        setTimeout(()=>{packet.style.left=(12.5+25*(i+1))+'%';},550);
        setTimeout(()=>hop(i+1),1450);
      }else{
        button.disabled=false;
        packet.hidden=true;
        button.innerHTML=icon('reset')+'Replay';
      }
    }
    hop(0);
    return;
  }
  const route=kind==='route';
  const messages=kind==='dns'?[
    'The browser needs the address for www.example.com and asks the local resolver.',
    'The recursive resolver checks its cache. Here there is no saved answer.',
    'A root server returns the names of the servers responsible for .com.',
    'A .com server refers the resolver to the name servers for example.com.',
    'An authoritative server replies with the requested address record.',
    'The resolver stores the answer for its TTL and returns the address to the browser.'
  ]:route?[
    'Start at A with cost 0. The nearest neighbour is B at cost 2.',
    'Settle B. The cost to C falls from 6 to 2 + 1 = 3.',
    'Settle C. The best cost to D is now 3 + 1 = 4.',
    'Settle D. Reaching E through D costs 4 + 3 = 7.',
    'The path A → B → C → D → E costs 7. All five distances are final.'
  ]:$$('.descriptions li',fig).map(li=>li.textContent);
  const i=Number(fig.dataset.step||0)%messages.length;
  if(kind==='dns'){
    $$('.dns .block',fig).forEach((block,j)=>block.classList.toggle('now',i===5?j<2:i===j));
  }else if(route){
    $$('.router,.edge',fig).forEach(el=>el.classList.remove('now'));
    for(let j=0;j<=i;j++){
      $('.r'+j,fig).classList.add('now');
      if(j>0)$('.e'+[0,2,4,6][j-1],fig).classList.add('now');
    }
  }else{
    $$('.message',fig).forEach((m,j)=>m.classList.toggle('now',i===j));
  }
  info.textContent=`${i+1}/${messages.length} · ${messages[i]}`;
  fig.dataset.step=i+1;
  button.innerHTML=i+1===messages.length?icon('reset')+'Restart':'Next step'+icon('right');
}
buildCourse();
navigate();
