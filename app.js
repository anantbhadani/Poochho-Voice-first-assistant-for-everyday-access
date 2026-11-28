/* Poochho: voice-first, local multilingual product helper. No API keys. */
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const statusText=$("#statusText"), voiceHeading=$("#voiceHeading"), voiceSub=$("#voiceSub");
  const micBtn=$("#micBtn"), micLabel=$("#micLabel"), rings=$("#soundRings");
  const conversation=$("#conversation"), languageBtn=$("#languageBtn");
  const languageMenu=$("#languageMenu"), clearBtn=$("#clearBtn");
  const catalog=[
    {id:"giloy",aliases:["giloy","gilo","giloe","guduchi","amrita","गिलोय","गिलोए","गुडूची","गुडुची","गुळवेल","சீந்தில்"],en:"Giloy (Tinospora cordifolia)",hi:"गिलोय / गुडूची",bho:"गिलोय",ta:"சீந்தில் (Seenthil)",gu:"ગળો (Galo)",kn:"ಅಮೃತಬಳ್ಳಿ (Amruthaballi)",te:"తిప్పతీగ (Tippateega)",emoji:"🌿",detail:{en:"A climbing vine used in traditional Indian practices. It is commonly described as a medicinal plant, but traditional use is not proof that it treats or cures disease.",hi:"एक चढ़ने वाली बेल, जिसका पारंपरिक भारतीय चिकित्सा पद्धतियों में उपयोग बताया जाता है। पारंपरिक उपयोग इस बात का प्रमाण नहीं है कि यह किसी बीमारी को ठीक करती है।",ta:"பாரம்பரிய மருத்துவ முறைகளில் பயன்படுத்தப்படும் ஒரு கொடி. பாரம்பரிய பயன்பாடு நோயைக் குணப்படுத்தும் என்பதற்கான அறிவியல் ஆதாரம் அல்ல."},uses:{en:"Traditionally used in herbal preparations; do not use it as a substitute for medical care.",hi:"पारंपरिक रूप से काढ़े और हर्बल तैयारियों में इस्तेमाल की जाती है। इसे डॉक्टर की सलाह या इलाज का विकल्प न मानें।",ta:"பாரம்பரிய மூலிகைத் தயாரிப்புகளில் பயன்படுத்தப்படுகிறது; மருத்துவ சிகிச்சைக்கு மாற்றாகக் கருத வேண்டாம்."},shop:{en:"Ask for giloy or guduchi; confirm the plant before buying.",hi:"दुकान पर गिलोय या गुडूची कहिए और खरीदने से पहले पौधे की पहचान पक्की कर लें।",ta:"கிலோய் அல்லது குடூச்சி என்று கேட்டு, செடியை உறுதிப்படுத்திக் கொள்ளுங்கள்."},kind:"plant"},
    {id:"bhindi",aliases:["bhindi","bhendi","okra","lady finger","lady's finger","ladies finger","vendakkai","வெண்டைக்காய்","भिंडी","भिण्डी","भिंडा"],en:"Okra (lady's finger)",hi:"भिंडी",bho:"भिंडी",ta:"வெண்டைக்காய் (Vendakkai)",gu:"ભીંડા (Bhinda)",kn:"ಬೆಂಡೆಕಾಯಿ (Bendekayi)",te:"బెండకాయ (Bendakaya)",emoji:"🥬",detail:{en:"A green edible seed pod (okra), commonly cooked as a vegetable.",hi:"हरी रंग की खाने योग्य फली, जिसे सब्ज़ी के रूप में पकाया जाता है।",ta:"காய்கறியாகச் சமைக்கப்படும் பச்சை நிற உண்ணக்கூடிய காய்."},uses:{en:"Bhindi fry, bhindi masala, stuffed bhindi, pakora and raita.",hi:"भिंडी फ्राई, भिंडी मसाला, भरवां भिंडी, पकौड़े और रायता।",ta:"வெண்டைக்காய் பொரியல், மசாலா, பஜ்ஜி போன்றவை."},shop:{en:"Ask for okra or lady's finger.",hi:"दुकान पर भिंडी या लेडीज़ फिंगर माँगिए।",ta:"கடையில் வெண்டைக்காய் என்று கேளுங்கள்."},kind:"vegetable"},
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
  function normalize(s){return String(s||"").toLocaleLowerCase().normalize("NFC").replace(/[.,!?।:;()“”"’]/g," ").replace(/\s+/g," ").trim();}
  function findProduct(input){
    const q=normalize(input);let best=null,score=0;
    for(const p of catalog)for(const alias of p.aliases){const a=normalize(alias);if(!a)continue;const match=(" "+q+" ").includes(" "+a+" ")||q===a||q.includes(a);if(match&&a.length>score){best=p;score=a.length;}}
    if(!best&&/(laal|red).*(dahi|curd|yoghurt|yogurt)|(dahi|curd).*(mirch|chilli|chili)/.test(q))best=catalog.find(p=>p.id==="curdchilli");
    return best;
  }
  function detectReplyLang(q,product){
    const n=normalize(q);
    if(/[\u0B80-\u0BFF]/.test(q))return "ta-IN";
    if(/[\u0900-\u097F]/.test(q)){
      // Devanagari may contain Hindi, Bhojpuri, or English spoken with an Indian accent.
      if(/(व्हाट|वॉट|इस|इज|हाउ|ह्वाट|कैपुचीनो|कैप्युचीनो|ऑनलाइन पेमेंट)/.test(q))return "hi-IN";
      if(/(का हो|कइसे|कइसे|बानी|बा|हई|हउआ|रउआ|करतानी|कइल|होई)/.test(q))return "bho-IN";
      return "hi-IN";
    }
    const englishCue=/\b(what|where|how|tell|please|is|are|find|show|name|used|called|give|can|i|need|looking|for|cappuccino|payment|online|transaction)\b/.test(n);
    const hindiCue=/\b(kya|ka|ki|ke|hai|hain|kaise|kahan|batao|chahiye|wala|wali|mein|me|ko|aur|iska|naam|bhindi|aawala|aawla|amla|sarson|jeera|hing|mirchi|sabzi|kaise|karte|karna|hota)\b/.test(n);
    if(englishCue&&!hindiCue)return "en-IN";
    if(hindiCue||product||selectedLang==="bho-IN")return selectedLang==="bho-IN"?"bho-IN":"hi-IN";
    return selectedLang==="ta-IN"?"ta-IN":selectedLang==="en-IN"?"en-IN":"hi-IN";
  }
  function answerIntent(q,lang){
    const n=normalize(q);
    const payment=/(online payment|online transaction|digital payment|upi|पेमेंट|पेमेन्ट|ऑनलाइन भुगतान|ऑनलाइन पेमेंट|ट्रांजैक्शन|लेन देन|payment|transaction)/.test(n);
    if(payment){
      return line(lang,
        "You can make a safe online payment using a trusted UPI app or your bank app: open it, choose Pay or Scan, verify the recipient name and amount, then approve only if everything is correct. Never share your UPI PIN, OTP or password with anyone. A UPI PIN is entered only inside your trusted payment app to authorize a payment.",
        "ऑनलाइन पेमेंट ऐसे कर सकते हैं: अपना भरोसेमंद UPI या बैंक ऐप खोलें, Pay या Scan चुनें, सामने वाले का नाम और रकम ध्यान से जाँचें, फिर सही होने पर ही भुगतान मंज़ूर करें। अपना UPI PIN, OTP या पासवर्ड किसी को न बताएं। PIN सिर्फ अपने भरोसेमंद पेमेंट ऐप में भुगतान मंज़ूर करने के लिए डालें।",
        "ஆன்லைன் பணம் செலுத்த, நம்பகமான UPI அல்லது வங்கி செயலியைத் திறந்து Pay அல்லது Scan தேர்வு செய்யுங்கள். பெறுநரின் பெயரும் தொகையும் சரிபார்த்து, சரியாக இருந்தால் மட்டுமே உறுதிப்படுத்துங்கள். UPI PIN, OTP அல்லது கடவுச்சொல்லை யாரிடமும் பகிர வேண்டாம்.",
        "ऑनलाइन पेमेंट खातिर अपना भरोसेमंद UPI या बैंक ऐप खोलीं, Pay या Scan चुनीं, सामने वाला के नाम अउर रकम जाँच लीं, तबे सही होखे त भुगतान मंजूर करीं। UPI PIN, OTP या पासवर्ड केहू से मत बताईं।");
    }
    if(/cappuccino|capuchino|कैपुचीनो|कैप्युचीनो|कैपुचिनो|कपुचीनो|व्हाट इस/.test(n)||/(what is|whats|tell me about).*(coffee|cappuccino)/.test(n)){
      return line(lang,
        "Cappuccino is an espresso-based coffee made with espresso, steamed milk and a thick layer of milk foam. It is usually served in a small cup and has a balanced coffee-and-milk taste.",
        "कैपुचीनो एक कॉफी है, जो एस्प्रेसो, गरम भाप से फेंटे हुए दूध और ऊपर दूध के झाग से बनती है। इसका स्वाद कॉफी और दूध का संतुलित मिश्रण होता है।",
        "கப்புச்சினோ என்பது எஸ்பிரெசோ காபி, சூடாக்கிய பால் மற்றும் மேலே பால் நுரையுடன் தயாரிக்கப்படும் காபி.",
        "कैपुचीनो एगो कॉफी ह, जे एस्प्रेसो, गरम दूध अउर ऊपर दूध के झाग से बनावल जाला।");
    }
    if(/two online|2 online|do online|दो ऑनलाइन|दो ट्रांज|ट्रांजैक्शन कैसे|payment kaise/.test(n)){
      return line(lang,"If you mean making two online transactions, make each payment separately and verify the recipient and amount before confirming each one. Never share your PIN or OTP.","अगर आप दो ऑनलाइन ट्रांजैक्शन करना चाहते हैं, तो दोनों भुगतान अलग-अलग करें। हर बार प्राप्तकर्ता और रकम जाँचकर ही पुष्टि करें। PIN या OTP किसी से साझा न करें।","இரண்டு ஆன்லைன் பரிவர்த்தனைகள் செய்ய வேண்டுமெனில் ஒவ்வொன்றையும் தனித்தனியாக செய்து, பெறுநர் மற்றும் தொகையைச் சரிபார்க்கவும். PIN அல்லது OTP பகிர வேண்டாம்.","दू गो ऑनलाइन ट्रांजैक्शन करे के होखे त दुनो भुगतान अलग-अलग करीं। हर बेर नाम अउर रकम जाँच के तबे पुष्टि करीं। PIN या OTP मत बताईं।");
    }
    return "";
  }
  function line(lang,en,hi,ta,bho){return lang==="ta-IN"?ta:lang==="en-IN"?en:lang==="bho-IN"?(bho||hi):hi;}
  function responseFor(p,q,lang){
    if(!p)return line(lang,"I don't have a verified entry for that word yet. Try saying it once more, or tell me the language or a little context.","इस शब्द की जानकारी अभी मेरे संग्रह में नहीं है। एक बार फिर बोलिए, या बताइए यह किस भाषा का शब्द है / किस चीज़ के लिए इस्तेमाल होता है।","இந்தச் சொல்லுக்கான உறுதிப்படுத்தப்பட்ட தகவல் இன்னும் இல்லை. மீண்டும் சொல்லுங்கள் அல்லது அது எந்த மொழி/பயன்பாடு என்று கூறுங்கள்.","ई शब्द के जानकारी अभी हमरा लगे नइखे। फेर से बोल के देखीं, या बताईं ई कवन भाषा के शब्द ह।");
    const detail=line(lang,p.detail.en,p.detail.hi,p.detail.ta,p.detail.hi);
    const uses=line(lang,(p.uses&&p.uses.en)||p.detail.en,(p.uses&&p.uses.hi)||p.detail.hi,(p.uses&&p.uses.ta)||p.detail.ta,(p.uses&&p.uses.hi)||p.detail.hi);
    const shop=line(lang,p.shop.en,p.shop.hi,p.shop.ta,p.shop.hi);
    const names="English: "+p.en+" · Hindi: "+p.hi+" · Bhojpuri: "+p.bho+" · Tamil: "+p.ta+(p.gu?" · Gujarati: "+p.gu:"")+(p.kn?" · Kannada: "+p.kn:"")+(p.te?" · Telugu: "+p.te:"");
    if(lang==="en-IN")return p.en+". "+detail+" Common names: "+names+". Common uses: "+uses+". "+shop;
    if(lang==="ta-IN")return p.ta+" — "+p.en+". "+detail+" பிற மொழிப் பெயர்கள்: "+names+". பயன்பாடுகள்: "+uses+". "+shop;
    if(lang==="bho-IN")return p.bho+" — हिंदी में "+p.hi+", English में "+p.en+"। "+detail+" अलग-अलग भाषा के नाम: "+names+"। इस्तेमाल: "+uses+"। "+shop;
    return p.hi+" — English में "+p.en+"। "+detail+" दूसरे भाषाओं में नाम: "+names+"। आम इस्तेमाल: "+uses+"। "+shop;
  }
  function addBubble(text,type){const empty=conversation.querySelector(".conversation-empty");if(empty)empty.remove();const row=document.createElement("div");row.className="message "+type;const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=text;row.appendChild(bubble);conversation.appendChild(row);conversation.scrollTop=conversation.scrollHeight;}
  function addCard(p,lang){const card=document.createElement("article");card.className="product-result";const art=document.createElement("div");art.className="product-art";art.textContent=p.emoji;const info=document.createElement("div");const title=document.createElement("h3");title.textContent=p.en;const detail=document.createElement("p");detail.textContent=line(lang,p.detail.en,p.detail.hi,p.detail.ta,p.detail.hi);const names=document.createElement("p");names.textContent="Hindi: "+p.hi+" · Bhojpuri: "+p.bho+" · Tamil: "+p.ta+(p.gu?" · Gujarati: "+p.gu:"")+(p.kn?" · Kannada: "+p.kn:"")+(p.te?" · Telugu: "+p.te:"");const use=document.createElement("p");use.textContent=line(lang,(p.uses&&p.uses.en)||p.detail.en,(p.uses&&p.uses.hi)||p.detail.hi,(p.uses&&p.uses.ta)||p.detail.ta,(p.uses&&p.uses.hi)||p.detail.hi);const shop=document.createElement("span");shop.className="say";shop.textContent=line(lang,p.shop.en,p.shop.hi,p.shop.ta,p.shop.hi);info.append(title,detail,names,use,shop);card.append(art,info);conversation.appendChild(card);conversation.scrollTop=conversation.scrollHeight;}
  function speak(text,lang){if(!hasSpeech)return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang==="ta-IN"?"ta-IN":lang==="en-IN"?"en-IN":"hi-IN";u.rate=.88;const voices=window.speechSynthesis.getVoices();const voice=voices.find(v=>v.lang.toLowerCase()===u.lang.toLowerCase())||voices.find(v=>v.lang.toLowerCase().startsWith(u.lang.slice(0,2)));if(voice)u.voice=voice;u.onstart=()=>setStatus("Poochho is speaking");u.onend=()=>setStatus("Ready when you are");u.onerror=()=>setStatus("Answer shown on screen");window.speechSynthesis.speak(u);}
  function handleQuery(q){const query=String(q||"").trim();if(!query)return;addBubble(query,"user");const p=findProduct(query);const lang=detectReplyLang(query,p);const intent=answerIntent(query,lang);const answer=intent||responseFor(p,query,lang);lastAnswer=answer;addBubble(answer,"assistant");if(p&&!intent)addCard(p,lang);speak(answer,lang);setStatus("Ready when you are");voiceHeading.textContent=(p&&!intent)?"I found a likely match":intent?"Here's a simple answer":"Let's find it together";voiceSub.textContent=(p&&!intent)?"Check the names and details below.":intent?"You can ask naturally in Hindi, Bhojpuri, English or a mix.":"Try describing what it is used for, or choose a sample below.";}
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