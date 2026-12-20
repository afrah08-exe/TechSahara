const ICO=[
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-9 8.5 9 9 0 0 1-4-.9L3 21l1.9-4.5A8.5 8.5 0 1 1 21 11.5Z"/></svg>',
  "₹",
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></svg>',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>'
];

let step=-1,lk="";
function topicOf(i){return TOP.findIndex((s,k)=>i>=s&&i<TOP[k+1])}
function render(){
 document.documentElement.lang=lang;
 document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
 document.querySelectorAll("[data-e]").forEach(e=>e.textContent=et(e.dataset.e));
 document.querySelectorAll("[data-l]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));
 const list=t("topics").map((x,i)=>{const n=TOP[i+1]-TOP[i];let d=0;for(let k=TOP[i];k<TOP[i+1];k++)if(Progress.isDone(k))d++;
  return `<a class="trow" href="#topic-${i}"><span class="ico">${ICO[i]}</span><span><h3>${x[0]}</h3><p>${x[1]}</p><span class="count">${t("lessons").replace("{n}",n)} • ${d}/${n} ${et("done")}</span></span><span class="arr" aria-hidden="true">›</span></a>`}).join("");
 $("#topics").innerHTML=list;$("#topics2").innerHTML=list;
 $("#ptxt").textContent=xt("prog",{n:Progress.count(),m:TUT.length});$("#pbar").value=Progress.count();$("#pbar").max=TUT.length;
 view();
}
function view(){
  const h=location.hash,
        m=h.match(/^#(topic|lesson)-(\d+)$/),
        v=m?m[1]:h==="#explore"?"explore":h==="#practice"?"practice":"home";

  document.querySelectorAll(".view").forEach(e=>
    e.classList.toggle("on",e.id===v)
  );

  ["home","explore","practice"].forEach(n=>{
    const a=$("#n-"+n);
    v===n?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current");
  });

  if(lk!==h){
  lk=h;
  step=-1;

  requestAnimationFrame(()=>{
    window.scrollTo({
      top:0,
      left:0,
      behavior:"instant"
    });
  });
}

  if(v==="practice"&&!$("#practice").innerHTML)drawPractice();

  if(!m)return;

  const i=+m[2];

  if(v==="topic"){
    const tp=t("topics")[i];
    if(!tp)return;

    $("#topic").innerHTML=
      `<a class="btn ghost" href="#home">${t("back")}</a>
      <div class="thead">
        <span class="ico">${ICO[i]}</span>
        <div>
          <h2>${tp[0]}</h2>
          <p>${tp[1]}</p>
        </div>
      </div>`+
      Array.from({length:TOP[i+1]-TOP[i]},(_,k)=>{
        const id=TOP[i]+k;
        const x=getTutorial(id);

        return `<div class="lrow">
          <div>
            <span class="meta">
              ${xt("lno",{n:k+1})}
              ${Progress.isDone(id)?'<span class="tick">✓ '+et("done")+'</span>':""}
            </span>
            <h3>${x[0]}</h3>
            <p>${x[1]}</p>
          </div>
          <a class="btn" href="#lesson-${id}">${xt("startL")} ›</a>
        </div>`;
      }).join("");

  }else{
    lesson(i);
  }
}

function lesson(i){
const L=getTutorial(i);
 if(!L)return;

 const S=L[2],n=S.length;
 const intro=step<0,rec=step>=n;
 const s=S[Math.min(Math.max(step,0),n-1)];
 const tp=topicOf(i);

 const txt=intro?L[1]:rec?L[3]:s[0];
 const head=intro?et("intro"):rec?et("recap"):xt("stepN",{n:step+1,m:n});

 const scr=intro||rec?"H":s[1];
 const tgt=intro||rec?-1:s[2];

 const phone=SCR[scr]
  ? SCR[scr]((index,extraClass="")=>
      `data-i="${index}" class="${extraClass}"`
    )
  : `<div class="pscr">Screen unavailable: ${scr}</div>`;

 $("#lesson").innerHTML=`
 <a class="btn ghost" href="#topic-${tp}">‹ ${xt("backT")}</a>

 <h2 style="margin:1.2rem 0 .3rem">${L[0]}</h2>

 <progress value="${step+2}" max="${n+2}" aria-label="Progress"></progress>

 <div class="stage">
   <div>
     ${intro||rec?"":`<span class="num">${step+1}</span> `}
     <span class="meta">${head}</span>

     <p class="big" id="ltxt">${txt}</p>

     <div class="row">
       <button class="btn" id="ls-l">${t("listen")}</button>
       <button class="btn ghost" id="ls-r">↻ ${xt("rep")}</button>
     </div>

     <div class="msg" id="lmsg" role="status" aria-live="polite"></div>

     <div class="row" style="justify-content:space-between">
       <button class="btn ghost" id="ls-p" ${step<0?"disabled":""}>‹ ${xt("prev")}</button>
       <button class="btn coral" id="ls-n">${intro?et("begin"):rec?xt("fin"):xt("next")} ›</button>
     </div>
   </div>

   <div class="phone">
     ${phone}
   </div>
 </div>`;
}

$("#lesson").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const i=+location.hash.split("-")[1],L=getTutorial(i),n=L[2].length;
if(b.dataset.i!==undefined){
  const s=L[2][step];
  if(!s)return;

  if(+b.dataset.i===s[2]){
    $("#lmsg").textContent=xt("ok");
  }else{
    $("#lmsg").textContent=lang==="hi"
  ?"कोई बात नहीं! फिर से कोशिश करें! शायद नारंगी रंग से घिरे बटन पर टैप करना है?"
  :lang==="kn"
  ?"ಪರವಾಗಿಲ್ಲ! ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ! ಕಿತ್ತಳೆ ಬಣ್ಣದ ಗೆರೆ ಇರುವ ಬಟನ್ ಅನ್ನು ಒತ್ತಬೇಕೇ?"
  :"That was close! Try again! Maybe the one in the orange outline?";

    document.querySelectorAll(".phone [data-i]").forEach(el=>{
      el.classList.remove("target");
    });

    const correct=document.querySelector(
      `.phone [data-i="${s[2]}"]`
    );

    if(correct){
      correct.classList.add("target");
    }
  }
  return;
}
 if(b.id==="ls-l"||b.id==="ls-r"){if(b.id==="ls-r")$("#lmsg").textContent="";say($("#ltxt").textContent);return}
 if(b.id==="ls-p"&&step>=0){step--;lesson(i)}
 if(b.id==="ls-n"){if(step>=n){Progress.markDone(i);location.hash="#topic-"+topicOf(i);render()}else{step++;lesson(i)}}});
document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{lang=b.dataset.l;localStorage.setItem("ts_lang",lang);$("#practice").innerHTML="";render()});
document.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{document.documentElement.dataset.scale=b.dataset.s;document.querySelectorAll("[data-s]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
$("#listen2").onclick=()=>say(t("helpP"));
addEventListener("hashchange",view);render();
