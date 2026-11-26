/* =========================================================
   SECTION B — Ivory Atelier · site logic
   ========================================================= */
(function(){
"use strict";
document.documentElement.classList.add("js");

const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const WA="8801723328481";
const wa=t=>"https://wa.me/"+WA+"?text="+encodeURIComponent(t);

/* ---------------- small ui bits ---------------- */
const toastEl=$("#toast");
let toastT;
function toast(msg){ if(!toastEl) return; toastEl.textContent=msg; toastEl.classList.add("on"); clearTimeout(toastT); toastT=setTimeout(()=>toastEl.classList.remove("on"),2200); }

/* burger */
const burger=$("#burger"), sheet=$("#sheet");
if(burger&&sheet){
  burger.addEventListener("click",()=>{
    const open=burger.getAttribute("aria-expanded")==="true";
    burger.setAttribute("aria-expanded",String(!open));
    sheet.classList.toggle("open",!open);
  });
  $$("a",sheet).forEach(a=>a.addEventListener("click",()=>{
    burger.setAttribute("aria-expanded","false"); sheet.classList.remove("open");
  }));
}

/* reveal on scroll */
if(!reduce && "IntersectionObserver" in window){
  const io=new IntersectionObserver((es)=>{
    es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
  },{rootMargin:"0px 0px -8% 0px",threshold:.08});
  $$(".reveal").forEach(el=>io.observe(el));
}else{ $$(".reveal").forEach(el=>el.classList.add("in")); }

/* rotating role */
const ROLES=["digital marketer","SEO specialist","web developer","graphic designer","virtual assistant","YouTube creator","teacher"];
const roled=$("#roled");
if(roled&&!reduce){
  let i=0;
  setInterval(()=>{
    roled.style.opacity="0"; roled.style.transform="translateY(-6px)";
    setTimeout(()=>{
      i=(i+1)%ROLES.length; roled.textContent=ROLES[i];
      roled.style.opacity="1"; roled.style.transform="none";
    },280);
  },2600);
  roled.style.transition="opacity .28s ease, transform .28s ease";
  roled.style.display="inline-block";
}

/* clocks: strip + hero card */
const dhaka=()=>new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dhaka",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date());
const dhakaHM=()=>new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dhaka",hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date());
function tickHero(){
  const s=$("#stripClock"), h=$("#heroClock");
  if(s) s.textContent=dhaka();
  if(h) h.textContent="Dhaka "+dhakaHM()+" BST";
}
tickHero(); setInterval(tickHero,1000);

/* counters */
const counters=$$("[data-count]");
if(counters.length){
  const run=(el)=>{
    const to=+el.dataset.count, suf=el.dataset.suffix||"";
    if(reduce){ el.textContent=to+suf; return; }
    const t0=performance.now(), dur=1500;
    const step=(t)=>{
      const p=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-p,3);
      el.textContent=Math.round(to*e)+suf;
      if(p<1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if("IntersectionObserver" in window){
    const io2=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ run(e.target); io2.unobserve(e.target); } }),{threshold:.5});
    counters.forEach(c=>io2.observe(c));
  }else counters.forEach(run);
}

/* ---------------- data ---------------- */
const SERVICES=window.B_SERVICES||[];
const PLATFORMS=window.B_PLATFORMS||[];
const PLANS=window.B_PLANS||[];
const STEPS=window.B_STEPS||[];
const CASES=window.B_CASES||[];
const REVIEWS=window.B_REVIEWS||[];
const CHANNELS=window.B_CHANNELS||[];
const CITIES=window.B_CITIES||[];
const SOCIALS=window.B_SOCIALS||[];
const GROUPS=window.GROUPS||[];
const TOTAL=GROUPS.reduce((a,g)=>a+g.tools.length,0);

/* ---------------- ticker ---------------- */
const tickerRow=$("#tickerRow");
if(tickerRow){
  const words=["Digital marketing","SEO","Web development","Social media","Virtual assistance","Graphic design","574 AI tools","13 YouTube channels","Dhaka → worldwide"];
  const html=words.map(w=>`<span>${esc(w)}</span>`).join("");
  tickerRow.innerHTML=html+html;
}

