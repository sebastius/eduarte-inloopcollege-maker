(() => {
'use strict';
if (window.__eduarteInloopMaker) return;
window.__eduarteInloopMaker = true;
const OPEN_KEY='eduarteInloopMakerOpenAfterNavigation';
const BATCH_KEY='eduarteInloopBatch';

const q=n=>document.querySelector(`[name="${CSS.escape(n)}"]`);
const fire=el=>{el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));};
const put=(el,v)=>{if(!el)return false;const active=document.activeElement;el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));if(active && active.closest && active.closest('#eim')){try{active.focus({preventScroll:true});}catch(e){active.focus();}}return true;};
const check=(el,v)=>{if(!el)return false;if(el.checked!==v){el.click();}return true;};
const byLabel=(txt,selector='input,textarea,select')=>[...document.querySelectorAll(selector)].find(el=>{
 const id=el.id; const lab=id&&document.querySelector(`label[for="${CSS.escape(id)}"]`); const p=el.closest('tr,.form-group,.control-group,fieldset,li,div');
 return ((lab?.innerText||'')+' '+(p?.innerText||'')).toLowerCase().includes(txt.toLowerCase());
});
const main=()=>({
 type:q('afspraakEdit:inputFields:fieldSetMarkup:inputFields:0:formField'),
 title:q('afspraakEdit:inputFields:fieldSetMarkup:inputFields:1:formField'),
 locText:q('afspraakEdit:inputFields:fieldSetMarkup:inputFields:4:formField'),
 desc:q('afspraakEdit:inputFields:fieldSetMarkup:inputFields:5:formField'),
 sd:q('afspraakEdit:inputFields:fieldSetMarkup:inputFields:6:formField:datum'),
 st:q('afspraakEdit:inputFields:fieldSetMarkup:inputFields:6:formField:tijd'),
 ed:q('afspraakEdit:inputFields:fieldSetMarkup:inputFields:7:formField:datum'),
 et:q('afspraakEdit:inputFields:fieldSetMarkup:inputFields:7:formField:tijd'),
 attendance:q('extended:fieldSetMarkup:inputFields:3:formField'),
 inloop:q('extended:fieldSetMarkup:inputFields:5:formField:checkbox')
});
const popup=()=>({
 desc:q('inputFields:fieldSetMarkup:inputFields:0:formField'),
 max:q('inputFields:fieldSetMarkup:inputFields:1:formField'),
 bd:q('inputFields:fieldSetMarkup:inputFields:2:formField:datum'),
 bt:q('inputFields:fieldSetMarkup:inputFields:2:formField:tijd'),
 ed:q('inputFields:fieldSetMarkup:inputFields:3:formField:datum'),
 et:q('inputFields:fieldSetMarkup:inputFields:3:formField:tijd'),
 all:q('inputFields:fieldSetMarkup:inputFields:4:formField'),
 comment:q('inputFields:fieldSetMarkup:inputFields:5:formField'),
 unsubscribe:q('inputFields:fieldSetMarkup:inputFields:6:formField')
});
const fmt=d=>{const z=n=>String(n).padStart(2,'0');return `${z(d.getDate())}-${z(d.getMonth()+1)}-${d.getFullYear()}`};

