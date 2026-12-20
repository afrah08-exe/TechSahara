const ICO=["C","₹","N","S","!"];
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
 const h=location.hash,m=h.match(/^#(topic|lesson)-(\d+)$/),v=m?m[1]:h==="#explore"?"explore":h==="#practice"?"practice":"home";
 document.querySelectorAll(".view").forEach(e=>e.classList.toggle("on",e.id===v));
 ["home","explore","practice"].forEach(n=>{const a=$("#n-"+n);v===n?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});
 if(lk!==h){lk=h;step=-1;window.scrollTo(0,0)}
 if(v==="practice"&&!$("#practice").innerHTML)drawPractice();
 if(!m)return;const i=+m[2];
 if(v==="topic"){const tp=t("topics")[i];if(!tp)return;
  $("#topic").innerHTML=`<a class="btn ghost" href="#home">${t("back")}</a><div class="thead"><span class="ico">${ICO[i]}</span><div><h2>${tp[0]}</h2><p>${tp[1]}</p></div></div>`+
  TUT.slice(TOP[i],TOP[i+1]).map((x,k)=>{const id=TOP[i]+k;return `<div class="lrow"><div><span class="meta">${xt("lno",{n:k+1})} ${Progress.isDone(id)?'<span class="tick">✓ '+et("done")+'</span>':""}</span><h3>${x[0]}</h3><p>${x[1]}</p></div><a class="btn" href="#lesson-${id}">${xt("startL")} ›</a></div>`}).join("");
 }else lesson(i);
}
function lesson(i){const L=TUT[i];if(!L)return;const S=L[2],n=S.length,intro=step<0,rec=step>=n,s=S[Math.min(Math.max(step,0),n-1)],tp=topicOf(i);
 const txt=intro?L[1]:rec?L[3]:s[0],head=intro?et("intro"):rec?et("recap"):xt("stepN",{n:step+1,m:n});
 const scr=intro||rec?"H":s[1],tgt=intro||rec?-1:s[2];
 const h=(i,c="")=>`class="app ${c}${i===tgt?" target":""}" data-i="${i}" aria-label="${SC[scr][i].replace(/"/g,"")}"`;
 $("#lesson").innerHTML=`<a class="btn ghost" href="#topic-${tp}">‹ ${xt("backT")}</a><h2 style="margin:1.2rem 0 .3rem">${L[0]}</h2><progress value="${step+2}" max="${n+2}" aria-label="Progress"></progress>
 <div class="stage"><div>${intro||rec?"":`<span class="num">${step+1}</span> `}<span class="meta">${head}</span><p class="big" id="ltxt">${txt}</p>
 <div class="row"><button class="btn" id="ls-l">${t("listen")}</button><button class="btn ghost" id="ls-r">↻ ${xt("rep")}</button></div><div class="msg" id="lmsg" role="status" aria-live="polite"></div>
 <div class="row" style="justify-content:space-between"><button class="btn ghost" id="ls-p" ${step<0?"disabled":""}>‹ ${xt("prev")}</button><button class="btn coral" id="ls-n">${intro?et("begin"):rec?xt("fin"):xt("next")} ›</button></div></div>
 <div class="phone">${SCR[scr](h)}</div></div>`;
}
$("#lesson").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const i=+location.hash.split("-")[1],L=TUT[i],n=L[2].length;
 if(b.dataset.i!==undefined){const s=L[2][step];if(s)$("#lmsg").textContent=+b.dataset.i===s[2]?xt("ok"):t("wrong");return}
 if(b.id==="ls-l"||b.id==="ls-r"){if(b.id==="ls-r")$("#lmsg").textContent="";say($("#ltxt").textContent);return}
 if(b.id==="ls-p"&&step>=0){step--;lesson(i)}
 if(b.id==="ls-n"){if(step>=n){Progress.markDone(i);location.hash="#topic-"+topicOf(i);render()}else{step++;lesson(i)}}});
document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{lang=b.dataset.l;localStorage.setItem("ts_lang",lang);$("#practice").innerHTML="";render()});
document.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{document.documentElement.dataset.scale=b.dataset.s;document.querySelectorAll("[data-s]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
$("#listen2").onclick=()=>say(t("helpP"));
addEventListener("hashchange",view);render();
