/* Rolling Wrench AI Ultimate Command Center
   GitHub Pages-ready frontend shell with tokenized themes, SVG icons,
   ghost engine backgrounds, module routing, quote builder, AI demo, and state persistence. */

const SUPABASE_URL = "https://uxpkqwcmvtqvubibbrek.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV4cGtxd2NtdnRxdnViaWJicmVrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcyMzk4NjQsImV4cCI6MjA5MjgxNTg2NH0.afiaSFqkRFEXW5nPQVRXKZcpKkS6iF3T_hTQC2P15HQ";
const API_URL = `${SUPABASE_URL}/functions/v1/oracle-parts-search`;

const $ = id => document.getElementById(id);
const icon = (paths, extra='') => `<svg ${extra} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const Icons = {
  menu: icon('<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>'),
  bell: icon('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>'),
  gear: icon('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1A2 2 0 1 1 7.2 4l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.6V3a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.6h.2a1.7 1.7 0 0 0 1.9-.3l.1-.1A2 2 0 1 1 20 7.2l-.1.1a1.7 1.7 0 0 0-.3 1.9v.2a1.7 1.7 0 0 0 1.6 1H21a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.4.6z"/>'),
  search: icon('<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'),
  scan: icon('<path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2"/><path d="M7 12h10"/><path d="M8 8v8M12 8v8M16 8v8"/>'),
  truck: icon('<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>'),
  parts: icon('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.65 1.65 0 0 0 15 19.4a1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6 1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09A1.65 1.65 0 0 0 15 4.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.14.31.14.69 0 1"/>'),
  fault: icon('<path d="M22 12h-4l-3 8L9 4l-3 8H2"/>'),
  repair: icon('<path d="M14.7 6.3a4 4 0 0 0-5.66 5.66L3 18v3h3l6.04-6.04a4 4 0 0 0 5.66-5.66l-2.12 2.12-3-3z"/>'),
  quote: icon('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M12 18v-6"/><path d="M9 15h6"/>'),
  work: icon('<rect x="4" y="4" width="16" height="18" rx="2"/><path d="M9 2h6v4H9z"/><path d="M8 11h8M8 15h8"/>'),
  invoice: icon('<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M8 7h8M8 11h8M8 15h5"/>'),
  clock: icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  camera: icon('<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>'),
  gps: icon('<path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/>'),
  brain: icon('<path d="M9 3a3 3 0 0 0-3 3v1a3 3 0 0 0-2 5 3 3 0 0 0 2 5v1a3 3 0 0 0 5 2.2V3.8A3 3 0 0 0 9 3z"/><path d="M15 3a3 3 0 0 1 3 3v1a3 3 0 0 1 2 5 3 3 0 0 1-2 5v1a3 3 0 0 1-5 2.2V3.8A3 3 0 0 1 15 3z"/>'),
  suppliers: icon('<path d="M16 3l5 5-11 11H5v-5z"/><path d="M14 5l5 5"/>'),
  ai: icon('<rect x="5" y="7" width="14" height="12" rx="3"/><path d="M12 3v4M8 11h.01M16 11h.01M9 15h6"/>'),
  reports: icon('<path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="5"/><rect x="12" y="8" width="3" height="9"/><rect x="17" y="5" width="3" height="12"/>'),
  gateway: icon('<path d="M4 12h16M12 4v16"/><circle cx="12" cy="12" r="9"/>'),
  cloud: icon('<path d="M17.5 19H7a5 5 0 0 1-.7-9.95A7 7 0 0 1 19.5 12 3.5 3.5 0 0 1 17.5 19z"/>'),
  bluetooth: icon('<path d="M7 7l10 10-5 4V3l5 4L7 17"/>'),
  home: icon('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>'),
  more: icon('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),
  emergency: icon('<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),
  lock: icon('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>')
};

const Themes = [
  ['theme-elite','Command Center','#F97316'],['theme-industrial','Industrial Flight','#D97706'],['theme-night','Night Ops','#22C55E'],['theme-heavy','Heavy Duty','#3B82F6'],['theme-warroom','AI War Room','#A855F7'],['theme-recovery','Roadside Recovery','#EF4444'],['theme-blackout','Premium Blackout','#9CA3AF'],['theme-oem','OEM Master Tech','#0EA5E9'],['theme-titanium','Titanium Grid','#06B6D4'],['theme-ultimate','Ultimate Gold','#F59E0B']
];
const Engines = [
  ['engine-cummins','Cummins','Cummins X15'],['engine-detroit','Detroit','Detroit DD15'],['engine-paccar','PACCAR','PACCAR MX-13'],['engine-cat','CAT','CAT C15'],['engine-navistar','International','International A26'],['engine-volvo','Volvo/Mack','Volvo D13']
];

const Modules = [
  ['VIN Lookup','Decode VIN, ESN, CPL & more','truck'],['Parts Lookup','Search OEM parts & diagrams','parts'],['Fault Doctor','AI powered fault diagnostics','fault'],['Repair HUD','Step-by-step repair guidance','repair'],['Smart Quotes','Create quotes & estimates','quote'],
  ['Work Orders','Create, manage & track jobs','work'],['Invoices','Create invoices & send','invoice'],['Time Clock','Track time, jobs & labor','clock'],['Camera / OCR','Scan codes, parts & docs','camera'],['DOT / GPS','GPS, routes, ELD & location','gps'],
  ['Repair Memory','Saved repairs, history & notes','brain'],['Suppliers','Parts suppliers & contacts','suppliers'],['Schedule','Ask AI for help, advice & more','ai'],['Reports','Analytics & performance','reports'],['Settings','App settings & preferences','gear'],['Emergency','Roadside assist workflow','emergency']
];

let clockRunning = true;
let clockSeconds = 10053;

function injectIcons(){
  const map = {'icon-menu':'menu','icon-bell':'bell','icon-gear':'gear','icon-search':'search','icon-scan':'scan','icon-gateway':'gateway','icon-brain':'brain','icon-cloud':'cloud','icon-bluetooth':'bluetooth','nav-home':'home','nav-doctor':'fault','nav-parts':'parts','nav-repair':'repair','nav-more':'more'};
  Object.entries(map).forEach(([id,key]) => { if($(id)) $(id).innerHTML = Icons[key]; });
  $('truckSvg').innerHTML = truckSvg();
}
function buildModules(){
  const grid = $('moduleGrid'); if(!grid) return;
  grid.innerHTML = Modules.map(([title,desc,key]) => `<button class="module-card" onclick="handleModule('${title.replace(/'/g,"\\'")}')"><span>${Icons[key] || Icons.gear}</span><b>${title}</b><small>${desc}</small></button>`).join('');
}
function buildSettings(){
  const tg = $('themeGrid'); const eg = $('engineGrid'); if(!tg||!eg) return;
  const activeTheme = localStorage.getItem('rw_theme') || 'theme-ultimate';
  const activeEngine = localStorage.getItem('rw_engine') || 'engine-cummins';
  tg.innerHTML = Themes.map(([cls,name,color]) => `<button class="theme-pill ${cls===activeTheme?'active':''}" onclick="setTheme('${cls}')"><i style="--pill:${color}"></i>${name}</button>`).join('');
  eg.innerHTML = Engines.map(([cls,name]) => `<button class="theme-pill ${cls===activeEngine?'active':''}" onclick="setEngine('${cls}')"><i style="--pill:var(--accent-main)"></i>${name}</button>`).join('');
}
function setTheme(theme){
  document.body.classList.remove(...Themes.map(t=>t[0]));
  document.body.classList.add(theme);
  localStorage.setItem('rw_theme',theme);
  buildSettings();
}
function setEngine(engine){
  document.body.classList.remove(...Engines.map(e=>e[0]));
  document.body.classList.add(engine);
  localStorage.setItem('rw_engine',engine);
  setGhostEngine(engine);
  buildSettings();
}
function setGhostEngine(engine){
  const bg = $('engineGhost'); if(!bg) return;
  const color = getComputedStyle(document.body).getPropertyValue('--accent-main').trim() || '#f59e0b';
  const label = (Engines.find(e=>e[0]===engine)||Engines[0])[1];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='900' height='900' viewBox='0 0 900 900'><rect width='900' height='900' fill='none'/><g fill='none' stroke='${color}' stroke-width='14' opacity='.75'><path d='M160 520h120v-90h70v-85h260v85h90v90h-78v92H238v-92z'/><path d='M250 340h110v-85h280v85M310 610v75M420 610v75M530 610v75M640 610v75M340 430h230M340 500h310M190 520v-70l-55-35v-95h95l50 70M710 518l58-35v-90l-58-34'/><circle cx='260' cy='720' r='44'/><circle cx='640' cy='720' r='44'/><path d='M370 235h150M395 190h100'/></g><text x='450' y='162' text-anchor='middle' font-family='Arial Black' font-size='68' fill='${color}' opacity='.42'>${label.toUpperCase()}</text></svg>`;
  bg.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
function truckSvg(){
  return icon('<path d="M2 15h2l2-5h10l2 5h4v3h-2a2 2 0 0 1-4 0H8a2 2 0 0 1-4 0H2z"/><path d="M6 10l2-4h6l2 4M8 10v5M16 10v5"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>','width="88" height="64"');
}
function showScreen(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  ( $(id) || $('generic') ).classList.add('active');
  document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.remove('active'));
  if(id==='home') document.querySelector('.bottom-nav button:nth-child(1)').classList.add('active');
  if(id==='settings') document.querySelector('.bottom-nav button:nth-child(5)').classList.add('active');
  $('sideMenu')?.classList.remove('open');
  scrollTo({top:0,behavior:'smooth'});
}
function toggleSideMenu(){ $('sideMenu')?.classList.toggle('open'); }
function handleModule(title){
  const routes = { 'VIN Lookup':'truck', 'Schedule':'ai', 'Smart Quotes':'invoice', 'Invoices':'invoice', 'Settings':'settings' };
  if(routes[title]) return showScreen(routes[title]);
  const desc = Modules.find(m=>m[0]===title)?.[1] || 'Module ready.';
  openModule(title, desc);
}
function openModule(title, desc){
  $('genericTitle').textContent = title;
  $('genericContent').innerHTML = `<h3>${title}</h3><p>${desc}</p><p>This module is wired into the command-center shell. Backend/live-data integration plugs in here without changing the layout.</p><button class="btn-outline" onclick="showToast('${title} action queued')">RUN ${title.toUpperCase()}</button>`;
  showScreen('generic');
}
function syncTruckVisuals(){
  const eng = $('engine')?.value || 'Cummins X15';
  const map = [['Cummins','engine-cummins','theme-ultimate'],['Detroit','engine-detroit','theme-heavy'],['PACCAR','engine-paccar','theme-elite'],['CAT','engine-cat','theme-industrial'],['International','engine-navistar','theme-night'],['Volvo','engine-volvo','theme-oem']];
  const found = map.find(m=>eng.includes(m[0])) || map[0];
  setEngine(found[1]);
  $('stripEngine').textContent = eng.toUpperCase();
  $('heroEngine').textContent = eng.toUpperCase();
}
function saveActiveTruck(){
  const truck = {
    vin:$('vinGlobal').value.trim().toUpperCase(), year:$('yearGlobal').value, make:$('makeGlobal').value, model:$('modelGlobal').value, engine:$('engine').value, esn:$('esnGlobal').value, cpl:$('cplGlobal').value, odometer:$('odometerGlobal').value
  };
  localStorage.setItem('rw_active_truck', JSON.stringify(truck));
  applyTruck(truck); $('truckOut').textContent = 'Active truck saved and dashboard updated.'; showToast('Active truck saved');
}
function applyTruck(t){
  if(!t) return;
  $('stripVin').textContent = t.vin || 'NONE'; $('heroVin').textContent = t.vin || 'NONE'; $('heroTruck').textContent = `${t.year||''} ${t.make||''} ${t.model||''}`.trim().toUpperCase() || 'NO ACTIVE TRUCK'; $('stripEngine').textContent = (t.engine||'Unknown').toUpperCase(); $('heroEngine').textContent = (t.engine||'Unknown').toUpperCase(); $('heroCpl').textContent = t.cpl || '----'; $('invoiceTruck').value = `${t.year||''} ${t.make||''} ${t.model||''}`.trim(); $('invoiceVin').value = t.vin || '';
}
function decodeVinDemo(){
  $('yearGlobal').value = '2020'; $('makeGlobal').value = 'Freightliner'; $('modelGlobal').value = 'Cascadia 126';
  $('truckOut').textContent = 'Demo VIN decode complete. Production decode can route through NHTSA/Supabase edge function.';
  saveActiveTruck();
}
function runMasterSearch(){
  const q = $('masterSearchInput').value.trim(); if(!q) return showToast('Enter a VIN, part, symptom, or fault code');
  openModule('Master Search', `Search query: ${q}\n\nRouting target: VIN + parts + fault + repair memory + supplier lookup.`);
}
async function askAI(){
  const input = $('aiInput'); const text = input.value.trim(); if(!text) return;
  const box = $('chatBox'); box.innerHTML += `<div class="user-msg">${escapeHtml(text)}</div>`; input.value='';
  box.innerHTML += `<div class="ai-msg">Rolling Wrench AI is ready. For live answers, connect the Supabase Edge Function/API_URL in app.js.\n\nContext attached: active truck, engine, VIN, ESN, CPL, and current module.</div>`; box.scrollTop = box.scrollHeight;
}
function buildInvoice(){
  const h=Number($('laborHours').value||0), r=Number($('laborRate').value||0), svc=Number($('serviceCall').value||0), parts=Number($('partsCost').value||0), taxPct=Number($('taxRate').value||0), feePct=Number($('cardFee').value||0);
  const labor=h*r, sub=labor+svc+parts, tax=sub*(taxPct/100), fee=(sub+tax)*(feePct/100), total=sub+tax+fee;
  $('quoteOut').textContent = `Rolling Wrench Diesel LLC\n260-502-6222\nwww.rollingwrenchdiesel.com\n\nCUSTOMER:\n${$('custName').value}\n${$('custPhone').value}\n\nVEHICLE:\n${$('invoiceTruck').value}\nVIN: ${$('invoiceVin').value}\n\nWORK:\n${$('laborDesc').value}\n\nLabor: $${labor.toFixed(2)}\nService Call: $${svc.toFixed(2)}\nParts: $${parts.toFixed(2)}\nTax: $${tax.toFixed(2)}\nCard Fee: $${fee.toFixed(2)}\n\nTOTAL DUE: $${total.toFixed(2)}\n\nPayment due upon completion.`;
}
function copyOutput(id){ navigator.clipboard?.writeText($(id).textContent || ''); showToast('Copied'); }
function saveSettings(){
  localStorage.setItem('rw_shop_settings', JSON.stringify({shopName:$('shopName').value, phone:$('shopPhone').value, website:$('shopWebsite').value, laborRate:$('defaultLaborRate').value}));
  showToast('Settings saved');
}
function toggleClock(){ clockRunning=!clockRunning; $('clockBtn').textContent = clockRunning ? 'CLOCK OUT' : 'CLOCK IN'; showToast(clockRunning?'Clock running':'Clock paused'); }
function tickClock(){ if(clockRunning) clockSeconds++; const h=Math.floor(clockSeconds/3600), m=Math.floor(clockSeconds%3600/60), s=clockSeconds%60; $('clockReadout').textContent = [h,m,s].map(n=>String(n).padStart(2,'0')).join(':'); const earned = (clockSeconds/3600)*135; $('earningsReadout').textContent = `$${earned.toFixed(2)}`; }
function showToast(msg){ const t=$('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(window.__toast); window.__toast=setTimeout(()=>t.classList.remove('show'),2400); }
function escapeHtml(s){ return s.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m])); }
function boot(){
  injectIcons(); buildModules(); buildSettings();
  setTheme(localStorage.getItem('rw_theme') || 'theme-ultimate'); setEngine(localStorage.getItem('rw_engine') || 'engine-cummins');
  const t = JSON.parse(localStorage.getItem('rw_active_truck') || 'null'); if(t) applyTruck(t);
  setInterval(tickClock,1000); tickClock();
  if('serviceWorker' in navigator) navigator.serviceWorker.register('service-worker.js').catch(()=>{});
}
document.addEventListener('DOMContentLoaded', boot);