const panel=document.createElement('div');
panel.id='eim';
panel.innerHTML=`<div class="head" title="Sleep om te verplaatsen"><svg viewBox="0 0 128 128" width="18" height="18" aria-hidden="true" style="flex:none"><rect x="4" y="4" width="120" height="120" rx="26" fill="#fff"/><rect x="24" y="32" width="80" height="72" rx="10" fill="#6b2d8f"/><rect x="24" y="32" width="80" height="20" rx="10" fill="#f2b632"/><rect x="24" y="42" width="80" height="10" fill="#f2b632"/><rect x="58" y="60" width="12" height="36" rx="4" fill="#fff"/><rect x="46" y="72" width="36" height="12" rx="4" fill="#fff"/></svg><span>Inloopcollege Maker</span><button id="eim-x" title="Sluiten">×</button></div><div class="body">
<label>Titel<input id="eim-title" value="Inloopcollege"></label>
<div id="eim-date-list"><div class="dateLine standard"><label>Datum<input id="eim-date" type="date"></label><button type="button" id="eim-add-date" class="dateBtn add" title="Extra datum toevoegen">+</button></div></div><datalist id="eim-start-times"><option value="09:00"><option value="10:15"><option value="11:15"><option value="12:45"><option value="13:45"></datalist><datalist id="eim-end-times"><option value="10:00"><option value="11:15"><option value="12:15"><option value="13:45"><option value="15:00"></datalist><div id="eim-time-list"><div class="dateLine standard"><label>Starttijd<input id="eim-start" class="eim-slot-start" type="text" inputmode="numeric" autocomplete="off" maxlength="5" placeholder="uu:mm" list="eim-start-times" value="09:00"></label><label>Eindtijd<input id="eim-end" class="eim-slot-end" type="text" inputmode="numeric" autocomplete="off" maxlength="5" placeholder="uu:mm" list="eim-end-times" value="10:00"></label><button type="button" id="eim-add-time" class="dateBtn add" title="Extra tijdslot toevoegen">+</button></div></div>
<label>Locatie afspraak<input id="eim-loc"></label><label>Omschrijving afspraak<textarea id="eim-desc"></textarea></label>
<label>Maximum inschrijvingen<input id="eim-max" type="number" min="1" value="12"></label>
<div class="row"><label>Inschrijving vanaf<input id="eim-fromdate" placeholder="dd-mm-jjjj" readonly title="Automatisch: 1 week voor het inloopcollege"></label><label>Tijd<input id="eim-fromtime" value="09:00" readonly title="Automatisch: 09:00"></label></div>
<label>Groep<input id="eim-group" value="XADDIASTAN" list="eim-group-list" autocomplete="off" spellcheck="false" style="text-transform:uppercase"><datalist id="eim-group-list"><option value="XADDIASTAN"></datalist></label>
<label>Commentaar<textarea id="eim-comment"></textarea></label>
<label class="ck"><input id="eim-att" type="checkbox" checked> Presentieregistratie</label>
<label class="ck"><input id="eim-unsub" type="checkbox" checked> Uitschrijven mogelijk</label>
<div class="btnRow"><button class="go" id="eim-main">Maak inloopcollege(s)</button><button class="go stop" id="eim-stop" title="Stop het aanmaken direct">Stop</button></div>
<div id="eim-status"></div></div>`;
const style=document.createElement('style');style.textContent=`#eim{position:fixed;right:18px;top:90px;width:360px;z-index:2147483647;background:#fff;color:#222;border:2px solid #6b2d8f;border-radius:10px;box-shadow:0 5px 24px #0005;font:13px Arial,sans-serif}#eim .head{background:#6b2d8f;color:#fff;font-weight:bold;padding:9px 11px;border-radius:7px 7px 0 0;display:flex;align-items:center;gap:8px;cursor:move;user-select:none}#eim .head span{flex:1}#eim .head button{background:none;border:0;color:#fff;font-size:18px;cursor:pointer;line-height:1}#eim .body{padding:10px;max-height:calc(100vh - 140px);overflow-y:auto}#eim label{display:block;margin:6px 0;font-weight:bold}#eim input,#eim textarea,#eim select{display:block;width:100%;box-sizing:border-box;padding:5px;margin-top:2px;border:1px solid #bbb;border-radius:4px}#eim textarea{height:48px;resize:vertical}#eim input.bad{border-color:#c0392b;background:#fdecea}#eim input[readonly]{background:#f1f1f1;color:#555}#eim .row{display:flex;gap:7px}#eim .row label{flex:1}#eim .ck{font-weight:normal}#eim .ck input{display:inline;width:auto;margin-right:6px}.go{width:100%;padding:8px;margin-top:7px;border:0;border-radius:5px;background:#6b2d8f;color:#fff;font-weight:bold}.second{background:#397640}#eim .btnRow{display:flex;gap:7px}#eim .btnRow #eim-main{flex:1}#eim .go.stop{width:auto;padding:8px 14px;background:#c0392b;cursor:pointer}#eim-status{margin-top:7px;font-size:12px;color:#555}#eim .dateLine{display:flex;gap:7px;align-items:flex-end;margin:3px 0}#eim .dateLine label{flex:1;margin:0}#eim .dateBtn{width:34px;height:30px;border:0;border-radius:5px;color:#fff;font-size:18px;font-weight:bold;cursor:pointer}#eim .dateBtn.add{background:#6b2d8f}#eim .dateBtn.remove{background:#9a3b3b}`;
document.documentElement.append(style,panel);

