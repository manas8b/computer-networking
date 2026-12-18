function figure(title, content, type='', action='') {
  return `<figure data-demo="${type}">
    <button class="zoom square" title="Enlarge diagram" aria-label="Enlarge diagram">${icon('expand')}</button>
    <div class="canvas">${content}</div>
    <figcaption><div><b class="fig-no"></b><span class="fig-label">${title}</span></div>${action?`<button class="run" data-start="${action}">${icon('play')}${action}</button>`:''}</figcaption>
    <div class="live" aria-live="polite" hidden></div>
  </figure>`;
}
const flow = (labels, end='right')=>`<div class="flow">${labels.map((t,i)=>`<div class="block tone${i%4}">${t}</div>`).join(icon(end))}</div>`;
const blockRow = (blocks, name='')=>`<div class="blocks">${name?`<b>${name}</b>`:''}${blocks.map(([t,c,w=1])=>`<span class="tone${c}" style="flex:${w}">${t}</span>`).join('')}</div>`;
const field = (name,sub)=>`<strong>${name}</strong><small>${sub}</small>`;
function packetDiagram() {
  const images = [
    `<path d="M-40 24v-52q0-5 5-5h70q5 0 5 5v52" fill="#284778"/>
    <rect x="-34" y="-27" width="68" height="47" rx="1.8" stroke="none" fill="url(#display)"/>
    <path d="M-33-26h43L-17 19h-16z" fill="white" stroke="none" opacity=".12"/>
    <path d="M-49 25H49q0 8-7 8h-84q-7 0-7-8z" fill="#c4dcfb"/>
    <path d="M-8 27H8" stroke="#5370aa"/>`,
    `<path d="M-31 12v-38m62 38v-38" stroke-width="4"/>
    <path d="M-22-26Q0-46 22-26M-15-18Q0-32 15-18M-8-10Q0-17 8-10" fill="none" stroke="#2566ed" stroke-width="4.2"/>
    <circle cy="-3" r="2.5" fill="#2566ed" stroke="none"/>
    <path d="m-41 17 6-10q1-2 4-2h62q3 0 4 2l6 10" fill="url(#case)"/>
    <rect x="-41" y="16" width="82" height="17" rx="4.5" fill="#355a91"/>
    <path d="M-31 24.5h.1m7 0h.1m7 0h.1" stroke="#5af4bb" stroke-width="3.3"/>
    <path d="M14 24.5h15" stroke="#b1d6ff" stroke-width="3"/>`,
    `<path d="M-28 30C-56 30-60-9-32-13c5-34 54-34 59 0C56-16 60 30 29 30z" fill="url(#cloud)" stroke="#2666d5"/>
    <g stroke="#2366db" stroke-width="1.9" fill="none"><circle r="19"/><ellipse rx="8.5" ry="19"/><path d="M-19 0h38m-35-10q16 5 32 0m-32 20q16-5 32 0"/></g>`,
    `${series(3,i=>`<g transform="translate(0 ${i*25-26})">
      <rect x="-33" y="-10" width="66" height="21" rx="4" fill="url(#case)"/>
      <rect x="-26" y="-3.5" width="24" height="8" rx="2" fill="#375583" stroke-width="1.2"/>
      <circle cx="16" cy=".5" r="2.6" fill="#32cf9c" stroke="none"/><circle cx="24" cy=".5" r="2.6" fill="#428bfb" stroke="none"/>
    </g>`)}`
  ];
  const names = ['Laptop','Wi-Fi router','Internet','Web server'];
  return figure('A simple computer network', `<div class="devices">
    <svg class="network-media" viewBox="0 0 820 110" aria-hidden="true">
    <defs>${grad('display','#93d3ff','#2f75f8')+grad('case','#fff','#b4d2fa')+grad('cloud','#edf8ff','#9ecbff')}</defs>
    <g stroke="#367af5" stroke-width="2.35" stroke-linecap="round" fill="none">
    ${series(3,i=>`<g transform="translate(${102.5+i*205} 55)"><path d="M61 0h83" stroke-dasharray="5 6"/><path d="m67-5-7 5 7 5m72-10 7 5-7 5"/></g>`)}
    </g>
    ${images.map((item,i)=>`<g stroke="#203c6b" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" transform="translate(${102.5+i*205} 55)">
      <ellipse cy="40" rx="43" ry="4" stroke="none" fill="#4c81cd" opacity=".12"/>${item}</g>`).join('')}
    </svg><div class="device-names">${names.map(n=>`<span>${n}</span>`).join('')}</div>
    <span class="packet" hidden></span></div>`,'packet','Send packet');
}

