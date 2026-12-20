
const QUESTIONS={
en:[
 {id:1,question:"A caller says they are from your bank and asks for your OTP. What should you do?",options:["Tell them the OTP","Hang up and never share it","Ask them to send an SMS"],answer:1,explanation:"Banks never ask for your OTP or PIN."},
 {id:2,question:"What colour is the WhatsApp icon?",options:["Red","Blue","Green"],answer:2,explanation:"WhatsApp is green with a white phone inside."},
 {id:3,question:"Before sending money with UPI, what should you check?",options:["The name of the person","The weather","Your battery"],answer:0,explanation:"Always confirm the name shown before you pay."},
 {id:4,question:"What does Wi-Fi let you do?",options:["Charge the phone","Use the internet without mobile data","Make the screen brighter"],answer:1,explanation:"Wi-Fi gives internet without using your mobile data plan."},
 {id:5,question:"What is the emergency number in India?",options:["112","999","000"],answer:0,explanation:"Dial 112 for police, fire or ambulance."}
],
hi:[
 {id:1,question:"कोई व्यक्ति बैंक से होने का दावा करके आपका OTP माँगता है। आपको क्या करना चाहिए?",options:["उसे OTP बता दें","कॉल काट दें और OTP कभी साझा न करें","उसे SMS भेजने के लिए कहें"],answer:1,explanation:"बैंक कभी भी आपका OTP या PIN नहीं माँगते।"},
 {id:2,question:"WhatsApp के आइकन का रंग क्या है?",options:["लाल","नीला","हरा"],answer:2,explanation:"WhatsApp का आइकन हरे रंग का होता है, जिसमें सफ़ेद फ़ोन बना होता है।"},
 {id:3,question:"UPI से पैसे भेजने से पहले आपको क्या जाँचना चाहिए?",options:["पाने वाले व्यक्ति का नाम","मौसम","फ़ोन की बैटरी"],answer:0,explanation:"पैसे भेजने से पहले स्क्रीन पर दिख रहा नाम ज़रूर जाँचें।"},
 {id:4,question:"Wi-Fi से आप क्या कर सकते हैं?",options:["फ़ोन चार्ज कर सकते हैं","मोबाइल डेटा के बिना इंटरनेट चला सकते हैं","स्क्रीन की रोशनी बढ़ा सकते हैं"],answer:1,explanation:"Wi-Fi आपके मोबाइल डेटा प्लान का उपयोग किए बिना इंटरनेट देता है।"},
 {id:5,question:"भारत में आपातकालीन नंबर क्या है?",options:["112","999","000"],answer:0,explanation:"पुलिस, अग्निशमन या एम्बुलेंस सहायता के लिए 112 डायल करें।"}
],
kn:[
 {id:1,question:"ಒಬ್ಬರು ಬ್ಯಾಂಕ್‌ನಿಂದ ಕರೆ ಮಾಡುತ್ತಿದ್ದೇವೆ ಎಂದು ಹೇಳಿ ನಿಮ್ಮ OTP ಕೇಳುತ್ತಾರೆ. ನೀವು ಏನು ಮಾಡಬೇಕು?",options:["OTP ಹೇಳಬೇಕು","ಕರೆ ಕಡಿತಗೊಳಿಸಿ, OTP ಹಂಚಿಕೊಳ್ಳಬಾರದು","SMS ಕಳುಹಿಸಲು ಹೇಳಬೇಕು"],answer:1,explanation:"ಬ್ಯಾಂಕ್ ಎಂದಿಗೂ ನಿಮ್ಮ OTP ಅಥವಾ PIN ಕೇಳುವುದಿಲ್ಲ."},
 {id:2,question:"WhatsApp ಐಕಾನ್ ಯಾವ ಬಣ್ಣದಲ್ಲಿದೆ?",options:["ಕೆಂಪು","ನೀಲಿ","ಹಸಿರು"],answer:2,explanation:"WhatsApp ಐಕಾನ್ ಹಸಿರು ಬಣ್ಣದಲ್ಲಿದ್ದು, ಅದರೊಳಗೆ ಬಿಳಿ ಫೋನ್ ಗುರುತು ಇರುತ್ತದೆ."},
 {id:3,question:"UPI ಮೂಲಕ ಹಣ ಕಳುಹಿಸುವ ಮೊದಲು ಏನನ್ನು ಪರಿಶೀಲಿಸಬೇಕು?",options:["ಹಣ ಪಡೆಯುವ ವ್ಯಕ್ತಿಯ ಹೆಸರು","ಹವಾಮಾನ","ನಿಮ್ಮ ಫೋನ್ ಬ್ಯಾಟರಿ"],answer:0,explanation:"ಹಣ ಪಾವತಿಸುವ ಮೊದಲು ಪರದೆಯ ಮೇಲೆ ಕಾಣುವ ಹೆಸರನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."},
 {id:4,question:"Wi-Fi ನಿಮಗೆ ಏನು ಮಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ?",options:["ಫೋನ್ ಚಾರ್ಜ್ ಮಾಡಲು","ಮೊಬೈಲ್ ಡೇಟಾ ಬಳಸದೆ ಇಂಟರ್ನೆಟ್ ಬಳಸಲು","ಪರದೆಯ ಬೆಳಕು ಹೆಚ್ಚಿಸಲು"],answer:1,explanation:"Wi-Fi ನಿಮ್ಮ ಮೊಬೈಲ್ ಡೇಟಾ ಬಳಸದೆ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಒದಗಿಸುತ್ತದೆ."},
 {id:5,question:"ಭಾರತದ ತುರ್ತು ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆ ಯಾವುದು?",options:["112","999","000"],answer:0,explanation:"ಪೊಲೀಸ್, ಅಗ್ನಿಶಾಮಕ ಅಥವಾ ಆಂಬುಲೆನ್ಸ್ ಸಹಾಯಕ್ಕಾಗಿ 112ಕ್ಕೆ ಕರೆ ಮಾಡಿ."}
]
};

