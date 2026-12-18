const icons = {
  logo: '<path fill="#81baff" stroke="none" d="m1 16 11-5 11 5v2L12 23 1 18z"/><path fill="#407cff" stroke="none" d="m1 11 11-5 11 5v2L12 18 1 13z"/><path fill="#2059ef" stroke="none" d="M1 6 12 1l11 5v2l-11 5L1 8z"/><path stroke="#fff" stroke-width="1.3" d="m1 7.5 11 5 11-5M1 12.5l11 5 11-5"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5 5"/>',
  moon: '<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>',
  sun: '<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  print: '<path d="M6 8V3h12v5M6 18H3V9a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v9h-3M6 14h12v7H6zM17 11h1"/>',
  bookmark: '<path d="M6.5 3h11A1.5 1.5 0 0 1 19 4.5V21l-7-4.5L5 21V4.5A1.5 1.5 0 0 1 6.5 3Z"/>',
  globe: '<circle cx="12" cy="12" r="9.4"/><ellipse cx="12" cy="12" rx="4.2" ry="9.4"/><path d="M3 12h18"/>',
  signal: '<path d="M2 12h4l3-8 5 16 3-8h5"/>',
  link: '<path d="m10 13.8 4-4m-3.8-1.4 3.4-3.5a4.2 4.2 0 0 1 6 6l-3.4 3.5m-2.4 1.2-3.5 3.5a4.2 4.2 0 1 1-6-6l3.5-3.5"/>',
  route: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4m-7 4v-4h14v4"/>',
  app: '<rect x="2.8" y="3.5" width="18.4" height="17" rx="2"/><path d="M3 9h18M6 6.3h.2m3 0h.2"/>',
  book: '<path d="M12 6c-2-2-6-2-10-2v15q6-.8 10 1 4-1.8 10-1V4q-7 0-10 2v14"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6.7V12l3.8 2.2"/>',
  chart: '<path d="M10 3a9 9 0 1 0 11 11H10zM14 2.5v7.6h7.5A9 9 0 0 0 14 2.5z"/>',
  right: '<path d="m9 6 6 6-6 6"/>', left:'<path d="m15 6-6 6 6 6"/>',
  expand: '<path d="M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4"/>',
  play: '<path d="M6 4.6 19 12 6 19.4z" fill="currentColor"/>',
  reset: '<path d="M3 5v6h6M3.5 10a8.5 8.5 0 1 1 .6 6"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  bulb: '<path d="M8 15.4C1 9 6 2.5 12 2.5s11 6.5 4 12.9V17H8zM9 20h6m-5 2h4"/>',
  check: '<path d="m4 12 5 5L20 6"/>'
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icons[name]}</svg>`;
const series = (n, draw) => Array.from({length:n}, (_, i)=>draw(i)).join('');
const grad = (id,a,b,x=0.35) => `<linearGradient id="${id}" x2="${x}" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

