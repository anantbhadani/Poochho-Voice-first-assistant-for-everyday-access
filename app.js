/* Poochho: voice-first, local multilingual product helper. No API keys. */
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const statusText=$("#statusText"), voiceHeading=$("#voiceHeading"), voiceSub=$("#voiceSub");
  const micBtn=$("#micBtn"), micLabel=$("#micLabel"), rings=$("#soundRings");
  const conversation=$("#conversation"), languageBtn=$("#languageBtn");
  const languageMenu=$("#languageMenu"), clearBtn=$("#clearBtn");
  const catalog=[
    {id:"bhindi",aliases:["bhindi","bhendi","okra","lady finger","lady's finger","ladies finger","vendakkai","வெண்டைக்காய்","भिंडी","भिण्डी","भिंडा"],en:"Okra (lady's finger)",hi:"भिंडी",bho:"भिंडी",ta:"வெண்டைக்காய் (Vendakkai)",emoji:"🥬",detail:{en:"A tender green vegetable used in curries, stir-fries and sabzi.",hi:"एक हरी सब्ज़ी, जिसे भुजिया, सब्ज़ी और करी में बनाया जाता है।",ta:"குழம்பு மற்றும் பொரியல் செய்யப் பயன்படும் பச்சைக் காய்கறி."},shop:{en:"Ask for okra or lady's finger.",hi:"दुकान पर भिंडी या लेडीज़ फिंगर माँगिए।",ta:"கடையில் வெண்டைக்காய் என்று கேளுங்கள்."},kind:"vegetable"},
    {id:"amla",aliases:["aawala","aawla","awla","aanwala","anwala","amla","indian gooseberry","gooseberry","आंवला","आवला","नेल्ली","நெல்லிக்காய்"],en:"Amla (Indian gooseberry)",hi:"आँवला",bho:"आँवला / आवला",ta:"நெல்லிக்காய் (Nellikkai)",emoji:"🍈",detail:{en:"A small, tart fruit used in chutney, pickle and many home recipes.",hi:"एक खट्टा फल, जिसे चटनी, अचार और कई घरेलू व्यंजनों में इस्तेमाल करते हैं।",ta:"சட்னி, ஊறுகாய் போன்றவற்றில் பயன்படுத்தப்படும் புளிப்பான பழம்."},shop:{en:"Ask for amla or Indian gooseberry.",hi:"दुकान पर आँवला या इंडियन गूज़बेरी कह सकते हैं।",ta:"நெல்லிக்காய் என்று கேட்கலாம்."},kind:"fruit"},
    {id:"sarson",aliases:["sarson","sarsón","mustard","mustard seed","mustard seeds","mustard greens","sarson ka saag","सरसों","सरसो","सरसों का साग","കടുക്","கடுகு"],en:"Mustard (sarson)",hi:"सरसों",bho:"सरसों",ta:"கடுகு (Kadugu)",emoji:"🌿",detail:{en:"Sarson can mean the mustard plant or its seeds. The leafy greens are cooked as sarson ka saag; the seeds are used as a spice and for oil.",hi:"सरसों के दाने मसाले और तेल के लिए इस्तेमाल होते हैं। सरसों के पत्तों से सरसों का साग बनता है।",ta:"கடுகு விதைகள் மசாலாவாகப் பயன்படும். கடுகுக் கீரை இலைகளும் சமையலில் பயன்படும்."},shop:{en:"Ask whether you need mustard seeds or mustard greens.",hi:"दुकानदार से बताइए कि आपको सरसों के दाने चाहिए या सरसों के पत्ते।",ta:"கடுகு விதையா அல்லது இலைகளா என்று தெளிவாகக் கேளுங்கள்."},kind:"spice"},
    {id:"curdchilli",aliases:["curd chilli","curd chili","moru milagai","mor milagai","dahi mirchi","dahi wali mirch","दही मिर्च","मोरू मिलगाई","மோர் மிளகாய்","laal sabzi jo dahi"],en:"Curd chilli",hi:"दही वाली मिर्च",bho:"दही में सुखावल मिर्च (स्थानीय नाम अलग हो सकता है)",ta:"மோர் மிளகாய் (Moru milagai)",emoji:"🌶️",detail:{en:"Chillies soaked in yoghurt and dried, often fried before serving.",hi:"दही में भिगोकर सुखाई गई मिर्च, जिसे अक्सर खाने से पहले तला जाता है।",ta:"மோரில் ஊறவைத்து உலர்த்திய மிளகாய்; பொதுவாக வறுத்து பரிமாறுவார்கள்."},shop:{en:"Ask for curd chilli or moru milagai.",hi:"दुकान पर दही वाली मिर्च या मोरू मिलगाई कहिए।",ta:"மோர் மிளகாய் என்று கேளுங்கள்."},kind:"condiment"},
    {id:"jeera",aliases:["jeera","jira","cumin","cumin seeds","जीरा","जिरा","சீரகம்"],en:"Cumin seeds",hi:"जीरा",bho:"जीरा",ta:"சீரகம் (Seeragam)",emoji:"🌾",detail:{en:"A warm, aromatic spice used in tadka and everyday cooking.",hi:"खुशबूदार मसाला, जिसे तड़के और रोज़ के खाने में इस्तेमाल करते हैं।",ta:"தாளிப்பு மற்றும் சமையலில் பயன்படுத்தப்படும் மணமுள்ள மசாலா."},shop:{en:"Ask for cumin or jeera.",hi:"जीरा माँगिए।",ta:"சீரகம் என்று கேளுங்கள்."},kind:"spice"},
    {id:"hing",aliases:["hing","asafoetida","हींग","பெருங்காயம்"],en:"Asafoetida",hi:"हींग",bho:"हींग",ta:"பெருங்காயம் (Perungayam)",emoji:"🫙",detail:{en:"A strong-smelling spice used in a small amount for flavour.",hi:"तेज़ खुशबू वाला मसाला, जिसे थोड़ी मात्रा में स्वाद के लिए डालते हैं।",ta:"சுவைக்காகச் சிறிதளவு சேர்க்கப்படும் மணமுள்ள மசாலா."},shop:{en:"Ask for hing or asafoetida.",hi:"हींग माँगिए।",ta:"பெருங்காயம் என்று கேளுங்கள்."},kind:"spice"}
  ];
  const languageLabels={"hi-IN":"हिंदी","en-IN":"English","ta-IN":"தமிழ்","bho-IN":"भोजपुरी"};
  let selectedLang="hi-IN", recognition=null, listening=false, lastAnswer="";
  const hasSpeech=!!window.speechSynthesis;
  function setStatus(text,active=false){statusText.textContent=text;rings.classList.toggle("listening",active);micBtn.disabled=active;micLabel.textContent=active?"Listening…":"Tap to speak";}
  function normalize(s){return String(s||"").toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[.,!?।:;()]/g," ").replace(/\s+/g," ").trim();}
  function findProduct(input){
    const q=normalize(input);let best=null,score=0;
    for(const p of catalog)for(const alias of p.aliases){const a=normalize(alias);if(!a)continue;const match=(" "+q+" ").includes(" "+a+" ")||q===a||q.includes(a);if(match&&a.length>score){best=p;score=a.length;}}
    if(!best&&/(laal|red).*(dahi|curd|yoghurt|yogurt)|(dahi|curd).*(mirch|chilli|chili)/.test(q))best=catalog.find(p=>p.id==="curdchilli");
    return best;
  }
  function detectReplyLang(q,product){
    if(selectedLang==="en-IN"||selectedLang==="ta-IN")return selectedLang;
    if(/[\u0B80-\u0BFF]/.test(q))return "ta-IN";
    if(/[\u0900-\u097F]/.test(q))return "hi-IN";
    const n=normalize(q);
    const englishCue=/\b(what|where|how|tell|please|is|are|find|show|name|used|called|give|can|i|need|looking|for)\b/.test(n);
    const hindiCue=/\b(kya|ka|ki|ke|hai|hain|kaise|kahan|batao|chahiye|wala|wali|mein|me|ko|aur|iska|naam|bhindi|aawala|aawla|amla|sarson|jeera|hing|mirchi|sabzi)\b/.test(n);
    if(englishCue&&!hindiCue)return "en-IN";
    if(product||hindiCue||selectedLang==="bho-IN")return selectedLang==="bho-IN"?"bho-IN":"hi-IN";
    return "en-IN";
  }
  function line(lang,en,hi,ta,bho){return lang==="ta-IN"?ta:lang==="en-IN"?en:lang==="bho-IN"?(bho||hi):hi;}
  function responseFor(p,q,lang){
    if(!p)return line(lang,"I didn't catch that item yet. Tell me its colour, what you cook with it, or try saying a product name like bhindi, amla or sarson.","मुझे अभी चीज़ समझ नहीं आई। उसका रंग या इस्तेमाल बताइए, या भिंडी, आँवला या सरसों जैसा नाम बोलिए।","அந்தப் பொருளை இன்னும் புரிந்துகொள்ளவில்லை. அதன் நிறம் அல்லது பயன்பாட்டைச் சொல்லுங்கள்; அல்லது வெண்டைக்காய், நெல்லிக்காய், கடுகு என்று சொல்லிப் பாருங்கள்.","हमरा अभी चीज़ साफ ना बुझाइल। ओकर रंग या इस्तेमाल बताईं, चाहे भिंडी, आँवला, सरसों कह के देखीं।");
    const name=line(lang,p.en,p.hi,p.ta,p.bho);
    const detail=line(lang,p.detail.en,p.detail.hi,p.detail.ta,p.detail.hi);
    const shop=line(lang,p.shop.en,p.shop.hi,p.shop.ta,p.shop.hi);
    if(lang==="en-IN")return "You said "+p.hi+" — "+p.en+". "+detail+" Other names: Hindi: "+p.hi+"; Bhojpuri: "+p.bho+"; Tamil: "+p.ta+". "+shop;
    if(lang==="ta-IN")return "நீங்கள் சொன்னது "+p.ta+" — "+p.en+". "+detail+" பிற பெயர்கள்: Hindi: "+p.hi+"; Bhojpuri: "+p.bho+". "+shop;
    if(lang==="bho-IN")return "रउआ "+p.bho+" पूछत बानी — हिंदी में "+p.hi+", English में "+p.en+"। "+detail+" तमिल में "+p.ta+" कहल जाला। "+shop;
    return "आपने "+p.hi+" पूछा — English में इसे "+p.en+" कहते हैं। "+detail+" दूसरे नाम: भोजपुरी — "+p.bho+"; Tamil — "+p.ta+"। "+shop;
  }
  function addBubble(text,type){const empty=conversation.querySelector(".conversation-empty");if(empty)empty.remove();const row=document.createElement("div");row.className="message "+type;const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=text;row.appendChild(bubble);conversation.appendChild(row);conversation.scrollTop=conversation.scrollHeight;}
  function addCard(p,lang){const card=document.createElement("article");card.className="product-result";const art=document.createElement("div");art.className="product-art";art.textContent=p.emoji;const info=document.createElement("div");const title=document.createElement("h3");title.textContent=p.en;const detail=document.createElement("p");detail.textContent=line(lang,p.detail.en,p.detail.hi,p.detail.ta,p.detail.hi);const names=document.createElement("p");names.textContent="Hindi: "+p.hi+" · Bhojpuri: "+p.bho+" · Tamil: "+p.ta;const shop=document.createElement("span");shop.className="say";shop.textContent=line(lang,p.shop.en,p.shop.hi,p.shop.ta,p.shop.hi);info.append(title,detail,names,shop);card.append(art,info);conversation.appendChild(card);conversation.scrollTop=conversation.scrollHeight;}
  function speak(text,lang){if(!hasSpeech)return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang==="ta-IN"?"ta-IN":lang==="en-IN"?"en-IN":"hi-IN";u.rate=.88;const voices=window.speechSynthesis.getVoices();const voice=voices.find(v=>v.lang.toLowerCase()===u.lang.toLowerCase())||voices.find(v=>v.lang.toLowerCase().startsWith(u.lang.slice(0,2)));if(voice)u.voice=voice;u.onstart=()=>setStatus("Poochho is speaking");u.onend=()=>setStatus("Ready when you are");u.onerror=()=>setStatus("Answer shown on screen");window.speechSynthesis.speak(u);}
  function handleQuery(q){const query=String(q||"").trim();if(!query)return;addBubble(query,"user");const p=findProduct(query);const lang=detectReplyLang(query,p);const answer=responseFor(p,query,lang);lastAnswer=answer;addBubble(answer,"assistant");if(p)addCard(p,lang);speak(answer,lang);setStatus("Ready when you are");voiceHeading.textContent=p?"I found a likely match":"Let's find it together";voiceSub.textContent=p?"Check the names and details below.":"Try describing its colour or use, or choose a sample below.";}
  function setupRecognition(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return false;recognition=new SR();recognition.lang=selectedLang==="bho-IN"?"hi-IN":selectedLang;recognition.continuous=false;recognition.interimResults=true;recognition.maxAlternatives=3;
    recognition.onstart=()=>{listening=true;lastAnswer="";setStatus("Listening to your voice…",true);voiceHeading.textContent="Haanji, boliye…";voiceSub.textContent="Take your time. I'm listening.";};
    recognition.onresult=e=>{let finalText="",interim="";for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)finalText+=t;else interim+=t;}if(interim)voiceSub.textContent="I heard: “"+interim+"”";if(finalText)handleQuery(finalText);};
    recognition.onerror=e=>{listening=false;setStatus("Couldn't hear clearly");voiceHeading.textContent="Let's try once more";voiceSub.textContent=e.error==="not-allowed"?"Please allow microphone access in your browser.":"Try speaking clearly, or tap one of the sample questions."};
    recognition.onend=()=>{listening=false;micBtn.disabled=false;rings.classList.remove("listening");if(!lastAnswer)setStatus("Ready when you are");};
    return true;
  }
  function startListening(){lastAnswer="";if(!recognition&&!setupRecognition()){setStatus("Voice input isn't supported here");voiceSub.textContent="Try Chrome or Edge with microphone access, or tap a sample question.";return;}try{recognition.lang=selectedLang==="bho-IN"?"hi-IN":selectedLang;recognition.start();}catch(e){setStatus("Please try again");}}
  function setLanguage(code){selectedLang=code;languageBtn.innerHTML=(languageLabels[code]||"हिंदी")+' <span>⌄</span>';languageMenu.hidden=true;if(recognition)recognition.lang=code==="bho-IN"?"hi-IN":code;voiceSub.textContent=code==="bho-IN"?"भोजपुरी में बोलें। Browser speech recognition uses Hindi as a best-effort input setting.":"Speak in your chosen language; the reply includes common names in other languages too.";}
  micBtn.addEventListener("click",startListening);
  clearBtn.addEventListener("click",()=>{if(recognition&&listening)recognition.stop();if(hasSpeech)window.speechSynthesis.cancel();conversation.innerHTML='<div class="conversation-empty"><span class="chat-symbol">✧</span><span>Your conversation will appear here</span></div>';lastAnswer="";setStatus("Ready when you are");voiceSub.textContent="Tap the button and tell me what you're looking for.";voiceHeading.textContent="Boliye, Poochho sun raha hai";});
  document.querySelectorAll("[data-query]").forEach(b=>b.addEventListener("click",()=>handleQuery(b.dataset.query)));
  languageBtn.addEventListener("click",()=>languageMenu.hidden=!languageMenu.hidden);
  languageMenu.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.lang)));
  document.addEventListener("click",e=>{if(!languageMenu.hidden&&!languageMenu.contains(e.target)&&e.target!==languageBtn)languageMenu.hidden=true;});
  if(!("SpeechRecognition" in window||"webkitSpeechRecognition" in window))voiceSub.textContent="Voice works best in Chrome or Edge. Sample questions always work.";
})();