const ICONS=[
 ["W","#25D366","WhatsApp"],
 ["M","#4C8DF0","Maps"],
 ["C","#5F6B73","Camera"],
 ["Y","#E53935","YouTube"]
];

const NEXT={
en:[
 ["You want to send a voice note on WhatsApp. What do you tap first?",["The WhatsApp icon","The Camera icon","Settings"],0],
 ["You are in a chat. How do you start a video call?",["Tap the video camera button","Tap Send","Tap Delete"],0],
 ["A caller asks for your OTP. What next?",["Tell them the OTP","Cut the call and tell your family","Call them back"],1]
],
hi:[
 ["आप WhatsApp पर आवाज़ वाला संदेश भेजना चाहते हैं। सबसे पहले क्या दबाएँगे?",["WhatsApp आइकन","कैमरा आइकन","सेटिंग्स"],0],
 ["आप किसी की चैट में हैं। वीडियो कॉल कैसे शुरू करेंगे?",["वीडियो कैमरा बटन दबाएँ","भेजें दबाएँ","डिलीट दबाएँ"],0],
 ["कोई व्यक्ति आपका OTP माँगता है। अब क्या करें?",["उसे OTP बता दें","कॉल काटें और अपने परिवार को बताएँ","उसे वापस कॉल करें"],1]
],
kn:[
 ["ನೀವು WhatsApp ನಲ್ಲಿ ಧ್ವನಿ ಸಂದೇಶ ಕಳುಹಿಸಲು ಬಯಸುತ್ತೀರಿ. ಮೊದಲು ಯಾವುದನ್ನು ಒತ್ತಬೇಕು?",["WhatsApp ಐಕಾನ್","ಕ್ಯಾಮೆರಾ ಐಕಾನ್","ಸೆಟ್ಟಿಂಗ್‌ಗಳು"],0],
 ["ನೀವು ಚಾಟ್‌ನಲ್ಲಿದ್ದೀರಿ. ವೀಡಿಯೊ ಕರೆ ಹೇಗೆ ಆರಂಭಿಸುತ್ತೀರಿ?",["ವೀಡಿಯೊ ಕ್ಯಾಮೆರಾ ಬಟನ್ ಒತ್ತಿ","ಕಳುಹಿಸಿ ಒತ್ತಿ","ಅಳಿಸಿ ಒತ್ತಿ"],0],
 ["ಒಬ್ಬರು ನಿಮ್ಮ OTP ಕೇಳುತ್ತಾರೆ. ಈಗ ಏನು ಮಾಡಬೇಕು?",["OTP ಹೇಳಬೇಕು","ಕರೆ ಕಡಿತಗೊಳಿಸಿ ಕುಟುಂಬದವರಿಗೆ ತಿಳಿಸಿ","ಅವರಿಗೆ ಮತ್ತೆ ಕರೆ ಮಾಡಿ"],1]
]
};

