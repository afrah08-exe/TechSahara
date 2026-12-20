const QUESTIONS=[
 {id:1,question:"A caller says they are from your bank and asks for your OTP. What should you do?",options:["Tell them the OTP","Hang up and never share it","Ask them to send an SMS"],answer:1,explanation:"Banks never ask for your OTP or PIN."},
 {id:2,question:"What colour is the WhatsApp icon?",options:["Red","Blue","Green"],answer:2,explanation:"WhatsApp is green with a white phone inside."},
 {id:3,question:"Before sending money with UPI, what should you check?",options:["The name of the person","The weather","Your battery"],answer:0,explanation:"Always confirm the name shown before you pay."},
 {id:4,question:"What does Wi-Fi let you do?",options:["Charge the phone","Use the internet without mobile data","Make the screen brighter"],answer:1,explanation:"Wi-Fi gives internet without using your mobile data plan."},
 {id:5,question:"What is the emergency number in India?",options:["112","999","000"],answer:0,explanation:"Dial 112 for police, fire or ambulance."}];
const ICONS=[["W","#25D366","WhatsApp"],["M","#4C8DF0","Maps"],["C","#5F6B73","Camera"],["Y","#E53935","YouTube"]];
const NEXT=[
 ["You want to send a voice note on WhatsApp. What do you tap first?",["The WhatsApp icon","The Camera icon","Settings"],0],
 ["You are in a chat. How do you start a video call?",["Tap the video camera button","Tap Send","Tap Delete"],0],
 ["A caller asks for your OTP. What next?",["Tell them the OTP","Cut the call and tell your family","Call them back"],1]];
function drawPractice(){
 const el=$("#practice");
 el.innerHTML=`<h2>${et("pTitle2")}</h2><p class="sub">${et("safe")}</p>
 <div class="pbox"><h3>${et("q1")}</h3><div id="mcq"></div></div>
 <div class="pbox"><h3>${et("q2")}</h3><div id="match"></div></div>
 <div class="pbox"><h3>${et("q3")}</h3><div id="next"></div></div>`;
 drawMatch();drawNext();
 $("#mcq").innerHTML=QUESTIONS.map(q=>`<div data-q="${q.id}"><p class="big">${q.question}</p>${q.options.map((o,i)=>`<button class="opt" data-a="${i}">${o}</button>`).join("")}<div class="msg"></div></div>`).join("");
}
function drawMatch(){
 $("#match").innerHTML=ICONS.map((ic,r)=>`<div class="row" data-r="${r}" style="align-items:center"><span class="ic" style="background:${ic[1]}">${ico(({W:"chat",M:"pin",C:"cam",Y:"play"})[ic[0]],"#fff",26)}</span>${ICONS.map(x=>x[2]).map(n=>`<button class="opt" style="width:auto;margin:0" data-n="${n}">${n}</button>`).join("")}<span class="tick"></span></div>`).join("");
}
function drawNext(){
 $("#next").innerHTML=NEXT.map((q,i)=>`<div data-n="${i}"><p class="big">${q[0]}</p>${q[1].map((o,k)=>`<button class="opt" data-k="${k}">${o}</button>`).join("")}<div class="msg"></div></div>`).join("");
}
$("#practice").addEventListener("click",e=>{
 const b=e.target.closest("button.opt");if(!b)return;
 const mq=b.closest("[data-q]"),mr=b.closest("[data-r]"),nx=b.closest("[data-n]");
 if(mq){
  const q=QUESTIONS.find(x=>x.id===+mq.dataset.q),r={correct:q.answer===+b.dataset.a,explanation:q.explanation};
  b.classList.add(r.correct?"ok":"bad");mq.querySelector(".msg").textContent=(r.correct?et("good"):et("nope"))+" "+r.explanation;
  if(r.correct){Progress.setPractice("mcq_"+mq.dataset.q,true)}
 }else if(mr){
  const ok=b.dataset.n===ICONS[+mr.dataset.r][2];b.classList.add(ok?"ok":"bad");
  if(ok){mr.querySelector(".tick").textContent="✓ "+et("good");if(document.querySelectorAll("#match .tick:not(:empty)").length===ICONS.length)Progress.setPractice("match",true)}
 }else if(nx){
  const ok=+b.dataset.k===NEXT[+nx.dataset.n][2];b.classList.add(ok?"ok":"bad");
  nx.querySelector(".msg").textContent=ok?et("good"):et("nope");if(ok)Progress.setPractice("next_"+nx.dataset.n,true);
 }
});