/* ---------------- services accordion ---------------- */
const acc=$("#svcAcc");
if(acc){
  acc.innerHTML=SERVICES.map((s,i)=>`
    <div class="acc__row${i===0?" open":""}">
      <button class="acc__btn" type="button" aria-expanded="${i===0}" aria-controls="svcP${i}">
        <span class="acc__no">0${i+1}</span>
        <span class="acc__title">${esc(s.en)}<span class="acc__bn">${esc(s.bn)}</span></span>
        <span class="acc__tag">${esc(s.tags[0])}</span>
        <span class="acc__plus" aria-hidden="true"></span>
      </button>
      <div class="acc__panel" id="svcP${i}"><div class="acc__inner"><div class="acc__body">
        <div><p>${esc(s.d)}</p><p style="margin-top:10px;color:var(--muted);font-size:14.5px">${esc(s.db)}</p>
          <a class="ulink" href="#contact">Start this service →</a></div>
        <div class="acc__tags">${s.tags.map(t=>`<span>${esc(t)}</span>`).join("")}</div>
      </div></div></div>
    </div>`).join("");

  acc.addEventListener("click",e=>{
    const btn=e.target.closest(".acc__btn"); if(!btn) return;
    const row=btn.parentElement, open=row.classList.contains("open");
    $$(".acc__row",acc).forEach(r=>{ r.classList.remove("open"); $(".acc__btn",r).setAttribute("aria-expanded","false"); });
    if(!open){ row.classList.add("open"); btn.setAttribute("aria-expanded","true"); }
  });
}

/* ---------------- platforms ---------------- */
const platGrid=$("#platGrid");
if(platGrid){
  platGrid.innerHTML=PLATFORMS.map(p=>`
    <a class="plat" href="${esc(p.u)}" ${p.direct?"":'target="_blank" rel="noopener"'}>
      <span class="plat__top">
        <span class="plat__logo" style="background:${esc(p.c)}">${esc(p.l)}</span>
        <span class="plat__out"><svg viewBox="0 0 24 24"><use href="#i-ext"/></svg></span>
      </span>
      <b>${esc(p.n)}</b>
      <small>${esc(p.s)}</small>
      <span class="plat__note">${p.direct?"No platform fee":"Verified profile"}</span>
    </a>`).join("");
}

/* ---------------- pricing ---------------- */
const planGrid=$("#planGrid");
if(planGrid){
  planGrid.innerHTML=PLANS.map(p=>`
    <div class="plan${p.hot?" plan--hot":""}">
      ${p.hot?'<span class="plan__flag">Most chosen</span>':''}
      <h3>${esc(p.en)}</h3>
      <div class="plan__price"><b>$${esc(p.p)}</b><span>${esc(p.per||"starting")}</span></div>
      <p>${esc(p.d)}</p>
      <ul>${p.f.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>
      <a class="btn ${p.hot?"btn--line":"btn--jade"}" href="#contact"><span>Enquire</span><svg viewBox="0 0 24 24"><use href="#i-arrow"/></svg></a>
    </div>`).join("");
}

/* ---------------- process ---------------- */
const stepsEl=$("#steps");
if(stepsEl){
  stepsEl.innerHTML=STEPS.map((s,i)=>`
    <li><b>Step 0${i+1}</b><h3>${esc(s.en)}</h3><p>${esc(s.d)}</p></li>`).join("");
}

/* ---------------- case studies ---------------- */
const caseList=$("#caseList");
if(caseList){
  caseList.innerHTML=CASES.map(c=>`
    <article class="case">
      <div class="case__top">
        <div>
          <span class="case__tag">${esc(c.tag)}</span>
          <h3>${esc(c.title)}</h3>
          <p class="case__client">Client: ${esc(c.client)}</p>
        </div>
      </div>
      <div class="case__metrics">${c.metrics.map(m=>`<div><b>${esc(m[0])}</b><span>${esc(m[1])}</span></div>`).join("")}</div>
      <div class="case__grid">
        <div><h4>The brief</h4><p>${esc(c.problem)}</p></div>
        <div><h4>What I did</h4><ol>${c.did.map(d=>`<li>${esc(d)}</li>`).join("")}</ol></div>
      </div>
      <div class="case__got"><b>What was handed over</b>${esc(c.got)}</div>
    </article>`).join("");
}

/* ---------------- reviews ---------------- */
const revGrid=$("#revGrid");
if(revGrid){
  revGrid.innerHTML=REVIEWS.map(r=>`
    <figure class="quote">
      <blockquote class="quote__q">${esc(r.q)}</blockquote>
      <figcaption class="quote__by"><b>${esc(r.n)}</b><small>${esc(r.m)} · ${esc(r.p)}</small></figcaption>
      <span class="quote__src">${esc(r.src)}</span>
    </figure>`).join("");
}