const APP_NAMES={
en:["WhatsApp","Maps","Camera","YouTube"],
hi:["WhatsApp","Maps","Camera","YouTube"],
kn:["WhatsApp","Maps","Camera","YouTube"]
};

function drawPractice(){
 const el=$("#practice");
 const questions=QUESTIONS[lang]||QUESTIONS.en;

 el.innerHTML=`
 <h2>${et("pTitle2")}</h2>
 <p class="sub">${et("safe")}</p>
 <div class="pbox">
  <h3>${et("q1")}</h3>
  <div id="mcq"></div>
 </div>
 <div class="pbox">
  <h3>${et("q2")}</h3>
  <div id="match"></div>
 </div>
 <div class="pbox">
  <h3>${et("q3")}</h3>
  <div id="next"></div>
 </div>`;

 $("#mcq").innerHTML=questions.map(q=>`
  <div data-q="${q.id}">
   <p class="big">${q.question}</p>
   ${q.options.map((o,i)=>`
    <button class="opt" data-a="${i}">${o}</button>
   `).join("")}
   <div class="msg"></div>
  </div>
 `).join("");

 drawMatch();
 drawNext();
}

function drawMatch(){
 const names=APP_NAMES[lang]||APP_NAMES.en;

 $("#match").innerHTML=ICONS.map((ic,r)=>`
  <div class="row" data-r="${r}" style="align-items:center">
   <span class="ic" style="background:${ic[1]}">${ic[0]}</span>
   ${ICONS.map((x,i)=>`
    <button class="opt" style="width:auto;margin:0"
      data-key="${x[2]}">${names[i]}</button>
   `).join("")}
   <span class="tick"></span>
  </div>
 `).join("");
}

function drawNext(){
 const questions=NEXT[lang]||NEXT.en;

 $("#next").innerHTML=questions.map((q,i)=>`
  <div data-n="${i}">
   <p class="big">${q[0]}</p>
   ${q[1].map((o,k)=>`
    <button class="opt" data-k="${k}">${o}</button>
   `).join("")}
   <div class="msg"></div>
  </div>
 `).join("");
}

$("#practice").addEventListener("click",e=>{
 const b=e.target.closest("button.opt");
 if(!b)return;

 const mq=b.closest("[data-q]");
 const mr=b.closest("[data-r]");
 const nx=b.closest("[data-n]");

 if(mq){
  const questions=QUESTIONS[lang]||QUESTIONS.en;
  const q=questions.find(x=>x.id===+mq.dataset.q);
  const correct=q.answer===+b.dataset.a;

  mq.querySelectorAll("button").forEach(x=>x.disabled=true);

  b.classList.add(correct?"ok":"bad");

  mq.querySelector(".msg").textContent=
   (correct?et("good"):et("nope"))+" "+q.explanation;

  if(correct){
   Progress.setPractice("mcq_"+mq.dataset.q,true);
  }

 }else if(mr){
  const correct=b.dataset.key===ICONS[+mr.dataset.r][2];

  b.classList.add(correct?"ok":"bad");

  if(correct){
   mr.querySelectorAll("button").forEach(x=>x.disabled=true);
   mr.querySelector(".tick").textContent="✓ "+et("good");

   if(document.querySelectorAll("#match .tick:not(:empty)").length===ICONS.length){
    Progress.setPractice("match",true);
   }
  }

 }else if(nx){
  const questions=NEXT[lang]||NEXT.en;
  const correct=+b.dataset.k===questions[+nx.dataset.n][2];

  nx.querySelectorAll("button").forEach(x=>x.disabled=true);

  b.classList.add(correct?"ok":"bad");
  nx.querySelector(".msg").textContent=
   correct?et("good"):et("nope");

  if(correct){
   Progress.setPractice("next_"+nx.dataset.n,true);
  }
 }
});