// All illustrations use local vector geometry, so labels and lines stay sharp in print.
function heroArt(unit) {
  const server = series(3,i=>`<g transform="translate(0 ${34-i*33})">
    <path fill="url(#side)" d="m339 107 58-25 48 22v23l-57 26-49-23z"/>
    <path fill="url(#shelf)" d="m339 107 57 24v23l-57-24z"/>
    <path fill="url(#edge)" d="m396 131 49-27v23l-49 27z"/>
    <path fill="url(#white)" d="m339 107 49-27 57 24-49 27z"/>
    <path d="m344 114 46 20v13l-46-20z" fill="#173b96" stroke="none"/>
    <path d="m348 120 10 4.4" stroke="#72dcff" stroke-width="2.3"/>
    <path d="m379 134 .1.1m5 2 .1.1" stroke="#65ffc5" stroke-width="3" stroke-linecap="round"/>
    <path d="m403 134 28-15m-28 19 28-15" stroke="#4476eb" stroke-width="1.8"/>
  </g>`);
  const laptop = `<g transform="translate(1 1)">
    <path d="m20 155 78 39 54-27v5l-54 28-78-39z" fill="#5387ee"/>
    <path d="m20 155 51-25 81 37-54 27z" fill="url(#white)"/>
    <path fill="#a2c5fa" d="m71 130 1-68q1-3 5-2l77 36q3 1 2 7l-4 64z"/>
    <path d="m67 131 2-65q0-4 4-4l77 36q3 1 3 5l-2 65z" fill="#21489e"/>
    <path d="m72 128 2-60 74 34-2 60z" fill="url(#screen)" stroke="none"/>
    <g stroke="#fff" fill="none" stroke-width="2.6" transform="matrix(1 .46 0 1 110 115)" stroke-linecap="round">
      <path d="M-15-4Q0-18 15-4m-25 5q10-10 20 0M-5 6Q0 1 5 6"/><circle fill="white" r="1.2" cy="11"/>
    </g>
    <path d="m77 70 23 11-13 53-15-7z" fill="#fff" opacity=".1" stroke="none"/>
    <g transform="matrix(1 .463 -1 .5 71 136)" stroke="none">
      ${series(4,j=>series(11,i=>`<rect width="5.3" height="4" rx=".65" x="${i*6.45}" y="${j*5.55}" fill="#3f6bc4"/>`))}
      <rect x="25" y="24" width="21" height="11" rx="1" fill="#b6d1fd" stroke="#74a2f5" stroke-width="0.7"/>
    </g>
  </g>`;
  const globe = `<g transform="translate(249 92) rotate(12)">
    <circle r="68" fill="url(#ocean)" stroke="#3175f6" stroke-width="1.3"/>
    <g clip-path="url(#world)" stroke="none" fill="url(#land)">
    <path d="m-76-4 9-33 28-30 31-6 13 11-17 3-5 6 7 2-6 9-14 5-3 7 10 5 7-3 9 4 1 11-7 2-6 11-6 4 4 10-5-3-8-11-8-6-8-1-7-11-3 6 3 13 10 9 10 5 7 9-2 6-10-12-14-5-8-10zM-8-66l26 3 7 6-11 8-4 12-10-4 5-10-10-7zM-30 15l9-1 10 4 4 7 13 1 3 8-4 7-8 5-7 12 1 11-5-1-7-12-4-19-7-7-3-8z"/>
    <path d="M17-10l4-7 11-2-4-5 2-6 9 3-3-8-8-1 8-16 20-10 28 41-5 46-9 2-16-13-6-13-4 2 2 5-9-2-3-9-6-2-3 7-11-3zM13 4l12-5 10 3 8 9 8 4 7 2-8 8-3 14-8 8-3 7-10-1-5-13 1-11-11-2-8-9 2-8z"/>
    </g>
    <g fill="none" stroke="#fff" opacity=".5" stroke-width=".85">
      <ellipse rx="34" ry="68"/><ellipse rx="56" ry="68"/><path d="M0-68V68M-68 0Q0 18 68 0M-61-30Q0-11 61-30M-61 30Q0 48 61 30M-42 53Q0 63 42 53M-42-53Q0-43 42-53"/>
    </g>
    <path d="M-59-26Q0-94 42-24Q6-7-14 32Q-35-12-59-26L-19-12Q-4-28 42-24L51 29" fill="none" stroke="#fff" stroke-width="1.4"/>
    ${[[-59,-26],[-19,-12],[-14,32],[42,-24],[51,29]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.1" fill="white" stroke="#3276fc" stroke-width="1.4"/>`).join('')}
    <path d="M-67 8C-131 58-21 29 51-25Q95-60 62-46" stroke="#3678f6" fill="none" stroke-width="1.8"/>
    <circle cx="79" cy="-43" r="4" fill="#195efa" stroke="white"/>
  </g>`;
  const variants = [globe,
    `<g transform="translate(249 99)" stroke="url(#screen)" fill="none" stroke-linecap="round" stroke-width="11">${[24,46,69].map(r=>`<path d="M-${r} 0A${r} ${r} 0 0 1 ${r} 0" transform="rotate(45) translate(0 0)" stroke-dasharray="${1.57*r} 300" stroke-dashoffset="0"/>`).join('')}<path d="M0 0v55m-24 0L0 0l24 55m-38-18h28" stroke-width="6"/><circle r="8" fill="white"/></g>`,
    `<g transform="translate(249 17)" stroke="#2966e3" stroke-width="2">${series(3,i=>`<path d="M-74 ${95-i*30}l74-35 74 35-74 35z" fill="${['#356efa','#86baff','url(#white)'][i]}"/>`)}<path d="m-21 32 22-10 23 10-23 11z" fill="#76adff" /></g>`,
    `<g transform="translate(249 92)"><path d="M0-60 64 43H-64L0-60 0 5l64 38M0 5l-64 38" stroke="#4382ef" stroke-width="3" fill="none"/>${[[0,-55],[0,6],[57,43],[-57,43]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="url(#screen)" stroke="white" stroke-width="3"/>`).join('')}</g>`,
    `<g transform="translate(190 37)"><rect width="117" height="106" fill="url(#white)" rx="8"/><path d="M0 23h117" /><path d="M10 12h1m8 0h1m8 0h1" stroke-width="4" stroke-linecap="round"/><rect x="22" y="43" width="73" height="44" rx="3" fill="url(#screen)"/><path d="m23 45 35 23 36-23" stroke="#eee" fill="none" stroke-width="2"/></g>`];
  return `<svg class="hero-art" viewBox="0 0 495 232" aria-hidden="true">
  <defs>
    ${grad('ocean','#f9fdff','#87c6ff')+grad('land','#68adff','#0643dc')+grad('white','#ffffff','#e4f1ff')+grad('side','#477cf4','#1640af')+grad('shelf','#c7e3ff','#8dbdff')+grad('edge','#91c4ff','#4075ef')+grad('screen','#69c8ff','#1e5af4',.8)}
    <clipPath id="world"><circle r="67.7"/></clipPath>
    <filter id="blur" x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="6"/></filter>
  </defs>
  <g fill="none" stroke="#94bffe" stroke-width="1.15">
    <path d="M17 127 2 134m5-22 89-43 31 14 55-27M7 170l91 44 44-22 73 37m65-11 142-69 32 14 35-17m-38-68 40 19m-218 9 95-47 30 14 64-32M175 101l-45-22" stroke-dasharray="3.5 4"/>
    <path d="M57 126 7 151m449-89-109 55 108 51 20-10M106 47l-36 17M293 210l33 16 52-26 34 16 77-37" opacity=".6"/>
    <path d="m141 158 46 22 64-31 81 38 70-35M249 145v42l-53 26-67-33M196 172l-42-20m142 20 53-27" stroke="#407df5" stroke-width="2"/>
    <path d="m192 178 59-29 81 38 70-35" stroke="#f4fbff" stroke-width="2.4" stroke-dasharray="4 8"/>
    ${[[181,177],[198,212],[332,187],[455,167],[129,82],[314,172],[356,65],[141,192]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.2" fill="#4285ff" stroke="white"/>`).join('')}
  </g>
  <g fill="#6595ed" opacity=".28" filter="url(#blur)"><ellipse cx="96" cy="178" rx="61" ry="19"/><ellipse cx="392" cy="161" rx="57" ry="24"/><ellipse cx="249" cy="167" rx="62" ry="13"/></g>
  <g stroke="#2761cf" stroke-width="1.25" stroke-linejoin="round">
    <ellipse cx="249" cy="168" rx="62" ry="14" fill="none" stroke="#98c5ff"/>
    <ellipse cx="249" cy="166" rx="43" ry="9" fill="#94bfff" stroke="white"/>
    <path d="M123 55c-20 0-20-24-3-25 4-23 35-23 39 1 18-2 20 24 3 24Z" stroke="#82b5fc" fill="url(#white)"/>
    <path d="M330 49c-13 0-12-16-2-17 4-16 25-15 27 1 11-1 12 16 1 16Z" stroke="#8cbafd" fill="white"/>
    ${variants[unit-1]}${laptop}${server}
    <g fill="#3382fb" stroke="none">${[[43,84],[173,38],[311,205],[450,67],[473,115],[161,203],[23,186]].map(([x,y],i)=>`<path transform="translate(${x} ${y}) scale(${i%2?.75:1})" d="M0-6Q0 0 6 0Q0 0 0 6Q0 0-6 0Q0 0 0-6"/>`).join('')}</g>
  </g></svg>`;
}