function models() {
  const osi = ['Physical','Data link','Network','Transport','Session','Presentation','Application'];
  return figure('How the seven OSI layers map to TCP/IP', `<div class="layers">
    <b>OSI model</b><b>TCP/IP model</b>
    ${osi.reverse().map((n,i)=>`<span class="tone${i<3?0:i===3?1:i===4?2:3}" style="grid-area:${i+2}/1"><em>${7-i}</em>${n}</span>`).join('')}
    <span class="tone0" style="grid-area:2/2/5/3">${field('Application','HTTP, mail, DNS')}</span>
    <span class="tone1" style="grid-area:5/2">Transport</span>
    <span class="tone2" style="grid-area:6/2">Internet</span>
    <span class="tone3" style="grid-area:7/2/9/3">${field('Link','Ethernet, Wi-Fi')}</span>
  </div>`);
}
function sequence(title, a, b, steps, notes=[], demo='') {
  return figure(title, `<div class="sequence"><div class="peers"><b>${a}</b><b>${b}</b></div>
     ${steps.map(([msg,dir])=>`<div class="message ${dir}"><span>${msg}</span></div>`).join('')}
     <div class="peers"><i></i><i></i></div>
     ${notes.length?`<ol class="descriptions">${notes.map(t=>`<li>${t}</li>`).join('')}</ol>`:''}</div>`,demo, demo?'Step through':'');
}
function cables() {
  return figure('How guided media carry a signal', `<div class="cables">
  <div><svg viewBox="0 0 180 90" aria-hidden="true">
    <path d="M10 30${series(4,()=> 'q10-22 20 0t20 0')}" stroke-width="7" fill="none" stroke="#4380ed"/>
    <path d="M10 30${series(4,()=> 'q10 22 20 0t20 0')}" stroke-width="7" fill="none" stroke="#ea9242"/>
    <path d="M10 60${series(4,()=> 'q10 22 20 0t20 0')}" stroke-width="7" fill="none" stroke="#16a382"/>
    <path d="M10 60${series(4,()=> 'q10-22 20 0t20 0')}" stroke-width="7" fill="none" stroke="#83b5eb"/>
  </svg>${field('Twisted pair','Paired copper wires')}</div>
  <div><svg viewBox="0 0 180 90" aria-hidden="true">
    <path d="M8 45h72" stroke="#2d4876" stroke-width="49"/>
    <path d="M76 45h34" stroke="#819bbc" stroke-width="40"/><path d="M80 45h30" stroke="#d1dff3" stroke-dasharray="3 4" stroke-width="37"/>
    <path d="M110 45h33" stroke="#bad6f9" stroke-width="27"/><path d="M143 45h28" stroke="#e49a48" stroke-width="10"/>
  </svg>${field('Coaxial cable','Core, insulator and shield')}</div>
  <div><svg viewBox="0 0 180 90" aria-hidden="true">
    <path d="M9 45h162" stroke="#5189e6" stroke-width="48"/>
    <path d="M9 45h162" stroke="#c7eaff" stroke-width="32"/>
    <path d="m9 45 17-16 32 32 32-32 32 32 32-32 17 16" stroke="#2254d8" stroke-width="3" fill="none"/>
  </svg>${field('Optical fibre','Light guided by the core')}</div>
  </div>`);
}
function signalPath(i,bits) {
  const wave=(i,b,j)=>{
    const amp=i===0 && b===0 ? 5:16, cycles=i===1&&b?4:2, sign=i===2&&!b?-1:1;
    return series(81,k=>`${k||j?'L':'M'}${k+80*j} ${(25-sign*amp*Math.sin(2*Math.PI*cycles*k/80)).toFixed(2)}`);
  };
  return bits.map((b,j)=>wave(i,b,j)).join('');
}
function modes() {
  const bits=[1,0,1,1,0];
  return figure('Three ways to encode the same five bits', `<div class="waves">
    <div><b>Bits</b><div>${bits.map((b,i)=>`<button class="bit" aria-label="Bit ${i+1}" aria-pressed="${!!b}">${b}</button>`).join('')}</div></div>
    ${['ASK','FSK','PSK'].map((n,i)=>`<div><b>${n}</b><svg viewBox="0 0 400 50" aria-label="${n} waveform"><path d="M0 25H400" stroke="var(--line)"/><path class="signal" d="${signalPath(i,bits)}" fill="none" stroke="${['#3176f0','#0eab92','#9166e1'][i]}" stroke-width="1.8"/></svg></div>`).join('')}</div><small class="hint">Select any bit to switch between 0 and 1.</small>`,'waves');
}
function retransmission() {
  const frames=(label,lost,after,mode)=>blockRow([1,2,3,4,5].map((n,i)=>[n===lost?'× '+n:after.includes(n)?'↻ '+n:String(n),n===lost?'Loss':after.includes(n)?0:mode&&n>2?mode:1]),label);
  return figure('Frame 2 is lost in a window of five', `<div class="retry">
    ${frames('First send',2,[],3)}
    ${frames('Go-Back-N',0,[2,3,4,5])}
    ${frames('Selective Repeat',0,[2])}
    <div class="legend"><span>× Lost in transit</span><span>↻ Sent again</span></div></div>`);
}
function graph() {
  const nodes=[[50,119],[207,37],[207,201],[373,119],[537,119]];
  const edges=[[0,1,2],[0,2,6],[1,2,1],[1,3,5],[2,3,1],[2,4,8],[3,4,3]];
  return figure('Finding the least-cost path from A to E',`<svg viewBox="0 0 588 240" class="graph" aria-label="Weighted network with five routers A to E" role="img">
    ${edges.map(([i,j,c],k)=>{
      const [x,y]=nodes[i],[u,v]=nodes[j];
      return `<g class="edge e${k}"><path d="M${x} ${y}L${u} ${v}"/><g transform="translate(${(x+u)/2} ${(y+v)/2})"><circle r="14"/><text y="6">${c}</text></g></g>`;
    }).join('')}
    ${nodes.map(([x,y],i)=>`<g class="router r${i}" transform="translate(${x} ${y})"><circle r="24"/><text y="7">${'ABCDE'[i]}</text></g>`).join('')}
  </svg>`,'route','Trace route');
}
function dnsTree() {
  return figure('A resolver follows referrals for www.example.com',`<div class="dns">
    ${flow([field('Browser','Asks for an IP'),field('Resolver','Checks its cache')])}
    <div class="branches">${[field('1 · Root','Find .com'),field('2 · .com','Find example.com'),field('3 · Authoritative','Return the address')].map((s,i)=>`<div class="block tone${i+1}">${s}</div>`).join('')}</div>
  </div>`,'dns','Trace lookup');
}