/* ---------------- channels ---------------- */
const chanGrid=$("#chanGrid");
if(chanGrid){
  chanGrid.innerHTML=CHANNELS.map(c=>`
    <a class="hub${c[5]?" hub--last":""}" href="https://www.youtube.com/@MysticGlobeDocs-1/shorts" target="_blank" rel="noopener">
      <span class="hub__cc">${esc(c[0])}</span>
      <span><b>${esc(c[1])}</b><small>${esc(c[2])}</small></span>
    </a>`).join("");
}

/* ---------------- clocks ---------------- */
const clockGrid=$("#clockGrid");
const WEEK=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
if(clockGrid){
  clockGrid.innerHTML=CITIES.map(c=>`
    <div class="clock${c.home?" clock--home":""}" data-tz="${esc(c.tz)}">
      <div class="clock__top"><b>${esc(c.en)}</b><span class="clock__flag" data-off="${esc(c.tz)}">UTC</span></div>
      <time>--:--</time>
      <small class="ck-day">—</small>
      <div class="clock__state"><i></i><span>—</span></div>
    </div>`).join("");

  const cells=$$(".clock",clockGrid);
  function tickClocks(){
    const now=new Date();
    const homeHour=+new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dhaka",hour:"2-digit",hour12:false}).format(now);
    cells.forEach(cell=>{
      const tz=cell.dataset.tz, city=CITIES.find(c=>c.tz===tz);
      const time=new Intl.DateTimeFormat("en-GB",{timeZone:tz,hour:"2-digit",minute:"2-digit",hour12:false}).format(now);
      const parts=new Intl.DateTimeFormat("en-GB",{timeZone:tz,weekday:"short",hour:"2-digit",hour12:false,day:"2-digit",month:"short"}).formatToParts(now);
      const wd=parts.find(p=>p.type==="weekday").value;
      const day=parts.find(p=>p.type==="day").value, mon=parts.find(p=>p.type==="month").value;
      const hour=+new Intl.DateTimeFormat("en-GB",{timeZone:tz,hour:"2-digit",hour12:false}).format(now);
      const weIdx=WEEK.indexOf(wd);
      const weekend=city&&city.we&&city.we.includes(weIdx);
      const officeHour=hour>=9&&hour<18&&!weekend;
      const diff=hour-homeHour;
      const overlap=Math.abs(((diff+12)%24)-12)<=4;
      $("time",cell).textContent=time;
      const flag=$(".clock__flag",cell);
      if(flag&&flag.dataset.off){
        const o=-new Date(now.toLocaleString("en-US",{timeZone:tz})).getTimezoneOffset()/60;
        flag.textContent="UTC"+(o>=0?"+":"")+o;
      }
      $(".ck-day",cell).textContent=`${wd} ${day} ${mon}`;
      const st=$(".clock__state",cell);
      st.classList.toggle("off",!overlap);
      $("span",st).textContent = weekend ? "Weekend there" : (officeHour ? (overlap?"Office hours · good overlap":"Office hours") : "Outside office hours");
    });
  }
  tickClocks(); setInterval(tickClocks,20000);
}

/* ---------------- socials ---------------- */
const socials=$("#socials");
if(socials){
  socials.innerHTML=SOCIALS.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join("");
}

/* ---------------- toolkit ---------------- */
const tkSearch=$("#tkSearch"), tkCats=$("#tkCats"), tkBadges=$("#tkBadges"),
      toolList=$("#toolList"), tkCount=$("#tkCount"), tkMore=$("#tkMore");
let tkCat="", tkBadge="", tkQ="", tkShown=60;

if(tkCats){
  tkCats.innerHTML=[{id:"",en:"All"},{id:"__launch",en:"Launchpad"}].concat(GROUPS.map(g=>({id:g.id,en:g.en})))
    .map((c,i)=>`<button type="button" data-c="${esc(c.id)}" class="${i===0?"on":""}">${esc(c.en)}</button>`).join("");
}
const LAUNCH=["ChatGPT o3","Claude 3.7 Sonnet","Gemini 2.5 Pro","Canva","CapCut","Semrush","Notion","ElevenLabs","Midjourney","Suno"];
function allTools(){
  const out=[];
  GROUPS.forEach(g=>g.tools.forEach(t=>out.push({...t,group:g.en,gid:g.id})));
  return out;
}
const ALL=allTools();