// Startknop: verandert bij klikken in het venster (en terug bij sluiten), op dezelfde plek.
const launcher=document.createElement('button');
launcher.id='eim-launcher'; launcher.innerHTML='<svg viewBox="0 0 128 128" width="18" height="18" aria-hidden="true" style="flex:none"><rect x="4" y="4" width="120" height="120" rx="26" fill="#fff"/><rect x="24" y="32" width="80" height="72" rx="10" fill="#6b2d8f"/><rect x="24" y="32" width="80" height="20" rx="10" fill="#f2b632"/><rect x="24" y="42" width="80" height="10" fill="#f2b632"/><rect x="58" y="60" width="12" height="36" rx="4" fill="#fff"/><rect x="46" y="72" width="36" height="12" rx="4" fill="#fff"/></svg><span>Inloopcollege</span>'; launcher.title='Inloopcollege Maker openen';
launcher.style.cssText='position:fixed;right:18px;top:90px;z-index:2147483646;display:flex;align-items:center;gap:7px;background:#6b2d8f;color:#fff;border:0;border-radius:22px;padding:9px 15px 9px 11px;font:bold 13px Arial;box-shadow:0 3px 12px #0004;cursor:pointer';
document.documentElement.appendChild(launcher);
const POS_KEY='eduarteInloopMakerPos';
const clampPos=(x,y)=>{const w=panel.offsetWidth||360;return [Math.min(Math.max(0,x),Math.max(0,window.innerWidth-w)),Math.min(Math.max(0,y),Math.max(0,window.innerHeight-40))];};
const fitBody=()=>{const b=panel.querySelector('.body');const top=panel.getBoundingClientRect().top;b.style.maxHeight=Math.max(200,window.innerHeight-top-60)+'px';};
const placeLauncher=()=>{const r=panel.getBoundingClientRect();if(!r.width)return;launcher.style.top=r.top+'px';launcher.style.right=Math.max(0,window.innerWidth-r.right)+'px';};
const applySavedPos=()=>{let p=null;try{p=JSON.parse(localStorage.getItem(POS_KEY)||'null');}catch(e){}if(!p)return;const [x,y]=clampPos(p.x,p.y);panel.style.left=x+'px';panel.style.top=y+'px';panel.style.right='auto';};
const showPanel=()=>{panel.style.display='block';launcher.style.display='none';applySavedPos();fitBody();};
const hidePanel=()=>{placeLauncher();panel.style.display='none';launcher.style.display='flex';};
(()=>{const head=panel.querySelector('.head');let drag=null;
 head.addEventListener('mousedown',ev=>{if(ev.button!==0||ev.target.closest('button'))return;const r=panel.getBoundingClientRect();drag={dx:ev.clientX-r.left,dy:ev.clientY-r.top};ev.preventDefault();});
 document.addEventListener('mousemove',ev=>{if(!drag)return;const [x,y]=clampPos(ev.clientX-drag.dx,ev.clientY-drag.dy);panel.style.left=x+'px';panel.style.top=y+'px';panel.style.right='auto';});
 document.addEventListener('mouseup',()=>{if(!drag)return;drag=null;const r=panel.getBoundingClientRect();try{localStorage.setItem(POS_KEY,JSON.stringify({x:r.left,y:r.top}));}catch(e){}fitBody();});
 head.addEventListener('dblclick',ev=>{if(ev.target.closest('button'))return;try{localStorage.removeItem(POS_KEY);}catch(e){}panel.style.left='';panel.style.top='90px';panel.style.right='18px';fitBody();});
 window.addEventListener('resize',()=>{if(panel.style.display==='block'){applySavedPos();fitBody();}});
})();
if(sessionStorage.getItem(OPEN_KEY)==='1'){showPanel();sessionStorage.removeItem(OPEN_KEY);} else hidePanel();
const updateStop=()=>{const st=panel.querySelector('#eim-stop');if(st)st.style.display=sessionStorage.getItem(BATCH_KEY)?'':'none';};
const $=id=>panel.querySelector('#'+id), status=s=>{$('eim-status').textContent=s;updateStop();};
updateStop();
const today=fmt(new Date());const toISO=v=>{const m=String(v||'').match(/^(\d{2})-(\d{2})-(\d{4})$/);return m?`${m[3]}-${m[2]}-${m[1]}`:v};const toEdu=v=>{const m=String(v||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?`${m[3]}-${m[2]}-${m[1]}`:v};$('eim-date').value=toISO(main().sd?.value||today);
// Inschrijven vanaf = precies 1 week voor het inloopcollege, om 09:00.
const calcFrom=()=>{const m=String($('eim-date').value||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);$('eim-fromtime').value='09:00';if(!m){$('eim-fromdate').value='';return;}$('eim-fromdate').value=fmt(new Date(+m[1],+m[2]-1,+m[3]-7));};
calcFrom();
$('eim-date').addEventListener('input',calcFrom);$('eim-date').addEventListener('change',calcFrom);
$('eim-x').onclick=()=>{if(batch()) stopAll(); hidePanel();};
const endTimes={'09:00':'10:00','10:15':'11:15','11:15':'12:15','12:45':'13:45','13:45':'15:00'};
const syncEnd=()=>{$('eim-end').value=endTimes[$('eim-start').value]||'';};
syncEnd();
// Tijden: vrij intikken (9, 915, 9.15, 09:15 ...); bij verlaten van het veld wordt het uu:mm.
const normTime=v=>{const m=String(v||'').trim().match(/^(\d{1,2})(?:\s*[:.,h]?\s*(\d{2}))?$/i);if(!m)return null;const h=+m[1],mi=+(m[2]||0);if(h>23||mi>59)return null;return String(h).padStart(2,'0')+':'+String(mi).padStart(2,'0');};
const tidyTime=el=>{const raw=el.value.trim();if(!raw){el.classList.remove('bad');return '';}const n=normTime(raw);if(n===null){el.classList.add('bad');return null;}el.classList.remove('bad');el.value=n;return n;};
$('eim-time-list').addEventListener('change',ev=>{
 const el=ev.target; if(!el.matches('.eim-slot-start,.eim-slot-end')) return;
 const n=tidyTime(el);
 if(n && el.matches('.eim-slot-start') && endTimes[n]) el.closest('.dateLine').querySelector('.eim-slot-end').value=endTimes[n];
});


const addDateRow=(value='')=>{
 const row=document.createElement('div'); row.className='dateLine extra';
 row.innerHTML=`<label>Extra datum<input class="eim-extra-date" type="date"></label><button type="button" class="dateBtn remove" title="Datum verwijderen">×</button>`;
 row.querySelector('input').value=value;
 row.querySelector('.remove').onclick=()=>row.remove();
 $('eim-date-list').appendChild(row);
 return row;
};
// Nieuwe extra datum: de eerstvolgende werkdag (ma-vr) na de laatst ingevulde datum.
const nextWorkday=()=>{
 const vals=[$('eim-date'),...panel.querySelectorAll('.eim-extra-date')].map(el=>el.value).filter(v=>/^\d{4}-\d{2}-\d{2}$/.test(v));
 if(!vals.length) return '';
 const m=vals[vals.length-1].split('-').map(Number);
 const d=new Date(m[0],m[1]-1,m[2]+1);
 while(d.getDay()===0||d.getDay()===6) d.setDate(d.getDate()+1);
 const z=n=>String(n).padStart(2,'0');
 return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`;
};
$('eim-add-date').onclick=()=>addDateRow(nextWorkday());
const addTimeRow=(start='',end='')=>{
 const row=document.createElement('div'); row.className='dateLine extra';
 row.innerHTML=`<label>Starttijd<input class="eim-slot-start" type="text" inputmode="numeric" autocomplete="off" maxlength="5" placeholder="uu:mm" list="eim-start-times"></label><label>Eindtijd<input class="eim-slot-end" type="text" inputmode="numeric" autocomplete="off" maxlength="5" placeholder="uu:mm" list="eim-end-times"></label><button type="button" class="dateBtn remove" title="Tijdslot verwijderen">×</button>`;
 const s=row.querySelector('.eim-slot-start'), e=row.querySelector('.eim-slot-end');
 s.value=start; e.value=end;
 row.querySelector('.remove').onclick=()=>row.remove();
 $('eim-time-list').appendChild(row);
 return row;
};
$('eim-add-time').onclick=()=>{
 // Nieuw tijdslot: begin bij het eerstvolgende standaardblok na het laatste slot.
 const starts=Object.keys(endTimes);
 const ends=[...panel.querySelectorAll('.eim-slot-end')].map(el=>el.value).filter(Boolean).sort();
 const last=ends[ends.length-1]||'';
 const next=starts.find(t=>t>=last)||'';
 addTimeRow(next,endTimes[next]||'');
};
const parseTimeSlots=()=>{
 const seen=new Set(), out=[];
 [...panel.querySelectorAll('#eim-time-list .dateLine')].forEach(row=>{
   const start=tidyTime(row.querySelector('.eim-slot-start')), end=tidyTime(row.querySelector('.eim-slot-end'));
   if(start===null||end===null){out.invalid=true;return;}
   if(!start||!end) return;
   if(end<=start){row.querySelector('.eim-slot-end').classList.add('bad');out.invalid=true;return;}
   const k=start+'-'+end; if(seen.has(k)) return; seen.add(k); out.push({start,end});
 });
 return out;
};
const buildItems=()=>{
 const items=[];
 parseBatchDates().forEach(date=>parseTimeSlots().forEach(t=>items.push({date,start:t.start,end:t.end})));
 return items;
};
const parseBatchDates=()=>{
 const first=toEdu($('eim-date').value);
 const extras=[...panel.querySelectorAll('.eim-extra-date')].map(el=>toEdu(el.value)).filter(Boolean);
 return [...new Set([first,...extras].filter(Boolean))];
};
const groupCode=()=>($('eim-group').value||'').trim().toUpperCase();
const snapshotParams=()=>({
 title:$('eim-title').value, loc:$('eim-loc').value, desc:$('eim-desc').value,
 start:$('eim-start').value, end:$('eim-end').value, max:$('eim-max').value,
 fromDate:$('eim-fromdate').value, fromTime:$('eim-fromtime').value,
 group:groupCode(), comment:$('eim-comment').value, att:$('eim-att').checked, unsub:$('eim-unsub').checked
});
const restoreParams=p=>{if(!p)return;
 $('eim-title').value=p.title; $('eim-loc').value=p.loc; $('eim-desc').value=p.desc;
 $('eim-start').value=p.start; $('eim-end').value=p.end; $('eim-max').value=p.max;
 if(p.group) $('eim-group').value=p.group; $('eim-comment').value=p.comment; $('eim-att').checked=p.att; $('eim-unsub').checked=p.unsub;
};
const applyItem=it=>{if(!it)return; $('eim-date').value=toISO(it.date); $('eim-start').value=it.start; $('eim-end').value=it.end; calcFrom();};
const batch=()=>{try{return JSON.parse(sessionStorage.getItem(BATCH_KEY)||'null')}catch(e){return null}};
const saveBatch=b=>{sessionStorage.setItem(BATCH_KEY,JSON.stringify(b));updateStop();};
const clearBatch=()=>{sessionStorage.removeItem(BATCH_KEY);updateStop();};

// Stop: alle lopende stappen van de tool afbreken en de batch vergeten.
const runTimers=new Set();
const runLater=(fn,ms)=>{const id=setTimeout(()=>{runTimers.delete(id);fn();},ms);runTimers.add(id);return id;};
const runEvery=(fn,ms)=>{const id=setInterval(fn,ms);runTimers.add(id);return id;};
const stopAll=(msg)=>{
 runTimers.forEach(id=>{clearTimeout(id);clearInterval(id);}); runTimers.clear();
 const b=batch(); clearBatch();
 const done=b&&Array.isArray(b.items)?b.index:0;
 status(msg||(b?`Gestopt. ${done} van ${b.items.length} colleges al opgeslagen; de rest wordt niet aangemaakt. Een half ingevulde afspraak in Eduarte is niet opgeslagen: annuleer die zelf.`:'Gestopt.'));
};
$('eim-stop').onclick=()=>stopAll();
$('eim-main').onclick=()=>{
 let b=batch();
 if(!b){
   if(!parseBatchDates().length){status('Kies minimaal één datum.');return;}
   if(!groupCode()){status('Vul een groep in.');return;}
   const slots=parseTimeSlots();
   if(slots.invalid){status('Controleer de rood gemarkeerde tijden (formaat uu:mm, eindtijd na starttijd).');return;}
   if(!slots.length){status('Vul minimaal één tijdslot in (start- én eindtijd).');return;}
   const items=buildItems();
   b={items,index:0,params:snapshotParams()}; saveBatch(b);
 }
 restoreParams(b.params);
 applyItem(b.items[b.index]);
 const m=main(); if(!m.title){status('Open eerst Eduarte > Agenda > Nieuwe afspraak.');return;}
 if(m.type){
   const setType=()=>{const opt=[...m.type.options].find(o=>/^inloopcollege$/i.test((o.text||'').trim()))||[...m.type.options].find(o=>/inloopcollege/i.test(o.text||''));if(!opt)return false;m.type.value=opt.value;fire(m.type);return true;};
   setType();
   [250,700].forEach(ms=>runLater(()=>{const mm=main();if(mm.type){const opt=[...mm.type.options].find(o=>/^inloopcollege$/i.test((o.text||'').trim()))||[...mm.type.options].find(o=>/inloopcollege/i.test(o.text||''));if(opt&&mm.type.value!==opt.value){mm.type.value=opt.value;fire(mm.type);}}},ms));
 }
 put(m.title,$('eim-title').value);put(m.locText,$('eim-loc').value);put(m.desc,$('eim-desc').value);
 put(m.sd,toEdu($('eim-date').value));put(m.st,$('eim-start').value);put(m.ed,toEdu($('eim-date').value));put(m.et,$('eim-end').value);
 check(m.attendance,$('eim-att').checked); setExpandedLocation();
 status('Popup openen en invullen...');
 if(m.inloop && !m.inloop.checked) m.inloop.click();

 let tries=0;
 const wait=runEvery(()=>{
   tries++;
   const p=popup();
   if(p.max){
     clearInterval(wait);
     put(p.desc,$('eim-desc').value||$('eim-title').value);put(p.max,$('eim-max').value);
     calcFrom(); put(p.bd,$('eim-fromdate').value);put(p.bt,$('eim-fromtime').value);
     put(p.ed,toEdu($('eim-date').value));put(p.et,$('eim-start').value);
     check(p.all,true);put(p.comment,$('eim-comment').value);check(p.unsubscribe,$('eim-unsub').checked);

     // Groups is an Eduarte autocomplete. Put requested group in the visible field and trigger its events.
     const group=(()=>{
       // Wicket autocomplete labels are not necessarily linked with label[for].
       // First locate the visible text 'Groepen', then search nearby and forward for an editable input.
       const all=[...document.querySelectorAll('input:not([type=hidden])')].filter(el=>el.offsetParent!==null);
       const groupText=[...document.querySelectorAll('label,td,th,div,span')].find(el=>(el.innerText||'').trim()==='Groepen' && el.offsetParent!==null);
       if(groupText){
         let host=groupText;
         for(let depth=0; depth<6 && host; depth++,host=host.parentElement){
           const candidates=[...host.querySelectorAll('input:not([type=hidden])')].filter(el=>el.offsetParent!==null && !el.closest('#eim'));
           if(candidates.length) return candidates[candidates.length-1];
           const next=host.nextElementSibling;
           if(next){const c=[...next.querySelectorAll('input:not([type=hidden])')].find(el=>el.offsetParent!==null);if(c)return c;}
         }
       }
       // Fallback: use popup input order. From our scan, autocomplete fields are after Uitschrijven mogelijk.
       const dialog=[...document.querySelectorAll('[role=dialog],.modal,.ui-dialog,[class*=dialog],[class*=modal]')].find(el=>el.offsetParent!==null && /Inloop college/i.test(el.innerText||''));
       if(dialog){
         const inputs=[...dialog.querySelectorAll('input:not([type=hidden])')].filter(el=>el.offsetParent!==null);
         const labels=[...dialog.querySelectorAll('*')].filter(el=>(el.innerText||'').trim()==='Groepen');
         if(labels.length){const r=labels[0].getBoundingClientRect(); return inputs.filter(i=>i.getBoundingClientRect().top>=r.top-5).sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top)[0]||null;}
       }
       return null;
     })();
     if(group){
       // Drive Wicket autocomplete as a user would: type, then wait for the AJAX suggestion and click it.
       const G=groupCode();
       group.focus({preventScroll:true});
       group.value=G;
       group.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText',data:G}));
       group.dispatchEvent(new KeyboardEvent('keyup',{key:G.slice(-1),bubbles:true}));
       group.dispatchEvent(new Event('change',{bubbles:true}));
       let autoTries=0;
       const auto=runEvery(()=>{
         autoTries++;
         // Suggestie heeft de vorm "CODE - Naam" (of alleen "CODE"); kies het binnenste element met precies die groep.
         const isHit=el=>{const t=(el.innerText||'').trim().toUpperCase();return !t.includes('\n') && (t===G || t.startsWith(G+' - '));};
         const visible=[...document.querySelectorAll('li,a,div,span')].filter(el=>el.offsetParent!==null && !el.closest('#eim') && isHit(el));
         const hit=visible.find(el=>!visible.some(o=>o!==el && el.contains(o)));
         if(hit && !hit.closest('#eim')){
           clearInterval(auto);
           hit.dispatchEvent(new MouseEvent('mousedown',{bubbles:true,cancelable:true,view:window}));
           hit.dispatchEvent(new MouseEvent('mouseup',{bubbles:true,cancelable:true,view:window}));
           hit.click();
           runLater(()=>{
             // Save ONLY the popup. Eduarte/Wicket does not expose this reliably as a role=dialog container,
             // so identify the SECOND visible Opslaan control on the page while the popup is open.
             const saveControls=[...document.querySelectorAll('button,a,input[type="submit"],input[type="button"]')]
               .filter(el=>el.offsetParent!==null && ((el.innerText||el.value||'').trim().toLowerCase()==='opslaan') && !el.closest('#eim'));
             // Page order observed in Eduarte: main form Opslaan first, popup Opslaan second.
             const save=saveControls.length>=2 ? saveControls[saveControls.length-1] : null;
             if(save){
               status('Groep geselecteerd. Inloopcollege-popup wordt opgeslagen...');
               // Wicket links may depend on their native click handler. Use the element's normal click.
               save.click();
               runLater(()=>{
                 const stillOpen=(document.body.innerText||'').toUpperCase().includes(G) &&
                   [...document.querySelectorAll('button,a,input[type="submit"],input[type="button"]')].filter(el=>el.offsetParent!==null && ((el.innerText||el.value||'').trim().toLowerCase()==='opslaan')).length>=2;
                 if(stillOpen){
                   status('Automatisch Opslaan is aangeroepen, maar de popup lijkt nog open. Hoofdafspraak wordt niet opgeslagen.');
                 } else {
                   status('Popup opgeslagen. Hoofdafspraak wordt definitief opgeslagen...');
                   runLater(()=>{
                     // At this point the popup is gone, so there should be only one visible Opslaan left: the main appointment.
                     const mainSaves=[...document.querySelectorAll('button,a,input[type="submit"],input[type="button"]')]
                       .filter(el=>el.offsetParent!==null && !el.closest('#eim') && ((el.innerText||el.value||'').trim().toLowerCase()==='opslaan'));
                     if(mainSaves.length===1){
                       const b=batch();
                       if(b){ b.index++; saveBatch(b); }
                       mainSaves[0].click();
                       status(b && b.index<b.items.length ? `College ${b.index}/${b.items.length} opgeslagen; volgende wordt voorbereid...` : 'Alle inloopcolleges zijn opgeslagen.');
                       if(b && b.index>=b.items.length){clearBatch(); runLater(()=>{hidePanel();},700);} 
                     } else {
                       status(`Veiligheidsstop: ${mainSaves.length} zichtbare Opslaan-knoppen gevonden; hoofdafspraak niet automatisch opgeslagen.`);
                     }
                   },500);
                 }
               },800);
             } else {
               status(`Groep geselecteerd, maar popup-Opslaan niet eenduidig gevonden (${saveControls.length} zichtbare Opslaan-knop(pen)).`);
             }
           },350);
         } else if(autoTries>30){
           clearInterval(auto);
           status(`Popup ingevuld, maar groep ${G} werd niet als suggestie gevonden. Controleer de code of kies ${G} handmatig.`);
         }
       },150);
     } else {
       status('Popup ingevuld, maar het veld Groepen werd niet gevonden.');
     }
   } else if(tries>25){clearInterval(wait);status('Popup niet gevonden. Controleer of Inloop college is aangevinkt.');}
 },120);
};

// v0.3: fixed default location and live synchronization.
const LOCATION_DEFAULT = 'Disketteweg 10';
const setExpandedLocation=()=>{
  const selects=[...document.querySelectorAll('select')].filter(el=>!el.closest('#eim'));
  const loc=selects.find(el=>{
    const id=el.id; const lab=id&&document.querySelector(`label[for="${CSS.escape(id)}"]`);
    const row=el.closest('tr,.form-group,.control-group,fieldset,li,div');
    const text=((lab?.innerText||'')+' '+(row?.innerText||'')).toLowerCase();
    return text.includes('locatie') && [...el.options].some(o=>(o.text||'').toLowerCase().includes('disketteweg 10'));
  }) || selects.find(el=>[...el.options].some(o=>(o.text||'').toLowerCase().includes('disketteweg 10')));
  if(!loc) return false;
  const opt=[...loc.options].find(o=>(o.text||'').toLowerCase().includes('disketteweg 10'));
  if(!opt) return false;
  if(loc.value!==opt.value){loc.value=opt.value;fire(loc);} return true;
};
$('eim-loc').value = main().locText?.value || '';

// Try to open Eduarte's own "Nieuwe afspraak" action from any Eduarte page.
launcher.onclick=()=>{
  showPanel();
  sessionStorage.setItem(OPEN_KEY,'1');
  const clickNew=()=>{
    const candidates=[...document.querySelectorAll('a,button,input[type="submit"],input[type="button"]')].filter(el=>el.offsetParent!==null);
    const b=candidates.find(el=>((el.innerText||el.value||'').replace(/\s+/g,' ').trim().toLowerCase()==='nieuwe afspraak'));
    if(b){b.click(); status('Nieuwe afspraak wordt geopend...'); return true;}
    return false;
  };
  if(clickNew()) return;
  // From another Eduarte page, first use the visible Agenda navigation item. This avoids guessing Wicket URLs.
  const nav=[...document.querySelectorAll('a,button')].find(el=>el.offsetParent!==null && ((el.innerText||'').trim().toLowerCase()==='agenda'));
  if(nav){
    status('Agenda openen en daarna Nieuwe afspraak zoeken...');
    nav.click();
    let n=0; const timer=setInterval(()=>{n++; if(clickNew()||n>30) clearInterval(timer);},250);
  } else {
    status('Agenda/Nieuwe afspraak niet gevonden op deze Eduarte-pagina.');
  }
};

// Keep underlying Eduarte fields synchronized while typing.
const liveMain=()=>{
 const m=main(); if(!m.title) return;
 if(m.type){const opt=[...m.type.options].find(o=>/^inloopcollege$/i.test((o.text||'').trim()))||[...m.type.options].find(o=>/inloopcollege/i.test(o.text||''));if(opt&&m.type.value!==opt.value){m.type.value=opt.value;fire(m.type);}}
 put(m.title,$('eim-title').value); put(m.locText,$('eim-loc').value); put(m.desc,$('eim-desc').value);
 put(m.sd,toEdu($('eim-date').value)); put(m.st,$('eim-start').value); put(m.ed,toEdu($('eim-date').value)); put(m.et,$('eim-end').value);
 check(m.attendance,$('eim-att').checked); setExpandedLocation();
};
const livePopup=()=>{
 const p=popup(); if(!p.max) return;
 put(p.desc,$('eim-desc').value||$('eim-title').value); put(p.max,$('eim-max').value);
 put(p.bd,$('eim-fromdate').value); put(p.bt,$('eim-fromtime').value); put(p.ed,toEdu($('eim-date').value)); put(p.et,$('eim-start').value);
 put(p.comment,$('eim-comment').value); check(p.unsubscribe,$('eim-unsub').checked);
};
let liveTimer;
// Datum- en tijdvelden pas naar Eduarte doorzetten na het verlaten van het veld, niet tijdens het typen.
const typingField=el=>!!(el&&el.matches&&el.matches('.eim-slot-start,.eim-slot-end,input[type=date]'));
panel.addEventListener('input',ev=>{if(typingField(ev.target))return;clearTimeout(liveTimer);liveTimer=setTimeout(()=>{liveMain();livePopup();},80)});
panel.addEventListener('change',ev=>{if(ev.target.matches&&ev.target.matches('input[type=date]'))return;liveMain();livePopup();});
panel.addEventListener('focusout',ev=>{if(ev.target.matches&&ev.target.matches('input[type=date]')){liveMain();livePopup();}});


setTimeout(()=>{
  if(main().title && panel.style.display==='block') sessionStorage.removeItem(OPEN_KEY);
},1200);

// Continue a batch across Eduarte full page reloads.
setTimeout(()=>{
 const b=batch();
 if(!b || !Array.isArray(b.items)){ if(b) clearBatch(); return; }
 if(b.index>=b.items.length) return;
 showPanel(); restoreParams(b.params); applyItem(b.items[b.index]);
 if(main().title){
   status(`Batch ${b.index+1}/${b.items.length}: ${b.items[b.index].date} ${b.items[b.index].start}-${b.items[b.index].end}`);
   runLater(()=>$('eim-main').click(),350);
 } else {
   const candidates=[...document.querySelectorAll('a,button,input[type="submit"],input[type="button"]')].filter(el=>el.offsetParent!==null);
   const n=candidates.find(el=>((el.innerText||el.value||'').replace(/\s+/g,' ').trim().toLowerCase()==='nieuwe afspraak'));
   if(n){sessionStorage.setItem(OPEN_KEY,'1'); n.click();}
 }
},900);
})();
