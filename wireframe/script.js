const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const P={image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>',txt:'<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',mus:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',story:'<circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/><path d="M12 8v8M8 12h8"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',pen:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 21a7 7 0 0 1 14 0M17 4.5a3.5 3.5 0 0 1 0 7M22 21a7 7 0 0 0-4-6.3"/>',trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>',minus:'<path d="M5 12h14"/>',cols:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18"/>',dragc:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/>',grip:'<circle cx="9" cy="6" r="1.5" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.5" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.5" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.5" fill="currentColor" stroke="none"/>',home:'<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4"/>',heart:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z"/>',send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',menu:'<circle cx="12" cy="5" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="19" r="1.5" fill="currentColor"/>',x:'<path d="M18 6L6 18M6 6l12 12"/>',down:'<path d="M6 9l6 6 6-6"/>',left:'<path d="M15 6l-6 6 6 6"/>',right:'<path d="M9 6l6 6-6 6"/>',play:'<path d="M6 4l14 8-14 8z"/>',pause:'<path d="M8 5v14M16 5v14"/>',pin:'<path d="M12 17v5M9 3h6l-1 7 3 3H7l3-3z"/>',leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',set:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'};
const ic=(n,f)=>`<svg class="i${f?' f':''}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const L={home:['home','Domovská stránka'],msgs:['msg','Zprávy'],add:['plus','Přidat příspěvek'],search:['search','Hledání'],prof:['user','Profil'],set:['set','Nastavení']};
const S={tab:'home',grp:'all',fresh:3,dsel:'all',sort:'new',liked:new Set(),cl:new Set(),hide:new Set(),btopics:new Set(),aud:new Set(),fol:new Set(['Petr2','Václav3','Marek4']),followers:new Set(['Petr2','Marek4','Václav3']),tfol:new Set(['#gamedev','#indiegamedev','#videogames']),order:['home','msgs','add','search','prof','set'],on:new Set(['home','msgs','add','search','prof']),feat:{stories:1,home:1,msgs:1,search:1},cols:1,ft:0,gt:0,so:'s',acc:new Set(['Petr2','Marek4']),seenS:new Set(),req:new Set()};
const gAllOf=u=>D.groups.filter(g=>g.users.includes(u));
const gOf=u=>D.groups.find(g=>g.users.includes(u));
const av=(u,s=40)=>`<span class="av" style="--s:${s}px">${ic('user')}</span>`;
const hlPh=(s=48)=>`<span class="hl-av" style="--s:${s}px"><svg viewBox="0 0 40 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0L40 40M40 0L0 40"/></svg></span>`;
const age=h=>h<1?'právě teď':h<24?`před ${h} h`:`před ${Math.round(h/24)} d`;
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&','<':'<','>':'>'}[c]));
const fmt=t=>esc(t).replace(/@([^\s.,!?]+)/g,'<span class="m" data-u="$1">@$1</span>');
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2000)};
const ph=i=>`<div class="ph" style="background:linear-gradient(135deg,hsl(${i*57%360} 45% 32%),hsl(${(i*57+50)%360} 45% 20%))"><svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M0 0L100 60M100 0L0 60" vector-effect="non-scaling-stroke"/></svg></div>`;
const tagH=t=>`<span class="tg" style="--c:var(${D.tags[t]})">${t}</span>`;
const body=p=>p.t==='post'?ph(p.id)+`<p>${fmt(p.cap)}</p>`:p.t==='status'?`<p class="big">${esc(p.tx)}</p>`:`<div class="mu"><button class="pl" aria-label="Přehrát">${ic('play',1)}</button><span>${p.song}</span><div class="bar"><i></i></div></div>`+(p.tx?`<p>${esc(p.tx)}</p>`:'');
const postMenu=p=>`<div class="dd" hidden><button class="lnk" data-u="${p.by}">Zobrazit profil</button><button class="lnk" data-act="rp">Nahlásit profil</button><button class="lnk" data-act="rpost">Nahlásit příspěvek</button><button class="lnk" data-act="hide" data-id="${p.id}">Skrýt příspěvek</button></div>`;
const card=p=>`<article class="card ${p.t}" data-id="${p.id}"><div class="hd"><span class="u-link" data-u="${p.by}">${av(p.by,36)}<b>${p.by}</b></span><span class="mu2">${age(p.h)}</span><button class="mn" aria-label="Menu příspěvku">${ic('menu')}</button>${postMenu(p)}</div>${body(p)}</article>`;
const feed=(l,f=(a,b)=>a.h-b.h)=>`<div class="fd ${S.cols===2?'g2':''}">${[...l].sort(f).map(card).join('')}</div><p class="end">Vše máte přečtené</p>`;
const shown=p=>!S.hide.has(p.id)&&!(p.com&&S.btopics.has(p.com))&&!(p.tags||[]).some(t=>S.btopics.has(t));

const navList=()=>S.order.filter(t=>S.on.has(t)&&(S.feat[t]??1));
const curNav=()=>$('#ov [data-wf^="W10"]')?'add':$('#ov [data-wf^="W12"]')?'set':S.tab;
function renderNav(){const cur=curNav();$('#nav').innerHTML=navList().map(t=>`<button data-t="${t}" class="${t===cur?'on':''}" aria-label="${L[t][1]}">${ic(L[t][0],t===cur)}</button>`).join('')}
if(typeof MutationObserver!=='undefined')new MutationObserver(()=>renderNav()).observe($('#ov'),{childList:true});
function renderHome(){
  const l=D.posts.filter(p=>shown(p)&&(p.by===D.me||S.fol.has(p.by))&&p.h<=S.fresh*24&&(S.grp==='all'||(S.grp==='friends'?S.acc.has(p.by):gAllOf(p.by).some(g=>g.id===S.grp))));
  $('#home').innerHTML=`<div class="top"><div class="hs" style="flex:1"><button class="chip sm ${S.grp==='all'?'on':''}" data-g="all">Vše</button><button class="chip sm ${S.grp==='friends'?'on':''}" data-g="friends">Přátelé</button>${D.groups.map(g=>`<button class="chip sm ${S.grp===g.id?'on':''}" style="--c:${g.color}" data-g="${g.id}">${g.name}</button>`).join('')}</div><button id="bell" aria-label="Notifikace">${ic('bell')}<i class="dot"></i></button></div>${S.feat.stories?'<div class="hs st">':'<div hidden>'}${[...(S.myStory?[D.me]:[]),'Petr2','Marek4','Václav3'].map(u=>`<button data-s="${u}" class="${S.seenS.has(u)?'seen':''}" aria-label="Příběh ${u}">${av(u,56)}${u}</button>`).join('')}</div>`+feed(l);
}
const supportsScrollAnim=typeof CSS!=='undefined'&&CSS.supports('animation-timeline','scroll()');
function syncScroller(el){
  if(!el)return;
  const max=Math.max(0,el.scrollWidth-el.clientWidth);
  el.classList.toggle('can-scroll',max>1);
  if(!supportsScrollAnim){
    el.classList.toggle('more-start',el.scrollLeft>1);
    el.classList.toggle('more-end',el.scrollLeft<max-1);
  }
}
function balanceDiscover(){
  const wrap=$('#search .hs-wrap'),rows=$$('#search .hs-row');if(rows.length<2)return;
  const chips=[...rows[0].children,...rows[1].children];
  if(!chips.length||!chips[0].getBoundingClientRect().width)return;
  const widths=chips.map(c=>c.getBoundingClientRect().width);
  let w1=widths[0],w2=0;
  const r1=[chips[0]],r2=[];
  for(let i=1;i<chips.length;i++){
    const w=widths[i],nw2=w2?w2+8+w:w;
    if(nw2<w1){r2.push(chips[i]);w2=nw2}else{r1.push(chips[i]);w1+=8+w}
  }
  rows[0].replaceChildren(...r1);rows[1].replaceChildren(...r2);rows[1].hidden=!r2.length;
  syncScroller(wrap);
}
function renderSearch(){
  const sl=$('#search .hs-wrap')?.scrollLeft||0;
  const it=['all',...S.cfol,...S.tfol],tg=S.coms[S.dsel];
  const l=D.posts.filter(p=>shown(p)&&(S.dsel==='all'?(p.com||p.tags):tg?(p.com===S.dsel||(p.tags||[]).some(t=>tg.includes(t))):(p.tags||[]).includes(S.dsel)));
  const f={new:(a,b)=>a.h-b.h,top:(a,b)=>b.lm-a.lm,grow:(a,b)=>b.gr-a.gr}[S.sort];
  const o=[['new','Nejnovější'],['top','Nejlajkovanější za poslední měsíc'],['grow','Nejrychleji rostoucí']];
  const chipH=k=>`<button class="chip sm ${S.dsel===k?'on':''} ${k!=='all'&&!D.tags[k]?'cm':''}" ${D.tags[k]?`style="--c:var(${D.tags[k]})"`:''} data-d="${k}">${k==='all'?'Vše':k}</button>`;
  const isTag=!!D.tags[S.dsel],isFol=isTag?S.tfol.has(S.dsel):S.cfol.has(S.dsel);
  const dMenu=S.dsel!=='all'?`<div class="hd" style="flex:none"><button class="mn" aria-label="Možnosti">${ic('menu')}</button><div class="dd" hidden><button class="lnk" data-dact="fol" data-k="${esc(S.dsel)}">${isFol?'Přestat sledovat':'Sledovat'}</button><button class="lnk danger" data-dact="rep" data-k="${esc(S.dsel)}">Nahlásit ${isTag?'hashtag':'komunitu'} ${esc(S.dsel)}</button></div></div>`:'';
  $('#search').innerHTML=`<div class="q-wrap"><input id="q" value="${esc(S.q)}" placeholder="Hledat uživatele, # nebo komunity" aria-label="Hledat"><button type="button" id="q-clear" class="q-clear" aria-label="Vymazat hledání" ${S.q?'':'hidden'}>${ic('x')}</button></div><div id="sr"></div><div id="br"><div class="hs-wrap"><div class="hs-row">${it.map(chipH).join('')}</div><div class="hs-row" hidden></div></div><div class="top" style="margin-bottom:8px"><select id="so2" aria-label="Řazení" style="flex:1">${o.map(([v,n])=>`<option value="${v}" ${S.sort===v?'selected':''}>${n}</option>`).join('')}</select>${dMenu}</div><hr class="sep">${feed(l,f)}</div>`;srch();requestAnimationFrame(()=>{balanceDiscover();const w=$('#search .hs-wrap');if(w&&sl)w.scrollLeft=sl;syncScroller(w)})}
  function srch(){const q=S.q.trim().toLowerCase(),r=$('#sr'),b=$('#br'),cl=$('#q-clear');if(cl)cl.hidden=!S.q;b.hidden=!!q;if(!q){r.innerHTML='';requestAnimationFrame(balanceDiscover);return}
  const L=[Object.keys(D.users).filter(u=>u!==D.me),Object.keys(D.tags).filter(t=>!S.btopics.has(t)),Object.keys(S.coms).filter(c=>!S.btopics.has(c))][S.qt].filter(x=>x.toLowerCase().includes(q));
  r.innerHTML=`<div class="hs" style="margin:10px 0">${['Uživatelé','#','Komunity'].map((t,i)=>`<button class="chip ${S.qt===i?'on':''}" data-qt="${i}">${t}</button>`).join('')}</div>`+(L.map(x=>`<div class="row" style="cursor:pointer" ${S.qt===0?`data-u="${x}"`:`data-pick="${x}"`}>${S.qt===0?av(x,36):''}<b>${x}</b></div>`).join('')||'<p class="end">Nic nenalezeno</p>')}
  function renderMsgs(){$('#msgs').innerHTML='<h2>Zprávy</h2>'+D.chats.map(c=>`<div class="row">${av(c[0]==='Kamarádi'?'x':c[0],44)}<div style="flex:1"><b>${c[0]}</b><div class="mu2">${c[1]}</div></div><small class="mu2">${c[2]}</small></div>`).join('')}
  function renderProf(){const pr=S.pre.find(x=>x.id===S.view)||S.pre.find(x=>x.who.includes('Sledující'))||S.pre[0];$('#prof').innerHTML=`<div class="me-top"><button data-set aria-label="Nastavení">${ic('set')}</button><b>${D.me}</b><button class="chip" data-ed>Upravit</button></div><select id="psel" class="me-sel" aria-label="Zobrazený profil">${S.pre.map(x=>`<option value="${esc(x.id)}" ${x===pr?'selected':''}>${esc(x.name)}</option>`).join('')}</select>`+grid(pr,D.me)}
  function show(t){S.tab=t;({home:renderHome,msgs:renderMsgs,search:renderSearch,prof:renderProf})[t]();$$('.pg').forEach(x=>x.classList.toggle('on',x.id===t));renderNav()}

  function sheet(w){const d=document.createElement('div');d.className='sheet';d.dataset.wf=w;$('#ov').append(d);d.addEventListener('click',e=>{if(e.target.closest('.cl')||(d.classList.contains('post-ov')&&e.target.closest('.ov-top')&&!e.target.closest('.mn,.dd')))d.remove()});return d}
  const X=`<button class="cl" aria-label="Zavřít">${ic('x')}</button>`;
  function openNotif(){const o=sheet('W11 Notifikace');o.innerHTML=`<div class="top">${X}<b>Notifikace</b></div>`+D.notif.map(n=>`<div class="row">${ic('bell')}<span>${n}</span></div>`).join('')}
  function openStory(u){
    const list=[...(S.myStory?[D.me]:[]),'Petr2','Marek4','Václav3'];let idx=Math.max(0,list.indexOf(u));const o=sheet('W15 Storíčko');
    const draw=()=>{const cur=list[idx];S.seenS.add(cur);o.innerHTML=`<div class="top">${X}${av(cur,32)}<b>${cur}</b></div><div class="sv">${ph(cur.length*3)}${idx>0?`<button class="nx pv" aria-label="Předchozí příběh">${ic('left')}</button>`:''}${idx<list.length-1?`<button class="nx nn" aria-label="Další příběh">${ic('right')}</button>`:''}</div>`};
    draw();
    o.addEventListener('click',e=>{if(e.target.closest('.cl')){if(S.tab==='home')renderHome();return}if(e.target.closest('.pv')&&idx>0){idx--;draw()}else if(e.target.closest('.nn')&&idx<list.length-1){idx++;draw()}})}
    function openShare(){const o=sheet('W16 Sdílet příspěvek');o.innerHTML=`<div class="top">${X}<b>Poslat přátelům</b></div>`+['Petr2','Marek4','Václav3'].map(u=>`<div class="row">${av(u)}<b style="flex:1">${u}</b><button class="chip" data-send="${u}">Odeslat</button></div>`).join('');o.addEventListener('click',e=>{const b=e.target.closest('[data-send]');if(b){toast('Odesláno: '+b.dataset.send);o.remove()}})}
    function openProfile(u,opts={}){
      if(u===D.me)return;const o=sheet('W5 Profil jiného uživatele');const fr=()=>S.acc.has(u);let cssOff=false,cssMsg='',cssT=null;
      const backBtn=opts.back?`<button class="cl" aria-label="Zpět">${ic('left')}</button>`:X;
      const gs=gAllOf(u),gsHtml=gs.length?`<div class="hs" style="justify-content:center;flex-wrap:wrap">${gs.map(g=>`<span class="tg" style="--c:${g.color}">${esc(g.name)}</span>`).join('')}</div>`:'';
      const draw=()=>{
        const p=D.users[u],custom=!!p.css;
        o.style.background=p.bg||'';
        const hls=`<div class="pf-hl">${(p.hl||[]).map(x=>`<div>${hlPh(56)}<small>${esc(x)}</small></div>`).join('')}</div>`;
        let view;
        if(custom&&!cssOff){
          view=`<div class="mk"><div class="mk-win">~/marek4</div><div class="mk-body"><div class="mk-face">M4</div><h3>Marek4</h3><p>&gt; ${esc(p.bio)}<span class="mk-cur">_</span></p><ul>${p.hl.map(x=>`<li>[${esc(x)}]</li>`).join('')}</ul>${ph(p.photo)}</div></div>`;
        }else if(custom){
          view=grid({cols:2,bg:'',w:[{k:'avatar',c:1,r:1,w:2,h:2},{k:'bio',c:1,r:3,w:2,h:1},{k:'stories',c:1,r:4,w:2,h:2},{k:'photo',c:1,r:6,w:2,h:4}].map(w=>({...w,ax:'center',ay:'center'}))},u,0,1);
        }else{
          view=`<div class="pf">${av(u,96)}<p>${esc(p.bio)}</p>${p.hl?hls:''}${p.photo?ph(p.photo):''}</div>`;
        }
        o.innerHTML=`<div class="top">${backBtn}<b style="flex:1;text-align:center">${u}</b><span style="width:44px;flex:none"></span></div><div class="ctr"><div class="top"><button class="chip ${S.fol.has(u)?'':'on'}" data-f="fol">${S.fol.has(u)?'Sledujete':'Sledovat'}</button><button data-f="fr" aria-label="Přátelství" class="${fr()?'heart on':''}" style="${fr()?'color:var(--lk)':''}">${ic('heart',fr())}<small>${fr()?'Přátelé':S.req.has(u)?'Žádost čeká':'Zažádat o přátelství'}</small></button><button data-f="chat" aria-label="Otevřít chat">${ic('msg')}</button></div>${gsHtml}</div>${custom?`<div class="css-bar"><span class="css-msg mu2" role="status">${esc(cssMsg)}</span><button type="button" class="css-x" data-css-toggle aria-label="${cssOff?'Zapnout vlastní CSS':'Vypnout vlastní CSS'}">${ic(cssOff?'leaf':'x')}</button></div>`:''}${view}`;
      };
      draw();o.addEventListener('click',e=>{if(e.target.closest('.cl')){clearTimeout(cssT);opts.onClose?.();return}if(e.target.closest('[data-css-toggle]')){cssOff=!cssOff;cssMsg=cssOff?'Vlastní CSS vypnuto':'Vlastní CSS zapnuto';clearTimeout(cssT);draw();cssT=setTimeout(()=>{cssMsg='';const m=$('.css-msg',o);if(m)m.textContent=''},2000);return}const b=e.target.closest('[data-f]');if(!b)return;const k=b.dataset.f;if(k==='fol'){S.fol.has(u)?S.fol.delete(u):S.fol.add(u)}if(k==='fr'&&!fr()&&!S.req.has(u)){S.req.add(u);toast('Žádost odeslána')}if(k==='chat'){$('#ov').replaceChildren();show('msgs');return}draw()})}
    function openTopicSheet(k,opts={}){
      const isTag=!!D.tags[k],st=isTag?S.tfol:S.cfol,tg=S.coms[k];
      const o=sheet(isTag?'Detail hashtagu':'Detail komunity');
      const ord=[['new','Nejnovější'],['top','Nejlajkovanější za poslední měsíc'],['grow','Nejrychleji rostoucí']];
      let tsort='new';
      const draw=()=>{
        const on=st.has(k);
        const l=D.posts.filter(p=>shown(p)&&(tg?(p.com===k||(p.tags||[]).some(t=>tg.includes(t))):(p.tags||[]).includes(k)));
        const f={new:(a,b)=>a.h-b.h,top:(a,b)=>b.lm-a.lm,grow:(a,b)=>b.gr-a.gr}[tsort];
        o.innerHTML=`<div class="top"><button class="cl" aria-label="Zpět">${ic('left')}</button><span class="tg ${isTag?'':'cm'}" ${isTag?`style="--c:var(${D.tags[k]})"`:''}>${esc(k)}</span><div style="flex:1"></div><button class="chip ${on?'':'on'}" data-tfol>${on?'Sledujete':'Sledovat'}</button><div class="hd" style="flex:none"><button class="mn" aria-label="Možnosti">${ic('menu')}</button><div class="dd" hidden><button class="lnk danger" data-tblock>${isTag?'Zablokovat hashtag':'Zablokovat komunitu'}</button></div></div></div><div class="top" style="margin:8px 0"><select class="t-sort" aria-label="Řazení" style="flex:1">${ord.map(([v,n])=>`<option value="${v}" ${tsort===v?'selected':''}>${n}</option>`).join('')}</select></div><hr class="sep">`+feed(l,f);
      };
      draw();
      o.addEventListener('change',e=>{if(e.target.matches('.t-sort')){tsort=e.target.value;draw()}});
      o.addEventListener('click',e=>{
        if(e.target.closest('.cl')){opts.onClose?.();return}
        if(e.target.closest('[data-tfol]')){
          if(st.has(k)){
            showDialog({
              title:`Přestat sledovat ${isTag?'hashtag':'komunitu'} ${k}?`,
              text:isTag?'Příspěvky s tímto hashtagem se ti přestanou zobrazovat v horním výběru.':'Tato komunita se ti přestane zobrazovat v horním výběru.',
              confirmLabel:'Přestat sledovat',
              danger:true,
              onConfirm:()=>{st.delete(k);if(S.dsel===k)S.dsel='all';draw();toast('Přestali jste sledovat '+k)}
            });
          }else{st.add(k);draw();toast('Sledujete '+k)}
          return;
        }
        if(e.target.closest('[data-tblock]')){
          $$('.dd').forEach(x=>x.hidden=true);
          S.btopics.add(k);st.delete(k);if(S.dsel===k)S.dsel='all';
          o.remove();
          opts.onClose?.();
          if(S.tab==='search'&&!opts.onClose)renderSearch();
          toast((isTag?'Hashtag zablokován: ':'Komunita zablokována: ')+k);
        }
      });
    }
    function showDialog({title,text,checks=[],confirmLabel='Potvrdit',danger=false,onConfirm}){
      const d=document.createElement('dialog');
      d.className='wf-dlg';
      d.setAttribute('aria-labelledby','dlg-title');
      if('closedBy' in d)d.setAttribute('closedby','any');
      d.innerHTML=`<h2 id="dlg-title">${esc(title)}</h2>${text?`<p>${esc(text)}</p>`:''}<form method="dialog">${checks.length?`<div class="dlg-checks">${checks.map((c,i)=>`<label><input type="checkbox" data-ci="${i}" ${c.checked?'checked':''}><span>${esc(c.label)}</span></label>`).join('')}</div>`:''}<div class="dlg-acts"><button type="submit" class="chip" value="cancel" autofocus>Zrušit</button><button type="submit" class="chip ${danger?'danger':'on'}" value="ok">${esc(confirmLabel)}</button></div></form>`;
      let pressedOut=false;
      const out=e=>{const r=d.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
      d.addEventListener('pointerdown',e=>{pressedOut=out(e)});
      d.addEventListener('pointerup',e=>{if(pressedOut&&out(e))d.close()});
      d.addEventListener('close',()=>{
        const v=d.returnValue;d.returnValue='';
        if(v==='ok'){const vals=checks.map((_,i)=>d.querySelector(`[data-ci="${i}"]`)?.checked??false);onConfirm?.(vals)}
        d.remove();
      });
      $('#app').append(d);
      d.showModal();
    }
      function openAdd(initK=0,onDone){
        const o=sheet('W10 Přidat příspěvek');if(onDone)o.style.zIndex=8;S.aud.clear();let k=initK,pics=0,com='';const tags=new Set();
        const TY=[['image','Příspěvek'],['txt','Status'],['mus','Hudba'],['story','Story']],NM=['Nový příspěvek','Nový status','Sdílet hudbu','Sdílet příběh'];
        const draw=()=>{const tv=$('#tx',o)?.value||'';
          o.innerHTML=`<div class="top"><button class="cl" aria-label="Zpět">${ic('left')}</button><b style="flex:1">${NM[k]}</b></div><p class="mu2" style="margin-top:8px">Kdo to uvidí</p><div class="hs" style="margin-bottom:8px"><button class="chip sm ${S.aud.size?'':'on'}" data-a="all">Všichni sledující</button>${D.groups.map(g=>`<button class="chip sm ${S.aud.has(g.id)?'on':''}" style="--c:${g.color}" data-a="${g.id}">${g.name}</button>`).join('')}</div><div class="top ty">${TY.map(([i,n],j)=>`<button class="${j===k?'on':''}" data-k="${j}" aria-label="${n}">${ic(i)}</button>`).join('')}</div>${k===0||k===3?`<div class="hs" style="margin:10px 0"><button class="pick" data-pic aria-label="Vybrat fotky">${ic('image')}</button>${Array.from({length:pics},(_,i)=>`<div class="tile">${ph(i+9)}</div>`).join('')}</div>`:''}${k===2?`<button class="bn" type="button" data-mus style="margin:10px 0;width:100%">${ic('mus')} Vybrat skladbu</button>`:''}${k!==3?'<textarea id="tx" rows="4" placeholder="Napiš něco…"></textarea>':''}${k!==3?`<p class="mu2" style="margin-top:12px">Hashtagy</p><div class="hs">${Object.keys(D.tags).map(tg=>`<button class="chip sm ${tags.has(tg)?'on':''}" style="--c:var(${D.tags[tg]})" data-at="${tg}">${tg}</button>`).join('')}</div><p class="mu2" style="margin-top:12px">Komunita</p><div class="hs" style="margin-bottom:12px">${Object.keys(S.coms).map(cm=>`<button class="chip sm cm ${com===cm?'on':''}" data-ac="${esc(cm)}">${esc(cm)}</button>`).join('')}</div>`:''}<button class="bn" id="go">Sdílet</button>`;
          if($('#tx',o))$('#tx',o).value=tv};
          draw();
        o.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
          if(b=q('[data-k]'))k=+b.dataset.k;
          else if(q('[data-pic]'))pics=Math.min(pics+1,6);
          else if(b=q('[data-a]')){const a=b.dataset.a;a==='all'?S.aud.clear():S.aud.has(a)?S.aud.delete(a):S.aud.add(a)}
          else if(b=q('[data-at]')){const tg=b.dataset.at;tags.has(tg)?tags.delete(tg):tags.add(tg)}
          else if(b=q('[data-ac]')){const cm=b.dataset.ac;com=com===cm?'':cm}
          else if(q('#go')){if(k===3){S.myStory=true;o.remove();onDone?onDone():show('home');return toast('Story přidána')}const v=($('#tx',o)?.value||'').trim()||'Nový příspěvek';D.posts.push({id:Date.now(),by:D.me,t:['post','status','music'][k],h:0,imgs:Math.max(pics,1),cap:v,tx:v,song:'Nová skladba',tags:[...tags],...(com?{com}:{}),lm:0,gr:0});o.remove();onDone?onDone():show('home');return toast('Příspěvek zveřejněn')}
          else return;
          draw()})}
          function cmts(o,p){
            const s=$('.so',o).value,l=[...(D.com[p.id]||[])].sort((a,b)=>(b.by===D.me)-(a.by===D.me)||(!!b.pin-!!a.pin)||(s==='top'?b.l-a.l:s==='new'?a.h-b.h:b.h-a.h));
            $('.cl2',o).innerHTML=l.map(c=>{const k=p.id+c.tx,on=S.cl.has(k);return `<div class="c">${av(c.by,32)}<div style="flex:1"><b>${c.by}</b> ${c.pin?ic('pin'):''}<p>${esc(c.tx)}</p></div><button class="${on?'on':''}" data-c="${k}" aria-label="Líbí se mi">${ic('heart',on)}</button></div>`}).join('')||'<p class="mu2">Zatím žádné komentáře.</p>'}
            function openPost(id){
              const p=D.posts.find(x=>x.id===id),n=p.imgs||1,o=sheet('W2 Detail příspěvku'),multi=p.t==='post'&&n>1,lk=S.liked.has(p.id);
              o.classList.add('post-ov');
              const med=p.t==='post'?`<div class="car">${Array.from({length:n},(_,i)=>ph(p.id*10+i)).join('')}</div>${multi?`<span class="cnt">1/${n}</span><button class="nx pv" aria-label="Předchozí">${ic('left')}</button><button class="nx nn" aria-label="Další">${ic('right')}</button>`:''}`:body(p);
              const allTags=[...(p.com?[`<span class="tg cm">${esc(p.com)}</span>`]:[]),...(p.tags||[]).map(tagH)];
              o.innerHTML=`<div class="ov-top"><button class="cl" aria-label="Zpět">${ic('left')}</button><button class="mn" style="margin-inline-start:auto" aria-label="Menu příspěvku">${ic('menu')}</button></div>${postMenu(p)}<div class="post-body"><div class="hd" style="margin:2px 0 10px"><span class="u-link" data-u="${p.by}">${av(p.by,36)}<b>${p.by}</b></span><span class="mu2">${age(p.h)}</span></div><div class="media">${med}</div><div class="top act"><button class="lk ${lk?'on':''}" aria-label="Líbí se mi">${ic('heart',lk)}</button><button class="cm" aria-label="Komentáře">${ic('msg')}${(D.com[p.id]||[]).length?'<i class="dot"></i>':''}</button><button class="sh" aria-label="Sdílet">${ic('send')}</button></div><div class="panel" data-wf="W3 Popisek a komentáře">${p.t==='post'?`<p>${fmt(p.cap)}</p>`:''}${allTags.length?`<div class="tr"><div class="tags">${allTags.join('')}</div><button class="more" hidden>další</button></div>`:''}<hr class="sep"><div class="top ch"><b style="flex:1">Komentáře</b><select class="so" aria-label="Řazení komentářů"><option value="top">Nejoblíbenější</option><option value="new">Nejnovější</option><option value="old">Nejstarší</option></select></div><div class="cl2"></div></div><div class="top cbox"><input class="ci" placeholder="Napiš komentář…" aria-label="Komentář"><button class="chip on send">Odeslat</button></div></div>`;
              const tg=$('.tags',o),mo=$('.more',o),car=$('.car',o),md=$('.media',o),toC=()=>$('.ch',o).scrollIntoView({behavior:'smooth',block:'start'});
              cmts(o,p);requestAnimationFrame(()=>{if(tg&&mo)mo.hidden=!(tg.scrollWidth>tg.clientWidth)});
              const like=()=>{S.liked.has(p.id)?S.liked.delete(p.id):S.liked.add(p.id);const b=$('.lk',o),on=S.liked.has(p.id);b.classList.toggle('on',on);b.innerHTML=ic('heart',on)};
              car&&car.addEventListener('scroll',()=>{const i=Math.round(car.scrollLeft/car.clientWidth);const c=$('.cnt',o);if(c)c.textContent=`${i+1}/${n}`});
              let sx,sy;md.onpointerdown=e=>{sx=e.clientX;sy=e.clientY};
              md.onpointerup=e=>{const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dy)>60&&Math.abs(dy)>Math.abs(dx)*1.5)dy<0?o.remove():toC()};
              md.ondblclick=()=>{if(!S.liked.has(p.id))like();toast('Líbí se mi')};
              o.addEventListener('click',e=>{const t=e.target;
                if(t.closest('.lk'))like();
                else if(t.closest('.cm'))toC();
                else if(t.closest('.sh'))openShare();
                else if(t.closest('.pv'))car.scrollBy({left:-car.clientWidth,behavior:'smooth'});
                else if(t.closest('.nn'))car.scrollBy({left:car.clientWidth,behavior:'smooth'});
                else if(t.closest('.more')){tg.classList.toggle('o');mo.textContent=tg.classList.contains('o')?'méně':'další'}
                else if(t.closest('.send')){const i=$('.ci',o),v=i.value.trim();if(v){(D.com[p.id]=D.com[p.id]||[]).push({by:D.me,tx:v,l:0,h:0});i.value='';cmts(o,p)}}
                else{const c=t.closest('[data-c]');if(c){S.cl.has(c.dataset.c)?S.cl.delete(c.dataset.c):S.cl.add(c.dataset.c);cmts(o,p)}}});
              o.addEventListener('change',e=>{if(e.target.matches('.so'))cmts(o,p)})}
              document.addEventListener('mousedown',e=>{if(($('.dd:not([hidden])')&&!e.target.closest('.dd'))||($('.who-pop')&&!e.target.closest('.who-pop')))e.preventDefault()},true);
              document.addEventListener('click',e=>{const d=$('.dd:not([hidden])');if(d&&!e.target.closest('.dd')){$$('.dd').forEach(x=>x.hidden=true);e.stopPropagation();e.preventDefault();return}const w=$('.who-pop');if(w&&!e.target.closest('.who-pop')){w.closest('.sheet')?._closeWho?.();e.stopPropagation();e.preventDefault()}},true);
              $('#app').addEventListener('click',e=>{const t=e.target;let b;
                if(b=t.closest('[data-g]')){S.grp=b.dataset.g;return renderHome()}
                if(b=t.closest('[data-qt]')){S.qt=+b.dataset.qt;return srch()}
                if(t.closest('#q-clear')){S.q='';const qi=$('#q');if(qi){qi.value='';qi.blur()}srch();return}
                if(b=t.closest('[data-pick]')){const x=b.dataset.pick,isFol=D.tags[x]?S.tfol.has(x):S.cfol.has(x);if(!isFol)return openTopicSheet(x,{onClose:()=>renderSearch()});S.dsel=x;S.q='';return renderSearch()}
                if(t.closest('[data-ed]'))return openEdit();
                if(b=t.closest('[data-d]')){S.dsel=b.dataset.d;return renderSearch()}
                if(b=t.closest('[data-t]')){$('#ov').replaceChildren();const tb=b.dataset.t;return tb==='add'?openAdd():tb==='set'?openSettings():show(tb)}
                if(t.closest('#bell'))return openNotif();
                if(b=t.closest('[data-s]'))return openStory(b.dataset.s);
                if(t.closest('[data-set]'))return openSettings();
                if(b=t.closest('[data-x]'))return toast(b.dataset.x);
                if(b=t.closest('.pl')){const m=b.parentElement;m.classList.toggle('play');b.innerHTML=ic(m.classList.contains('play')?'pause':'play',1);return}
                if(b=t.closest('.mn')){const d=$('.dd',b.closest('.hd,.post-ov'));d.hidden=!d.hidden;return}
                if(b=t.closest('[data-dact]')){$$('.dd').forEach(x=>x.hidden=true);const k=b.dataset.k;if(b.dataset.dact==='fol'){const st=D.tags[k]?S.tfol:S.cfol;if(st.has(k)){st.delete(k);S.dsel='all';toast('Přestali jste sledovat '+k)}else{st.add(k);toast('Sledujete '+k)}return renderSearch()}return toast('Nahlášeno: '+k)}
                if(b=t.closest('[data-act]')){$$('.dd').forEach(x=>x.hidden=true);if(b.dataset.act==='hide'){S.hide.add(+b.dataset.id);$('#ov .post-ov')?.remove();show(S.tab)}else toast(b.dataset.act==='rp'?'Profil nahlášen':'Příspěvek nahlášen');return}
                if(b=t.closest('[data-u]')){$$('.dd').forEach(x=>x.hidden=true);return openProfile(b.dataset.u)}
                if(b=t.closest('.card'))return openPost(+b.dataset.id)});
              $('#app').addEventListener('change',e=>{if(e.target.id==='psel'){S.view=e.target.value;renderProf()}if(e.target.id==='so2'){S.sort=e.target.value;renderSearch()}});
              let dragEl=null,dragX=0,dragSL=0,dragMoved=false,blockChipClick=false;
              $('#app').addEventListener('pointerdown',e=>{
                if(e.pointerType==='touch'||e.button!==0)return;
                const el=e.target.closest('.hs,.hs-wrap');
                if(!el||el.scrollWidth<=el.clientWidth)return;
                dragEl=el;dragX=e.clientX;dragSL=el.scrollLeft;dragMoved=false;
              });
              window.addEventListener('pointermove',e=>{
                if(!dragEl)return;
                const dx=e.clientX-dragX;
                if(!dragMoved&&Math.abs(dx)>4){dragMoved=true;dragEl.classList.add('drag')}
                if(dragMoved)dragEl.scrollLeft=dragSL-dx;
              });
                const endDrag=()=>{
                  if(!dragEl)return;
                  dragEl.classList.remove('drag');
                  if(dragMoved){blockChipClick=true;setTimeout(()=>{blockChipClick=false},0)}
                  dragEl=null;dragMoved=false;
                };
                window.addEventListener('pointerup',endDrag);
                window.addEventListener('pointercancel',endDrag);
                $('#app').addEventListener('click',e=>{if(blockChipClick&&e.target.closest('.hs,.hs-wrap')){e.stopPropagation();e.preventDefault();blockChipClick=false}},true);
                $('#app').addEventListener('scroll',e=>{const el=e.target;if(el.matches?.('.hs,.hs-wrap'))syncScroller(el)},true);
                window.addEventListener('resize',()=>{$$('.hs,.hs-wrap').forEach(syncScroller)});
                let X0,Y0,ok;const pg=$('#pages');
                pg.addEventListener('pointerdown',e=>{if($('.dd:not([hidden])')){ok=false;return}ok=!e.target.closest('.hs,.hs-wrap,input,textarea,select');X0=e.clientX;Y0=e.clientY});
                pg.addEventListener('pointerup',e=>{if(!ok)return;const dx=e.clientX-X0,dy=e.clientY-Y0;
                  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){const o=navList().filter(t=>t!=='add'&&t!=='set'),i=o.indexOf(S.tab)+(dx<0?1:-1);if(o[i])show(o[i])}});
                document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
                  if(e.key==='d')document.body.classList.toggle('dbg');if(e.key==='Escape')$('#ov').lastElementChild?.remove()});
                show('home');

                // ===== Nastavení (W12) a skupiny (W13) =====
                const NAV={home:'Domovská stránka',msgs:'Zprávy',add:'Přidat příspěvek',search:'Hledání',prof:'Profil',set:'Nastavení'};
                const PAL=['#2ecc71','#3b82f6','#7c5cff','#ec4899','#f59e0b','#facc15','#14b8a6','#ef4444'];
                function refresh(){const l=navList().filter(t=>t!=='add'&&t!=='set');if(S.tab!=='prof'&&!l.includes(S.tab))S.tab=l[0]||'prof';show(S.tab)}
                function openSettings(){
                  const o=sheet('W12 Nastavení'),gt=u=>{const gs=gAllOf(u);if(!gs.length)return '';return `<span class="g-dots"><span class="tg" style="--c:${gs[0].color}">${esc(gs[0].name)}</span>${gs.slice(1).map(g=>`<i class="sw sm" style="background:${g.color}" title="${esc(g.name)}"></i>`).join('')}</span>`};
                  const H={g:'Skupiny určují, kdo uvidí tvé příspěvky a profil.',n:'Na liště musí zůstat Profil nebo Nastavení.'};
                  const tabs=['Koho sleduji','Kdo sleduje mě','Přátelství','Komunity','Hashtagy'],lists=()=>[[...S.fol],[...S.followers],[...S.acc],[...S.cfol],[...S.tfol]];
                  const sec=(id,t,h,c)=>`<details data-sec="${id}" ${S.so===id?'open':''}><summary>${t}${h?`<button class="hlp" data-h="${h}" aria-label="Nápověda">?</button>`:''}</summary>${c}</details>`;
                  const folRow=u=>{
                    if(S.ft<3){
                      const act=S.ft===0?`<button class="chip" data-un="${esc(u)}">Přestat sledovat</button>`:S.ft===1?`<button class="chip" data-rem-fol="${esc(u)}">Odebrat</button>`:`<button class="chip" data-rem-fr="${esc(u)}">Odebrat</button>`;
                      return `<div class="row clickable" data-open-user="${esc(u)}">${av(u,36)}<b style="flex:1">${esc(u)}</b>${gt(u)}${act}</div>`;
                    }
                    const pill=S.ft===3?`<span class="tg cm">${esc(u)}</span>`:`<span class="tg" style="--c:var(${D.tags[u]})">${esc(u)}</span>`;
                    return `<div class="row clickable" data-open-topic="${esc(u)}">${pill}</div>`;
                  };
                  const grpBody=()=>{
                    const tabsHtml=`<div class="hs" style="margin-bottom:8px">${['Skupiny','Uživatelé'].map((t,i)=>`<button class="chip ${S.gt===i?'on':''}" data-gt="${i}">${t}</button>`).join('')}</div>`;
                    if(S.gt===0){
                      return tabsHtml+D.groups.map(g=>`<div class="row"><i class="sw" style="background:${g.color}"></i><div style="flex:1"><b>${esc(g.name)}</b><div class="mu2">${g.users.join(', ')||'Bez členů'}</div></div><button class="chip" data-eg="${g.id}">Upravit</button></div>`).join('')+'<button class="chip on" data-eg="new">Vytvořit skupinu</button>';
                    }
                    const fols=[...S.followers];
                    return tabsHtml+(fols.map(u=>`<div class="g-user"><div class="row">${av(u,36)}<b style="flex:1">${esc(u)}</b></div><div class="g-picks">${D.groups.length?D.groups.map(g=>`<button class="chip sm ${g.users.includes(u)?'on':''}" style="--c:${g.color}" data-ug="${esc(u)}:${g.id}">${esc(g.name)}</button>`).join(''):'<span class="mu2">Zatím žádné skupiny</span>'}</div></div>`).join('')||'<p class="mu2" style="padding:8px 0">Nikdo tě nesleduje</p>');
                  };
                  const draw=()=>{o.innerHTML=`<div class="top">${X}<b style="flex:1">Nastavení</b></div>`
                  +sec('s','Sledování','',`<div class="hs sb">${tabs.map((t,i)=>`<button class="chip ${S.ft===i?'on':''}" data-ft="${i}">${t}</button>`).join('')}</div>`+(lists()[S.ft].map(folRow).join('')||'<p class="mu2" style="padding:8px 0">Nic tu není</p>'))
                  +sec('g','Skupiny','g',grpBody())
                  +sec('n','Navigační lišta','n',`<div class="nav-list">${S.order.map(t=>`<div class="row nav-row" data-nav-item="${t}"><button class="nav-drag" aria-label="Přesunout ${NAV[t]}">${ic('grip')}</button>${ic(L[t][0])}<b style="flex:1">${NAV[t]}</b><button class="chip ${S.on.has(t)?'on':''}" data-nv="${t}">${S.on.has(t)?'Zobrazeno':'Skryto'}</button></div>`).join('')}</div>`)
                  +sec('f','Feed','',`<p class="mu2">Rozložení</p><div class="hs">${[1,2].map(n=>`<button class="chip ${S.cols===n?'on':''}" data-cols="${n}">${n===1?'Jeden sloupec':'Rozšířené (2 sloupce)'}</button>`).join('')}</div><p class="mu2" style="margin-top:8px">Čerstvost feedu</p><div class="hs">${[1,3,7].map(n=>`<button class="chip ${S.fresh===n?'on':''}" data-fr="${n}">${{1:'1 den',3:'3 dny',7:'7 dní'}[n]}</button>`).join('')}<input type="number" min="1" value="${S.fresh}" data-frc aria-label="Vlastní počet dní" style="width:80px"></div><div class="row" style="margin-top:8px"><b style="flex:1">Příběhy</b><button class="chip ${S.feat.stories?'on':''}" data-fe="stories">${S.feat.stories?'Zapnuto':'Vypnuto'}</button></div>`)
                  +sec('p','Podpora provozu','',`<p>Síť provozuje nezisková organizace a financují ji uživatelé.</p><p class="mu2">Pokud dary nestačí, zobrazují se necílené reklamy. Čím více lidé přispějí, tím méně reklam uvidí všichni.</p><div class="hs">${['100 Kč','300 Kč','Vlastní částka'].map(a=>`<button class="chip" data-x="Díky! Dar je jen ukázka.">${a}</button>`).join('')}</div>`)
                  +'<div class="set-actions"><button class="chip" data-x="Odhlášení je jen ukázka">Odhlásit se</button><button class="chip danger" data-del-data>Smazat data</button><button class="chip danger" data-del-acc>Smazat účet</button></div>'};
                  S.redraw=draw;draw();
                  const reduceMotion=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                  const moveNavNode=(list,item,ref,handle,pid)=>{
                    if('moveBefore' in list)list.moveBefore(item,ref);
                    else ref?ref.before(item):list.append(item);
                    if(handle&&pid!=null&&!handle.hasPointerCapture(pid))try{handle.setPointerCapture(pid)}catch{}
                  };
                  o.addEventListener('pointerdown',e=>{
                    if(e.button!==0)return;
                    const handle=e.target.closest('.nav-drag');if(!handle)return;
                    const item=handle.closest('.nav-row'),list=item?.parentElement;if(!list)return;
                    e.preventDefault();
                    const pid=e.pointerId;
                    try{handle.setPointerCapture(pid)}catch{}
                    let startY=e.clientY,startScroll=o.scrollTop;
                    item.classList.add('dragging');
                    document.documentElement.classList.add('nav-dragging');
                    const onMove=ev=>{
                      if(ev.pointerId!==pid)return;
                      let dy=(ev.clientY-startY)+(o.scrollTop-startScroll);
                      item.style.translate=`0px ${dy}px`;
                      const ir=item.getBoundingClientRect(),cy=ir.top+ir.height/2;
                      const sibs=[...list.children].filter(x=>x!==item);
                      const after=sibs.find(s=>{const sr=s.getBoundingClientRect();return sr.top+sr.height/2>cy})||null;
                      if(after!==item.nextElementSibling){
                        const oldTops=new Map([...list.children].map(x=>[x,x.getBoundingClientRect().top]));
                        moveNavNode(list,item,after,handle,pid);
                        const shift=item.getBoundingClientRect().top-oldTops.get(item);
                        startY+=shift;
                        dy=(ev.clientY-startY)+(o.scrollTop-startScroll);
                        item.style.translate=`0px ${dy}px`;
                        if(!reduceMotion()){
                          sibs.forEach(s=>{
                            const d=oldTops.get(s)-s.getBoundingClientRect().top;
                            if(Math.abs(d)>1)s.animate([{translate:`0px ${d}px`},{translate:'0px 0px'}],{duration:180,easing:'ease-out'});
                          });
                        }
                        S.order=[...list.children].map(x=>x.dataset.navItem);
                        renderNav();
                      }
                    };
                    const onEnd=ev=>{
                      if(ev.pointerId!==undefined&&ev.pointerId!==pid)return;
                      window.removeEventListener('pointermove',onMove);
                      window.removeEventListener('pointerup',onEnd);
                      window.removeEventListener('pointercancel',onEnd);
                      handle.removeEventListener('lostpointercapture',onEnd);
                      const beforeTop=item.getBoundingClientRect().top;
                      item.style.translate='';
                      item.classList.remove('dragging');
                      document.documentElement.classList.remove('nav-dragging');
                      const d=beforeTop-item.getBoundingClientRect().top;
                      if(!reduceMotion()&&Math.abs(d)>1)item.animate([{translate:`0px ${d}px`},{translate:'0px 0px'}],{duration:180,easing:'ease-out'});
                      S.order=[...list.children].map(x=>x.dataset.navItem);
                      refresh();
                    };
                    window.addEventListener('pointermove',onMove);
                    window.addEventListener('pointerup',onEnd);
                    window.addEventListener('pointercancel',onEnd);
                    handle.addEventListener('lostpointercapture',onEnd);
                  });
                  o.addEventListener('keydown',e=>{
                    const handle=e.target.closest('.nav-drag');if(!handle)return;
                    if(e.key!=='ArrowUp'&&e.key!=='ArrowDown')return;
                    e.preventDefault();
                    const item=handle.closest('.nav-row'),list=item?.parentElement;if(!list)return;
                    const up=e.key==='ArrowUp',sib=up?item.previousElementSibling:item.nextElementSibling;
                    if(!sib)return;
                    const oldTops=new Map([...list.children].map(x=>[x,x.getBoundingClientRect().top]));
                    moveNavNode(list,item,up?sib:sib.nextElementSibling,null,null);
                    if(!reduceMotion()){
                      [item,sib].forEach(x=>{
                        const d=oldTops.get(x)-x.getBoundingClientRect().top;
                        if(Math.abs(d)>1)x.animate([{translate:`0px ${d}px`},{translate:'0px 0px'}],{duration:180,easing:'ease-out'});
                      });
                    }
                    handle.focus({preventScroll:true});
                    S.order=[...list.children].map(x=>x.dataset.navItem);
                    refresh();
                  });
                  o.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
                    if(b=q('.hlp')){e.preventDefault();return toast(H[b.dataset.h])}
                    if(b=q('summary')){e.preventDefault();const id=b.parentElement.dataset.sec;S.so=S.so===id?'':id;return draw()}
                    if(b=q('[data-nv]')){const t=b.dataset.nv;S.on.has(t)?S.on.delete(t):S.on.add(t);if(!S.on.has('prof')&&!S.on.has('set')){S.on.add(t);toast(H.n)}}
                    else if(b=q('[data-ft]'))S.ft=+b.dataset.ft;
                    else if(b=q('[data-gt]'))S.gt=+b.dataset.gt;
                    else if(b=q('[data-ug]')){const[u,gid]=b.dataset.ug.split(':'),g=D.groups.find(x=>x.id===gid);if(g)g.users=g.users.includes(u)?g.users.filter(x=>x!==u):[...g.users,u]}
                    else if(b=q('[data-un]'))S.fol.delete(b.dataset.un);
                    else if(b=q('[data-rem-fol]')){S.followers.delete(b.dataset.remFol);toast('Sledující odebrán')}
                    else if(b=q('[data-rem-fr]')){
                      const u=b.dataset.remFr;
                      return showDialog({
                        title:`Odebrat z přátelství (${u})`,
                        text:'Vyber si, jak má vypadat další sledování:',
                        checks:[
                          {label:`Nechat uživatele ${u} mě sledovat`,checked:S.followers.has(u)},
                          {label:`Sledovat uživatele ${u}`,checked:S.fol.has(u)}
                        ],
                        confirmLabel:'Odebrat',
                        danger:true,
                        onConfirm:([keepFollower,keepFollowing])=>{
                          S.acc.delete(u);
                          keepFollower?S.followers.add(u):S.followers.delete(u);
                          keepFollowing?S.fol.add(u):S.fol.delete(u);
                          draw();toast(`Přátelství s ${u} odebráno`);
                        }
                      });
                    }
                    else if(b=q('[data-open-user]'))return openProfile(b.dataset.openUser,{back:true,onClose:draw});
                    else if(b=q('[data-open-topic]'))return openTopicSheet(b.dataset.openTopic,{onClose:draw});
                    else if(b=q('[data-eg]'))return openGroup(b.dataset.eg);
                    else if(b=q('[data-cols]'))S.cols=+b.dataset.cols;
                    else if(b=q('[data-fr]'))S.fresh=+b.dataset.fr;
                    else if(b=q('[data-fe]')){const k=b.dataset.fe;S.feat[k]=S.feat[k]?0:1}
                    else if(q('[data-del-data]'))return showDialog({title:'Smazat data?',text:'Opravdu chceš smazat lokální data aplikace? (Ukázka)',confirmLabel:'Smazat data',danger:true,onConfirm:()=>toast('Data smazána (ukázka)')});
                    else if(q('[data-del-acc]'))return showDialog({title:'Smazat účet?',text:'Tato akce trvale smaže tvůj účet a příspěvky. (Ukázka)',confirmLabel:'Smazat účet',danger:true,onConfirm:()=>toast('Účet smazán (ukázka)')});
                    else return;
                    draw();refresh()});
                    o.addEventListener('change',e=>{if(e.target.matches('[data-frc]')){S.fresh=Math.max(1,+e.target.value||3);draw();refresh()}})}
                    function openGroup(id){
                      const src=id==='new'?{id:'g'+Date.now(),name:'',color:PAL[3],users:[],n:1}:D.groups.find(x=>x.id===id),g={...src,users:[...src.users]},o=sheet('W13 Vytvoření a úprava skupiny');let sure=0;
                      const toHex=c=>{if(/^#[0-9a-f]{6}$/i.test(c))return c;const m=c.match(/var\((--[^)]+)\)/);return m?getComputedStyle(document.documentElement).getPropertyValue(m[1]).trim()||PAL[3]:PAL[3]};
                      const draw=()=>{o.innerHTML=`<div class="top">${X}<b style="flex:1">${g.n?'Nová skupina':'Upravit skupinu'}</b><button class="chip on" data-sv>Uložit</button></div><p class="mu2">Název</p><input id="gn" value="${esc(g.name)}" placeholder="Například Rodina"><p class="mu2" style="margin-top:12px">Barva</p><div class="hs" style="align-items:center">${PAL.map(c=>`<button class="sw2 ${toHex(g.color).toLowerCase()===c.toLowerCase()?'on':''}" style="background:${c}" data-c="${c}" aria-label="Vybrat barvu"></button>`).join('')}<input type="color" class="cpick" data-cpick value="${toHex(g.color)}" aria-label="Vlastní barva z pickeru"></div><p class="mu2" style="margin-top:12px">Uživatelé</p>${['Petr2','Václav3','Marek4'].map(u=>`<label class="row"><input type="checkbox" data-u2="${u}" ${g.users.includes(u)?'checked':''} style="width:24px;height:24px">${av(u,32)}<b>${u}</b></label>`).join('')}${g.n?'':`<button class="chip" style="margin:12px 0" data-del>${sure?'Opravdu smazat? Klepni znovu':'Smazat skupinu'}</button>`}`};
                      draw();
                      const done=()=>{o.remove();refresh();S.redraw&&$('#ov [data-wf^="W12"]')&&S.redraw()};
                      o.addEventListener('input',e=>{if(e.target.id==='gn')g.name=e.target.value;if(e.target.matches('[data-cpick]'))g.color=e.target.value});
                      o.addEventListener('change',e=>{const u=e.target.dataset.u2;if(u)g.users=e.target.checked?[...g.users,u]:g.users.filter(x=>x!==u);if(e.target.matches('[data-cpick]')){g.color=e.target.value;draw()}});
                      o.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
                        if(b=q('[data-c]')){g.color=b.dataset.c;draw()}
                        else if(b=q('[data-sv]')){g.name=g.name.trim()||'Skupina';const{n,...c}=g;const i=D.groups.findIndex(x=>x.id===g.id);i<0?D.groups.push(c):D.groups[i]=c;done()}
                        else if(b=q('[data-del]')){if(!sure){sure=1;draw()}else{D.groups=D.groups.filter(x=>x.id!==g.id);if(S.grp===g.id)S.grp='all';done()}}})}

                        // ===== Profil: presety a widgety (W4, W5, W6), hledání (W8), komunity (W14) =====
                        Object.assign(S,{q:'',qt:0,coms:{'Game development':['#gamedev','#indiegamedev','#videogames'],'Pixel art & Ilustrace':['#pixelart','#gamedev'],'Herní audio':['#sounddesign','#synthwave'],'Retro & Herní foto':['#retro','#virtualphotography']},cfol:new Set(['Game development']),hl:['Výběr 1','Výběr 2','Výběr 3']});
                        $('#app').addEventListener('input',e=>{if(e.target.id==='q'){S.q=e.target.value;srch()}});
                        const WN={avatar:'Profilová fotka',bio:'Bio',story:'Výběr ze storíček',stories:'Všechny výběry',spost:'Specifický příspěvek',posts:'Všechny příspěvky',lpost:'Nejnovější příspěvek',tagged:'Kde jsem označen',sstat:'Specifický status',astat:'Všechny statusy',lstat:'Nejnovější status',smus:'Specifická hudba',amus:'Všechna hudba',lmus:'Nejnovější hudba',photo:'Fotka',text:'Text',hr:'Oddělovač',css:'Custom CSS'};
                        const WCAT=[['Profil',['avatar','bio','story','stories']],['Příspěvky',['spost','posts','lpost','tagged','sstat','astat','lstat','smus','amus','lmus']],['Obsah a rozvržení',['photo','text','hr','css']]];
                        const BG=['#1a1d25','#262b3a','#16301f','#14284d','#2d1f4d','#4d1f3a','linear-gradient(135deg,#3b2a8c,#c2417a)','linear-gradient(135deg,#0f4c5c,#5fa8a0)','linear-gradient(135deg,#7a3e00,#e6a23c)'];
                        const SZ=[[1,1],[2,1],[2,2],[4,1]];
                        const A={k:'avatar',w:2,h:2,ax:'center',ay:'center'},B={k:'bio',w:2,h:1,ax:'center',ay:'center'},PO={k:'posts',w:2,h:6};
                        S.pre=[{id:'c',name:'Cizí účet',who:['Cizí účet'],cols:2,bg:BG[0],w:[{...A}]},{id:'s',name:'Sledující',who:['Sledující'],cols:2,bg:BG[0],w:[{...A},{...B},{...PO}]}];
                        const OT=[
                          {cols:2,bg:BG[0],w:[{k:'avatar',c:1,r:1,w:1,h:2},{k:'bio',c:2,r:1,w:1,h:2},{k:'hr',c:1,r:3,w:2,h:1},{k:'lpost',c:1,r:4,w:2,h:4}]},
                          {cols:2,bg:BG[1],w:[{k:'css',c:1,r:1,w:2,h:1},{k:'avatar',c:1,r:2,w:1,h:2},{k:'bio',c:2,r:2,w:1,h:2},{k:'stories',c:1,r:4,w:2,h:2},{k:'posts',c:1,r:6,w:2,h:6}]},
                          {cols:2,bg:BG[7],w:[{k:'css',c:1,r:1,w:2,h:1},{k:'avatar',c:1,r:2,w:1,h:2},{k:'bio',c:2,r:2,w:1,h:2},{k:'stories',c:1,r:4,w:2,h:2},{k:'lstat',c:1,r:6,w:1,h:2},{k:'lmus',c:2,r:6,w:1,h:2},{k:'hr',c:1,r:8,w:2,h:1},{k:'posts',c:1,r:9,w:2,h:6}]}
                        ];
                        function wd(k,u,w,i,ed){
                          const mine=D.posts.filter(p=>p.by===u).sort((a,b)=>a.h-b.h),last=t=>mine.find(p=>p.t===t),pick=t=>(w.pid&&mine.find(p=>p.id===w.pid))||last(t),allT=t=>mine.filter(p=>p.t===t).map(card).join('')||'<p class="mu2">Zatím nic</p>',none='<p class="mu2">Zatím nic</p>',c1=p=>p?card(p):none;
                          return {posts:()=>mine.map(card).join('')||none,avatar:()=>`<div class="ctr">${av(u,72)}</div>`,bio:()=>`<p>${D.users[u].bio}</p>`,text:()=>`<p ${ed?`contenteditable data-wt="${i}"`:''}>${esc(w.t||'Vlastní text')}</p>`,spost:()=>c1(pick('post')),lpost:()=>c1(last('post')),photo:()=>ph(D.users[u].photo||i+3),sstat:()=>c1(pick('status')),astat:()=>allT('status'),lstat:()=>c1(last('status')),smus:()=>c1(pick('music')),amus:()=>allT('music'),lmus:()=>c1(last('music')),tagged:()=>c1(D.posts.find(p=>(p.cap||'').includes('@'+u))),hr:()=>'<hr>',css:()=>`<div class="css-wg"><code>Custom CSS</code><span class="mu2">Vlastní styl profilu</span></div>`,story:()=>{const su=w.su||S.hl[0];return `<div class="ctr">${hlPh(48)}<small>${esc(su)}</small></div>`},stories:()=>`<div class="hs">${S.hl.map(x=>`<div class="ctr" style="margin:0">${hlPh(48)}<small>${esc(x)}</small></div>`).join('')}</div>`}[k]()}
                          function compactEmptyRows(widgets){
                            const maxR=Math.max(0,...widgets.map(x=>(x.r||1)+(x.h||1)-1));
                            let shift=0;const rowMap={};
                            for(let r=1;r<=maxR;r++){
                              if(widgets.some(x=>x.r<=r&&r<x.r+x.h))rowMap[r]=r-shift;
                              else shift++;
                            }
                            widgets.forEach(x=>{if(rowMap[x.r])x.r=rowMap[x.r]});
                          }
                          function ensureLayout(pr){
                            const cols=pr.cols||2,occ=[];
                            const isFree=(c,r,w,h)=>{for(let rr=r;rr<r+h;rr++)for(let cc=c;cc<c+w;cc++)if(occ[rr]?.[cc])return false;return true};
                            const mark=(c,r,w,h)=>{for(let rr=r;rr<r+h;rr++){occ[rr]=occ[rr]||[];for(let cc=c;cc<c+w;cc++)occ[rr][cc]=true}};
                            const cssW=pr.w.find(w=>w.k==='css');
                            if(cssW){cssW.c=1;cssW.r=1;cssW.w=cols;cssW.h=1;mark(1,1,cols,1)}
                            pr.w.forEach(w=>{
                              if(w.k==='css')return;
                              w.w=Math.max(1,Math.min(cols,w.w||1));w.h=Math.max(1,Math.min(14,w.h||1));
                              if(w.c&&w.r){w.c=Math.max(1,Math.min(cols-w.w+1,w.c));while(!isFree(w.c,w.r,w.w,w.h))w.r++;mark(w.c,w.r,w.w,w.h)}
                            });
                            pr.w.forEach(w=>{
                              if(w.k==='css')return;
                              if(!w.c||!w.r){
                                for(let r=1;;r++){
                                  let ok=false;
                                  for(let c=1;c<=cols-w.w+1;c++)if(isFree(c,r,w.w,w.h)){w.c=c;w.r=r;mark(c,r,w.w,w.h);ok=true;break}
                                  if(ok)break;
                                }
                              }
                            });
                          }
                          function resolveOverlaps(widgets,fixed,cols){
                            const cssW=widgets.find(w=>w.k==='css');
                            if(cssW){cssW.c=1;cssW.r=1;cssW.w=cols;cssW.h=1}
                            widgets.forEach(w=>{if(w.k==='css')return;w.w=Math.max(1,Math.min(cols,w.w||1));w.h=Math.max(1,Math.min(14,w.h||1));w.c=Math.max(1,Math.min(cols-w.w+1,w.c||1));w.r=Math.max(1,w.r||1)});
                            const ov=(a,b)=>a.c<b.c+b.w&&a.c+a.w>b.c&&a.r<b.r+b.h&&a.r+a.h>b.r;
                            const placed=cssW?[cssW]:[];
                            if(fixed&&fixed!==cssW){while(placed.some(p=>ov(fixed,p)))fixed.r++;placed.push(fixed)}
                            const rest=widgets.filter(w=>w!==fixed&&w!==cssW).sort((a,b)=>a.r-b.r||a.c-b.c);
                            for(const w of rest){while(placed.some(p=>ov(w,p)))w.r++;placed.push(w)}
                            compactEmptyRows(widgets);
                            widgets.sort((a,b)=>a.r-b.r||a.c-b.c);
                          }
                          const wgStyle=w=>{
                            const ax=w.ax==='center'?'center':w.ax==='right'?'flex-end':'flex-start';
                            const ay=w.ay==='center'?'center':w.ay==='bottom'?'flex-end':'flex-start';
                            const ta=w.ax==='center'?'center':w.ax==='right'?'right':'left';
                            return `${w.bg?`background:${w.bg};`:''}align-items:${ax};justify-content:${ay};text-align:${ta}`;
                          };
                          function confirmDeleteWidget(p,wi,sync,onConfirm){
                            const bg=document.createElement('div');bg.className='aw-pick-bg';bg.style.zIndex=13;
                            bg.innerHTML=`<div class="aw-pick" role="dialog" aria-modal="true" aria-label="Smazat widget" style="padding:16px;gap:12px"><b>Smazat widget?</b><p class="mu2">Opravdu chcete tento widget odstranit?</p><div class="top" style="justify-content:flex-end;gap:8px"><button type="button" class="chip sm" data-cdel="0">Zrušit</button><button type="button" class="chip sm" style="background:var(--lk);color:#fff" data-cdel="1">Smazat</button></div></div>`;
                            $('#ov').append(bg);
                            bg.addEventListener('click',ev=>{
                              const b=ev.target.closest('[data-cdel]');
                              if(ev.target===bg||b?.dataset.cdel==='0')bg.remove();
                              else if(b?.dataset.cdel==='1'){p.w.splice(wi,1);compactEmptyRows(p.w);bg.remove();onConfirm?.();sync()}
                            });
                          }
                          function openWidgetSettings(p,wi,sync){
                            const w=p.w[wi];if(!w)return;
                            const bg=document.createElement('div');bg.className='ws-bg';
                            const draft={ax:w.ax||'left',ay:w.ay||'top',bg:w.bg||''};
                            const hexC=c=>c.match(/#[0-9a-f]{6}/i)?.[0]||'#1a1d25';
                            const cols=BG.slice(0,6);
                            const drawWs=()=>{
                              bg.innerHTML=`<div class="ws-top"><button class="chip sm ws-del" data-ws-del>${ic('trash')} Smazat</button></div>
                              <div class="ws-stage"><div class="ws-prev" style="width:min(100%,${Math.round(w.w*150)}px);min-height:${Math.max(56,w.h*48)}px;${wgStyle(draft)}">${wd(w.k,D.me,w,wi,0)}</div></div>
                              <div class="ws-bot">
                                <div class="ws-opts">
                                  <div class="ws-row">
                                    <div class="ws-seg" role="group" aria-label="Vodorovné zarovnání">${[['left','←','Doleva'],['center','↔','Doprostřed'],['right','→','Doprava']].map(([v,lb,ar])=>`<button type="button" class="${draft.ax===v?'on':''}" data-ws-ax="${v}" aria-label="${ar}">${lb}</button>`).join('')}</div>
                                    <div class="ws-seg" role="group" aria-label="Svislé zarovnání">${[['top','↑','Nahoru'],['center','↕','Doprostřed'],['bottom','↓','Dolů']].map(([v,lb,ar])=>`<button type="button" class="${draft.ay===v?'on':''}" data-ws-ay="${v}" aria-label="${ar}">${lb}</button>`).join('')}</div>
                                  </div>
                                  <div class="ws-row">
                                    <button type="button" class="ws-sw tr ${!draft.bg?'on':''}" data-ws-bg="" aria-label="Průhledné pozadí"></button>
                                    ${cols.map(c=>`<button type="button" class="ws-sw ${draft.bg===c?'on':''}" style="background:${c}" data-ws-bg="${c}" aria-label="Barva pozadí"></button>`).join('')}
                                    <input type="color" data-ws-bgc value="${hexC(draft.bg)}" aria-label="Vlastní barva pozadí" style="width:32px;height:24px;padding:1px;border-radius:6px;cursor:pointer;flex:none">
                                  </div>
                                </div>
                                <div class="ws-acts"><button type="button" class="chip sm" data-ws-cancel>Zrušit</button><button type="button" class="chip sm on" data-ws-save>Uložit</button></div>
                              </div>`;
                            };
                            drawWs();
                            $('#ov').append(bg);
                            bg.addEventListener('click',e=>{
                              const q=s=>e.target.closest(s);let b;
                              if(q('[data-ws-del]'))return confirmDeleteWidget(p,wi,sync,()=>bg.remove());
                              if(q('[data-ws-cancel]'))return bg.remove();
                              if(q('[data-ws-save]')){w.ax=draft.ax;w.ay=draft.ay;if(draft.bg)w.bg=draft.bg;else delete w.bg;bg.remove();return sync()}
                              if(b=q('[data-ws-ax]')){draft.ax=b.dataset.wsAx;return drawWs()}
                              if(b=q('[data-ws-ay]')){draft.ay=b.dataset.wsAy;return drawWs()}
                              if(b=q('[data-ws-bg]')){draft.bg=b.dataset.wsBg;return drawWs()}
                            });
                            bg.addEventListener('input',e=>{
                              if(e.target.dataset.wsBgc){
                                draft.bg=e.target.value;
                                const pv=$('.ws-prev',bg);if(pv)pv.style.background=draft.bg;
                                $$('.ws-sw',bg).forEach(x=>x.classList.remove('on'));
                              }
                            });
                          }
                          function grid(pr,u,ed,noBg){
                            ensureLayout(pr);
                            const hasCss=pr.w.some(w=>w.k==='css');
                            return `<div class="pgrid ${ed?'ed':''} ${hasCss?'has-css':''}" style="${noBg?'':'background:'+pr.bg+';'}position:relative;grid-template-columns:repeat(${pr.cols},1fr)">${pr.w.map((w,i)=>{
                              const ww=Math.min(w.w,pr.cols);
                              const hd=ed?(w.k==='css'?`<div class="wc"><button data-wx="${i}" aria-label="Smazat widget">${ic('trash')}</button></div>`:['nw','n','ne','e','se','s','sw','w'].map(h=>`<i class="hd2 ${h}" data-rz="${h}" data-i="${i}"></i>`).join('')+`<div class="wc"><button data-mvg="${i}" aria-label="Přesunout widget">${ic('dragc')}</button><button data-wed="${i}" aria-label="Nastavení widgetu">${ic('pen')}</button><button data-wx="${i}" aria-label="Smazat widget">${ic('trash')}</button></div>`):'';
                              return `<div class="wg ${w.h===1?'h1':''} ${ww===1?'w1':''} ${w.k==='css'?'wg-css':''}" data-wi="${i}" style="grid-column:${w.c}/span ${ww};grid-row:${w.r}/span ${w.h};${wgStyle(w)}">${wd(w.k,u,w,i,ed)}${hd}</div>`;
                            }).join('')}</div>`;
                          }
                          function openPrev(pr){const o=sheet('W6 Náhled profilu');o.style.background=pr.bg;o.innerHTML=`<div class="top"><button class="cl" aria-label="Zpět">${ic('left')}</button><b style="flex:1;text-align:center">${D.me}</b><span style="width:44px"></span></div><p class="mu2" style="text-align:center">Náhled: ${esc(pr.name)}</p>`+grid(pr,D.me,0,1)}
                          function openAddWidget(p,onPick){
                            const o=sheet('W6 Přidat widget');o.classList.add('aw-ov');
                            const cnt=k=>p.w.filter(x=>x.k===k).length;
                            const postType={posts:0,spost:0,lpost:0,sstat:1,astat:1,lstat:1,smus:2,amus:2,lmus:2},pickType={spost:'post',sstat:'status',smus:'music'};
                            const hasData=k=>k==='posts'?D.posts.some(x=>x.by===D.me):['spost','lpost'].includes(k)?D.posts.some(x=>x.by===D.me&&x.t==='post'):['sstat','astat','lstat'].includes(k)?D.posts.some(x=>x.by===D.me&&x.t==='status'):['smus','amus','lmus'].includes(k)?D.posts.some(x=>x.by===D.me&&x.t==='music'):true;
                            const openPickModal=(title,itemsHtml,onSelect,onNew)=>{
                              const bg=document.createElement('div');bg.className='aw-pick-bg';
                              bg.innerHTML=`<div class="aw-pick" role="dialog" aria-modal="true" aria-label="${title}"><div class="top" style="padding:8px 12px;border-bottom:1px solid var(--card2)">${X}<b style="flex:1">${title}</b><button class="chip sm on" data-picknew>Nový</button></div><div class="aw-pick-list">${itemsHtml}</div></div>`;
                              $('#ov').append(bg);
                              bg.addEventListener('click',e=>{
                                if(e.target===bg||e.target.closest('.cl')){bg.remove();return}
                                if(e.target.closest('[data-picknew]')){e.stopPropagation();bg.remove();return onNew()}
                                const it=e.target.closest('[data-pickv]');
                                if(it){e.stopPropagation();bg.remove();o.remove();onSelect(it.dataset.pickv)}
                              });
                            };
                            const openPickPost=(k)=>{
                              const t=pickType[k],list=D.posts.filter(x=>x.by===D.me&&x.t===t).sort((a,b)=>a.h-b.h);
                              openPickModal(WN[k],list.map(x=>`<div class="aw-pick-item" data-pickv="${x.id}">${card(x)}</div>`).join(''),v=>onPick(k,{pid:+v}),()=>openAdd(postType[k],()=>{draw();openPickPost(k)}));
                            };
                            const openPickStory=()=>{
                              openPickModal(WN.story,S.hl.map(x=>`<div class="row aw-pick-item" style="padding:8px" data-pickv="${esc(x)}">${hlPh(40)}<b>${esc(x)}</b></div>`).join(''),v=>onPick('story',{su:v}),()=>{const n=S.hl.length-2;S.hl.push(n>1?`Nový výběr ${n}`:'Nový výběr');draw();openPickStory();toast('Nový výběr vytvořen')});
                            };
                            const draw=()=>{
                              let idx=0;const missing=[];
                              const item=(k,isNew)=>{const c=cnt(k),i=idx++;return `<div role="button" tabindex="0" class="aw-item" ${isNew?`data-new="${postType[k]}"`:`data-aw="${k}"`}><span class="aw-cnt ${c?'on':''}">${c}</span><div class="aw-lbl">${WN[k]}</div><div class="aw-prev">${wd(k,D.me,{},i,0)}</div><span class="aw-plus" aria-hidden="true">${ic('plus')}</span></div>`};
                              const secs=WCAT.map(([sec,keys])=>{
                                const avail=keys.filter(k=>hasData(k)||(missing.push(k),false));
                                return avail.length?`<section class="aw-sec"><h3 class="aw-h">${sec}</h3><div class="aw-list">${avail.map(k=>item(k,false)).join('')}</div></section>`:'';
                              }).join('')+(missing.length?`<section class="aw-sec"><h3 class="aw-h">Nový příspěvek</h3><div class="aw-list">${missing.map(k=>item(k,true)).join('')}</div></section>`:'');
                              o.innerHTML=`<div class="top stk"><button class="cl" aria-label="Zpět">${ic('left')}</button><b style="margin-left:4px">Přidat widget</b></div>${secs}`;
                            };
                            draw();
                            o.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.aw-item')){e.preventDefault();e.target.click()}});
                            o.addEventListener('click',e=>{
                              const nb=e.target.closest('[data-new]');if(nb){e.stopPropagation();return openAdd(+nb.dataset.new,draw)}
                              const b=e.target.closest('[data-aw]');if(b){e.stopPropagation();const k=b.dataset.aw;if(k==='story')return openPickStory();if(pickType[k])return openPickPost(k);o.remove();onPick(k,{})}
                            });
                          }
                          function openEdit(){
                            const o=sheet('W6 Úprava profilu');let pi=1,prevPi=1,pop='',ren=0,isNew=0,delConfirm=0;
                            const hexBg=b=>b.match(/#[0-9a-f]{6}/i)?.[0]||'#1a1d25';
                            const draw=()=>{const p=S.pre[pi],gs=D.groups,aud=['Cizí účet','Sledující',...gs.map(g=>g.name)],gc=a=>(gs.find(g=>g.name===a)||{}).color||'var(--mu)';
                            o.innerHTML=`<div class="top stk">${isNew?`<button class="chip sm" data-cancel>Zrušit</button>`:`<button class="cl" aria-label="Zpět">${ic('left')}</button>`}<b style="flex:1">Úprava profilu</b><button data-prev aria-label="Náhled profilu">${ic('eye')}</button><button data-x="Preset je verze profilu pro vybrané skupiny." aria-label="Nápověda">?</button></div>
                            <div class="top" style="margin:8px 0">${ren?`<input id="pn" value="${esc(p.name)}" style="flex:1"><button class="chip on sm" data-ok>OK</button>`:`<button data-ren aria-label="Přejmenovat preset">${ic('pen')}</button><select id="ps" style="flex:1" aria-label="Preset">${S.pre.map((x,i)=>`<option value="${i}" ${i===pi?'selected':''}>${esc(x.name)}</option>`).join('')}</select><button data-delp aria-label="Smazat preset">${ic('trash')}</button><button data-np aria-label="Nový preset">${ic('plus')}</button>`}</div>
                            ${delConfirm?`<div class="pop row" style="padding:8px 12px;gap:8px"><span style="flex:1">Opravdu smazat preset „${esc(p.name)}“?</span><button class="chip sm" data-delno>Zrušit</button><button class="chip sm" style="background:var(--lk);color:#fff" data-delyes>Smazat</button></div>`:''}
                            <div class="top" style="flex-wrap:wrap"><span class="mu2">Kdo to uvidí:</span>${p.who.map(a=>`<span class="tg" style="--c:${gc(a)}">${esc(a)}</span>`).join('')}<button class="who-add" data-pop="who" aria-label="Vybrat skupiny">${ic(pop==='who'?'minus':'plus')}</button></div>
                            ${pop==='who'?`<div class="who-pop">${aud.map(a=>`<label class="row"><input type="checkbox" data-who="${esc(a)}" ${p.who.includes(a)?'checked':''}><span class="tg" style="--c:${gc(a)}">${esc(a)}</span></label>`).join('')}</div>`:''}
                            <div class="top"><button class="swc" data-pop="bg" style="background:${p.bg}" aria-label="Pozadí"></button><button data-cl="-1" aria-label="Méně sloupců">${ic('minus')}</button><b>${p.cols}</b><button data-cl="1" aria-label="Více sloupců">${ic('plus')}</button><span style="flex:1"></span><button type="button" class="del-w" hidden aria-label="Přetáhněte sem pro smazání">${ic('trash')}</button><button class="add-w" data-pop="add" aria-label="Přidat widget">${ic('plus')}</button></div>
                            ${pop==='bg'?`<div class="pop"><div class="hs">${BG.map(b=>`<button class="sw2 ${p.bg===b?'on':''}" style="background:${b}" data-bg="${b}" aria-label="Vybrat pozadí"></button>`).join('')}</div><label class="row" style="padding:8px 0 2px"><span class="mu2" style="flex:1">Vlastní barva</span><input type="color" data-bgc value="${hexBg(p.bg)}" style="width:44px;height:32px;padding:2px;border-radius:8px;cursor:pointer;flex:none"></label></div>`:''}
                            ${grid(p,D.me,1)}`};
                            const sync=()=>{draw();if(S.tab==='prof')renderProf()};
                            o._closeWho=()=>{pop='';draw()};
                            draw();
                            o.addEventListener('click',e=>{const q=s=>e.target.closest(s),p=S.pre[pi];let b;
                              if(q('[data-prev]'))return openPrev(p);
                              if(q('[data-cancel]')){if(isNew){S.pre.splice(pi,1);pi=Math.min(prevPi,S.pre.length-1);isNew=0;ren=0;pop='';delConfirm=0;return sync()}return}
                              if(b=q('[data-pop]')){if(b.dataset.pop==='add'){pop='';draw();return openAddWidget(p,(k,extra)=>{if(k==='css'){if(p.w.some(x=>x.k==='css'))return toast('Custom CSS už je v profilu');p.w.unshift({k,w:p.cols,h:1,c:1,r:1,ax:'left',ay:'center',...extra});resolveOverlaps(p.w,p.w[0],p.cols);return sync()}const maxR=Math.max(0,...p.w.map(x=>(x.r||1)+(x.h||1)-1));p.w.push({k,w:Math.min(2,p.cols),h:['posts','astat','amus'].includes(k)?6:2,c:1,r:maxR+1,ax:'center',ay:'center',...extra});sync();requestAnimationFrame(()=>$('.pgrid .wg:last-child',o)?.scrollIntoView({behavior:'smooth',block:'end'}))})}pop=pop===b.dataset.pop?'':b.dataset.pop}
                              else if(q('[data-ren]')){ren=1;delConfirm=0}
                              else if(q('[data-ok]')){p.name=p.name.trim()||'Preset';ren=0;isNew=0}
                              else if(q('[data-delp]')){if(S.pre.length<=1)return toast('Aspoň jeden preset musí zůstat');delConfirm=delConfirm?0:1}
                              else if(q('[data-delno]'))delConfirm=0;
                              else if(q('[data-delyes]')){S.pre.splice(pi,1);pi=Math.max(0,pi-1);delConfirm=0;pop='';toast('Preset smazán')}
                              else if(q('[data-np]')){prevPi=pi;isNew=1;delConfirm=0;S.pre.push({id:'p'+Date.now(),name:'Nový preset',who:[],cols:2,bg:BG[0],w:[{...A}]});pi=S.pre.length-1;ren=1}
                              else if(b=q('[data-cl]')){p.cols=Math.max(2,Math.min(4,p.cols+ +b.dataset.cl));resolveOverlaps(p.w,null,p.cols)}
                              else if(b=q('[data-bg]')){p.bg=b.dataset.bg;pop=''}
                              else if(b=q('[data-wed]'))return openWidgetSettings(p,+b.dataset.wed,sync);
                              else if(b=q('[data-wx]'))return confirmDeleteWidget(p,+b.dataset.wx,sync);
                              else return;
                              sync()});
                              o.addEventListener('change',e=>{const p=S.pre[pi],t=e.target;if(t.id==='ps'){pi=+t.value;pop='';delConfirm=0}else if(t.dataset.who){const a=t.dataset.who;p.who=t.checked?[...p.who,a]:p.who.filter(x=>x!==a)}else if(t.dataset.bgc){p.bg=t.value}else return;sync()});
                              o.addEventListener('input',e=>{const p=S.pre[pi],t=e.target;if(t.id==='pn')p.name=t.value;if(t.dataset.wt)p.w[+t.dataset.wt].t=t.textContent;if(t.dataset.bgc){p.bg=t.value;$('.swc',o).style.background=p.bg;$('.pgrid',o).style.background=p.bg;$$('.sw2',o).forEach(x=>x.classList.remove('on'));if(S.tab==='prof')renderProf()}});
                              // roztahování (okraje a rohy) a přesouvání (kolečko uprostřed)
                              o.addEventListener('pointerdown',e=>{if(pop==='who')return;const h=e.target.closest('[data-rz]'),m=e.target.closest('[data-mvg]');if(!h&&!m)return;
                                const p=S.pre[pi],grEl=$('.pgrid',o),gr=grEl.getBoundingClientRect(),ux=(gr.width-16+8)/p.cols,uy=56;
                                if(h){
                                  const idx=+h.dataset.i,w=p.w[idx],el=h.parentElement,x0=e.clientX,y0=e.clientY,d=h.dataset.rz;
                                  const w0=Math.min(w.w,p.cols),h0=w.h,c0=w.c||1,r0=w.r||1;
                                  h.setPointerCapture(e.pointerId);
                                  h.onpointermove=ev=>{
                                    const dx=Math.round((ev.clientX-x0)/ux),dy=Math.round((ev.clientY-y0)/uy);
                                    let nw=w0,nh=h0,nc=c0,nr=r0;
                                    if(d.includes('e'))nw=Math.max(1,Math.min(p.cols-c0+1,w0+dx));
                                    if(d.includes('w')){nw=Math.max(1,Math.min(c0+w0-1,w0-dx));nc=c0+w0-nw}
                                    if(d.includes('s'))nh=Math.max(1,Math.min(14,h0+dy));
                                    if(d.includes('n')){nh=Math.max(1,Math.min(14,h0-dy));nr=Math.max(1,r0+h0-nh);nh=r0+h0-nr}
                                    w.w=nw;w.h=nh;w.c=nc;w.r=nr;
                                    el.classList.toggle('h1',w.h===1);
                                    el.classList.toggle('w1',w.w===1);
                                    el.style.gridColumn=`${w.c}/span ${w.w}`;
                                    el.style.gridRow=`${w.r}/span ${w.h}`;
                                  };
                                  h.onpointerup=()=>{
                                    h.onpointermove=h.onpointerup=null;
                                    resolveOverlaps(p.w,w,p.cols);
                                    sync();
                                  };
                                }
                                else{
                                  const i=+m.dataset.mvg,moved=p.w[i],el=m.closest('.wg'),delBtn=$('.del-w',o);
                                  const gRect0=grEl.getBoundingClientRect(),elRect0=el.getBoundingClientRect();
                                  const otherEls=$$('.wg',grEl).filter(x=>+x.dataset.wi!==i);
                                  const otherWidgets=otherEls.map(x=>p.w[+x.dataset.wi]);
                                  const lineH=document.createElement('div');
                                  lineH.className='drop-line';
                                  const lineV=document.createElement('div');
                                  lineV.className='drop-line-v';
                                  const frame=document.createElement('div');
                                  frame.style.cssText=`position:absolute;left:${elRect0.left-gRect0.left}px;top:${elRect0.top-gRect0.top}px;width:${elRect0.width}px;height:${elRect0.height}px;border:2px solid #fff;box-sizing:border-box;pointer-events:none;z-index:11;opacity:1`;
                                  grEl.append(lineH,lineV,frame);
                                  if(delBtn)delBtn.hidden=false;
                                  let drop={mode:'v',targetR:moved.r||1},overTrash=false;
                                  const isColFreeInRow=(c,r)=>!otherWidgets.some(wx=>wx.c<=c&&c<wx.c+wx.w&&wx.r<=r&&r<wx.r+wx.h);
                                  m.setPointerCapture(e.pointerId);
                                  el.classList.add('dragging');
                                  el.style.width=elRect0.width+'px';
                                  el.style.height=elRect0.height+'px';
                                  el.style.pointerEvents='none';
                                  el.style.zIndex=4;
                                  const updateIndicator=(cx,cy)=>{
                                    const gRect=grEl.getBoundingClientRect();
                                    lineH.style.display='none';
                                    lineV.style.display='none';
                                    if(delBtn){
                                      const dr=delBtn.getBoundingClientRect();
                                      overTrash=cx>=dr.left-6&&cx<=dr.right+6&&cy>=dr.top-6&&cy<=dr.bottom+6;
                                      delBtn.classList.toggle('over',overTrash);
                                      if(overTrash)return;
                                    }
                                    if(!otherEls.length){drop={mode:'v',targetR:1};return}
                                    // Horizontální mezery (mezi řádky)
                                    const rects=otherEls.map(x=>({w:p.w[+x.dataset.wi],r:x.getBoundingClientRect()}));
                                    const minTop=Math.min(...rects.map(o=>o.r.top));
                                    let bestH={dist:Math.abs(cy-minTop),targetR:1,y:minTop-gRect.top-5};
                                    const endRows=[...new Set(rects.map(o=>o.w.r+o.w.h))];
                                    for(const er of endRows){
                                      const maxB=Math.max(...rects.filter(o=>o.w.r+o.w.h===er).map(o=>o.r.bottom));
                                      const nextTops=rects.filter(o=>o.w.r===er).map(o=>o.r.top);
                                      const lineY=nextTops.length?(maxB+Math.min(...nextTops))/2:maxB+4;
                                      const dist=Math.abs(cy-lineY);
                                      if(dist<bestH.dist)bestH={dist,targetR:er,y:lineY-gRect.top-1.5};
                                    }
                                    // Vertikální mezery (vedle widgetu ve stejném řádku)
                                    const rowItems=rects.filter(o=>cy>=o.r.top+2&&cy<=o.r.bottom-2).sort((a,b)=>a.r.left-b.r.left);
                                    let bestV={valid:false,dist:Infinity};
                                    for(const item of rowItems){
                                      const wx=item.w,xr=item.r;
                                      let freeR=0;
                                      for(let c=wx.c+wx.w;c<=p.cols;c++){if(isColFreeInRow(c,wx.r))freeR++;else break}
                                      if(freeR>0){
                                        const newW=Math.min(moved.w,freeR);
                                        const dist=cx>=xr.right-12?0:Math.abs(cx-xr.right);
                                        if(dist<bestV.dist)bestV={valid:true,dist,targetC:wx.c+wx.w,targetR:wx.r,newW,x:xr.right-gRect.left+1.5,top:xr.top-gRect.top,h:xr.height,shift:null};
                                      }
                                      let freeL=0;
                                      for(let c=wx.c-1;c>=1;c--){if(isColFreeInRow(c,wx.r))freeL++;else break}
                                      if(freeL>0){
                                        const newW=Math.min(moved.w,freeL);
                                        const dist=cx<=xr.left+12?0:Math.abs(cx-xr.left);
                                        if(dist<bestV.dist)bestV={valid:true,dist,targetC:wx.c-newW,targetR:wx.r,newW,x:xr.left-gRect.left-1.5,top:xr.top-gRect.top,h:xr.height,shift:null};
                                      }else if(freeR>0){
                                        const newW=Math.min(moved.w,freeR);
                                        const dist=Math.abs(cx-xr.left);
                                        if(dist<bestV.dist)bestV={valid:true,dist,targetC:wx.c,targetR:wx.r,newW,x:xr.left-gRect.left-1.5,top:xr.top-gRect.top,h:xr.height,shift:{w:wx,newC:wx.c+newW}};
                                      }
                                    }
                                    if(bestV.valid&&(bestV.dist===0||bestV.dist<bestH.dist)){
                                      drop={mode:'h',targetC:bestV.targetC,targetR:bestV.targetR,newW:bestV.newW,shift:bestV.shift};
                                      lineV.style.display='block';
                                      lineV.style.left=bestV.x+'px';
                                      lineV.style.top=bestV.top+'px';
                                      lineV.style.height=bestV.h+'px';
                                    }else{
                                      drop={mode:'v',targetR:bestH.targetR};
                                      lineH.style.display='block';
                                      lineH.style.top=bestH.y+'px';
                                    }
                                  };
                                  updateIndicator(e.clientX,e.clientY);
                                  m.onpointermove=ev=>{
                                    const dx=ev.clientX-e.clientX,dy=ev.clientY-e.clientY;
                                    el.style.transform=`translate(${dx}px,${dy}px)`;
                                    frame.style.transform=`translate(${dx}px,${dy}px)`;
                                    updateIndicator(ev.clientX,ev.clientY);
                                  };
                                  m.onpointerup=()=>{
                                    m.onpointermove=m.onpointerup=null;
                                    lineH.remove();lineV.remove();frame.remove();
                                    if(delBtn){delBtn.hidden=true;delBtn.classList.remove('over')}
                                    el.classList.remove('dragging');
                                    el.style.pointerEvents=el.style.zIndex=el.style.transform=el.style.width=el.style.height='';
                                    if(overTrash)return confirmDeleteWidget(p,i,sync);
                                    if(otherEls.length){
                                      if(drop.mode==='h'){
                                        moved.w=drop.newW;
                                        moved.c=drop.targetC;
                                        moved.r=drop.targetR;
                                        if(drop.shift)drop.shift.w.c=drop.shift.newC;
                                      }else{
                                        otherWidgets.forEach(w=>{if(w.r>=drop.targetR)w.r+=moved.h});
                                        moved.c=1;
                                        moved.r=drop.targetR;
                                      }
                                      resolveOverlaps(p.w,moved,p.cols);
                                    }
                                    sync();
                                  };
                                }
                              });
                          }