function tkRender(){
  if(!toolList) return;
  let list=ALL;
  if(tkCat==="__launch") list=ALL.filter(t=>LAUNCH.includes(t.n));
  else if(tkCat) list=ALL.filter(t=>t.gid===tkCat);
  if(tkBadge) list=list.filter(t=> (tkBadge==="PAID" ? !t.g : t.g===tkBadge));
  if(tkQ){
    const q=tkQ.toLowerCase();
    list=list.filter(t=>(t.n+" "+t.e+" "+t.b+" "+t.group+" "+(t.s||"")).toLowerCase().includes(q));
  }
  const slice=list.slice(0,tkShown);
  toolList.innerHTML=slice.map(t=>`
    <a class="trow" href="${esc(t.u)}" target="_blank" rel="noopener">
      <span class="trow__n">${esc(t.n)}<svg viewBox="0 0 24 24"><use href="#i-ext"/></svg></span>
      <span class="trow__e">${esc(t.e)}<span class="trow__b">${esc(t.b)}</span></span>
      <span class="trow__tag ${esc((t.g||"").toLowerCase())}">${esc(t.g||"Paid")}</span>
    </a>`).join("") || `<p style="padding:24px;color:rgba(243,227,195,.6)">No tools match that. Try another word.</p>`;
  tkCount.textContent=`${list.length} tool${list.length===1?"":"s"} shown${tkCat||tkBadge||tkQ?" · filtered":""}`;
  tkMore.hidden=list.length<=tkShown;
}
if(toolList && TOTAL){
  tkRender();
  tkCats.addEventListener("click",e=>{
    const b=e.target.closest("button"); if(!b) return;
    $$("button",tkCats).forEach(x=>x.classList.remove("on"));
    b.classList.add("on"); tkCat=b.dataset.c; tkShown=60; tkRender();
  });
  tkBadges.addEventListener("click",e=>{
    const b=e.target.closest("button"); if(!b) return;
    $$("button",tkBadges).forEach(x=>x.classList.remove("on"));
    b.classList.add("on"); tkBadge=b.dataset.b; tkShown=60; tkRender();
  });
  let sT;
  tkSearch.addEventListener("input",()=>{
    clearTimeout(sT); sT=setTimeout(()=>{ tkQ=tkSearch.value.trim(); tkShown=60; tkRender(); },160);
  });
  tkMore.addEventListener("click",()=>{ tkShown+=90; tkRender(); });
}

/* ---------------- copy + form ---------------- */
document.addEventListener("click",e=>{
  const c=e.target.closest("[data-copy]"); if(!c) return;
  const v=c.dataset.copy;
  (navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject())
    .then(()=>toast("Copied: "+v))
    .catch(()=>toast(v));
});

const form=$("#waForm");
if(form){
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const fd=new FormData(form);
    const name=(fd.get("name")||"").toString().trim();
    if(!name){ form.querySelector("[name=name]").focus(); toast("Please add your name first"); return; }
    const txt=`Hello Polash,\n\nName: ${name}\nService: ${fd.get("need")||"—"}\nBudget: ${fd.get("budget")||"—"}\n\n${(fd.get("msg")||"").toString().trim()||"(no message)"}\n\n— sent from the Section B site`;
    window.open(wa(txt),"_blank","noopener");
    toast("Opening WhatsApp…");
  });
}

/* ---------------- misc ---------------- */
const yr=$("#yr"); if(yr) yr.textContent=new Date().getFullYear();
const cvBtn2=$("#cvBtn2"); if(cvBtn2) cvBtn2.addEventListener("click",()=>window.print());

/* smooth active nav highlight */
const navLinks=$$(".mast__nav a");
if(navLinks.length && "IntersectionObserver" in window){
  const map=new Map();
  navLinks.forEach(a=>{ const el=$(a.getAttribute("href")); if(el) map.set(el,a); });
  const io3=new IntersectionObserver(es=>{
    es.forEach(e=>{
      const a=map.get(e.target); if(!a) return;
      if(e.isIntersecting){ navLinks.forEach(x=>x.style.color=""); a.style.color="var(--jade)"; }
    });
  },{rootMargin:"-45% 0px -50% 0px"});
  map.forEach((a,el)=>io3.observe(el));
}
})();
