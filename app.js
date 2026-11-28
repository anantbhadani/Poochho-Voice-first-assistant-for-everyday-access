/* Poochho prototype: browser-native voice + local, key-free product knowledge. */
(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const statusText = $("#statusText");
  const voiceHeading = $("#voiceHeading");
  const voiceSub = $("#voiceSub");
  const micBtn = $("#micBtn");
  const micLabel = $("#micLabel");
  const rings = $("#soundRings");
  const conversation = $("#conversation");
  const languageBtn = $("#languageBtn");
  const languageMenu = $("#languageMenu");
  const clearBtn = $("#clearBtn");

  const productCatalog = [
    { keys:["aawala","aawla","awla","amla","आंवला","आवला"], name:"Amla (Indian gooseberry)", local:"Aawala / Aawla", shop:"Ask for amla or Indian gooseberry.", emoji:"🍈", color:"green", detail:"A small green sour fruit commonly used in chutney, pickle and traditional foods." },
    { keys:["curd chilli","curd chili","moru milagai","mor milagai","dahi mirchi","दही मिर्च","laal sabzi","लाल सब्जी"], name:"Curd chilli", local:"Moru milagai (Tamil)", shop:"Ask for curd chilli, sun-dried yoghurt chillies, or moru milagai.", emoji:"🌶️", color:"orange", detail:"Chillies soaked in yoghurt and dried, then often fried or served with meals." },
    { keys:["moru milagai","mor milagai","மோர் மிளகாய்"], name:"Moru milagai", local:"Curd chilli", shop:"In many shops, ask for moru milagai or curd chilli.", emoji:"🌶️", color:"orange", detail:"A Tamil name for yoghurt-soaked, dried chillies." },
    { keys:["jeera","jira","जीरा"], name:"Cumin seeds", local:"Jeera / Jira", shop:"Ask for jeera (cumin seeds).", emoji:"🌿", color:"green", detail:"A small aromatic seed used as a spice in everyday cooking." },
    { keys:["hing","asafoetida","हींग"], name:"Asafoetida", local:"Hing", shop:"Ask for hing or asafoetida.", emoji:"🫙", color:"yellow", detail:"A strongly aromatic spice commonly used in small quantities." }
  ];
  const examples = [
    { query:"Wo laal mirch jo dahi mein daalte hain", answer:"curd chilli" },
    { query:"Aawala kahan milega", answer:"amla" },
    { query:"Moru milagai", answer:"moru milagai" }
  ];
  let currentLang = "hi-IN";
  let recognition = null;
  let isListening = false;
  let speechAvailable = "speechSynthesis" in window;
  let lastAnswer = "";
  let lastProduct = null;

  function setStatus(message, listening = false) {
    statusText.textContent = message;
    rings.classList.toggle("listening", listening);
    micBtn.disabled = false;
    micLabel.textContent = listening ? "Listening…" : "Tap to speak";
  }
  function showBubble(text, type) {
    const empty = conversation.querySelector(".conversation-empty");
    if (empty) empty.remove();
    const row = document.createElement("div");
    row.className = "message " + type;
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = text;
    row.appendChild(bubble);
    conversation.appendChild(row);
    conversation.scrollTop = conversation.scrollHeight;
  }
  function normalize(text) {
    return text.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[.,!?।]/g," ").replace(/\s+/g," ").trim();
  }
  function findProduct(text) {
    const normalized = normalize(text);
    let best = null;
    let bestScore = 0;
    for (const product of productCatalog) {
      for (const key of product.keys) {
        const term = normalize(key);
        if (!term) continue;
        const score = normalized.includes(term) ? term.length + 3 : 0;
        if (score > bestScore) { best = product; bestScore = score; }
      }
    }
    if (!best && /(laal|red).*(dahi|curd|yoghurt|yogurt)|(dahi|curd).*(mirch|chilli|chili)/.test(normalized)) {
      best = productCatalog[1];
    }
    return best;
  }
  function addProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-result";
    const art = document.createElement("div");
    art.className = "product-art";
    art.textContent = product.emoji;
    const info = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = product.name;
    const detail = document.createElement("p");
    detail.textContent = product.detail;
    const local = document.createElement("span");
    local.className = "say";
    local.textContent = product.shop;
    info.append(title, detail, local);
    card.append(art, info);
    conversation.appendChild(card);
    conversation.scrollTop = conversation.scrollHeight;
  }
  function speak(text) {
    if (!speechAvailable) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = currentLang;
    utterance.rate = 0.88;
    utterance.pitch = 1;
    utterance.onstart = () => setStatus("Poochho is speaking");
    utterance.onend = () => setStatus("Ready when you are");
    utterance.onerror = () => setStatus("Answer shown on screen");
    window.speechSynthesis.speak(utterance);
  }
  function responseFor(product, query) {
    if (product) {
      if (product.name.includes("Curd chilli")) {
        return "It sounds like curd chilli, also called moru milagai in Tamil. " + product.shop + " I have shown a description below. If this is not the item you meant, tell me its color or how it is used.";
      }
      return "I think you mean " + product.name + ", also known as " + product.local + ". " + product.shop + " I have shown a description below. Did I find the right thing?";
    }
    if (/(delivery|parcel|order|saaman|सामान)/i.test(query)) {
      return "I can help explain a delivery. First, check the order details in the shopping app and make sure the delivery person and order match. Never share your UPI PIN, banking password, or payment OTP. Tell me what the delivery screen says, without sharing any private code.";
    }
    return "I want to make sure I find the right thing. Can you tell me its color, what it is used for, or what you put it in? You can speak naturally or try one of the examples below.";
  }
  function handleQuery(query) {
    const cleaned = query.trim();
    if (!cleaned) return;
    showBubble(cleaned, "user");
    const product = findProduct(cleaned);
    lastProduct = product;
    const answer = responseFor(product, cleaned);
    lastAnswer = answer;
    showBubble(answer, "assistant");
    if (product) addProductCard(product);
    speak(answer);
    setStatus("Ready when you are");
  }
  function setupRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return false;
    recognition = new SpeechRecognition();
    recognition.lang = currentLang;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;
    recognition.onstart = () => { isListening = true; setStatus("Listening to your voice…", true); voiceHeading.textContent = "Haanji, boliye…"; voiceSub.textContent = "Take your time. I'm listening."; micBtn.disabled = true; };
    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += transcript;
        else interimText += transcript;
      }
      if (interimText) voiceSub.textContent = "I heard: “" + interimText + "”";
      if (finalText) handleQuery(finalText);
    };
    recognition.onerror = (event) => {
      isListening = false;
      setStatus("Couldn't hear clearly");
      voiceHeading.textContent = "Let's try once more";
      voiceSub.textContent = event.error === "not-allowed" ? "Please allow microphone access in your browser." : "Try speaking a little closer to your microphone, or use a sample question.";
    };
    recognition.onend = () => {
      isListening = false;
      micBtn.disabled = false;
      rings.classList.remove("listening");
      if (!lastAnswer) setStatus("Ready when you are");
      voiceHeading.textContent = "Boliye, Poochho sun raha hai";
    };
    return true;
  }
  function startListening() {
    lastAnswer = "";
    if (!recognition && !setupRecognition()) {
      setStatus("Voice input isn't supported here");
      voiceSub.textContent = "Try Chrome or Edge on a device with a microphone, or tap a sample question.";
      voiceHeading.textContent = "You can still try Poochho";
      return;
    }
    try { recognition.lang = currentLang; recognition.start(); }
    catch (error) { setStatus("Please try again"); }
  }
  function setLanguage(code) {
    currentLang = code;
    const labels = {"hi-IN":"हिंदी","en-IN":"English","ta-IN":"தமிழ்"};
    languageBtn.innerHTML = labels[code] + ' <span>⌄</span>';
    languageMenu.hidden = true;
    if (recognition) recognition.lang = code;
    voiceSub.textContent = code === "ta-IN" ? "Tamil voice input is experimental in this browser." : "Tap the button and tell me what you're looking for.";
  }
  micBtn.addEventListener("click", startListening);
  clearBtn.addEventListener("click", () => {
    if (recognition && isListening) recognition.stop();
    if (speechAvailable) window.speechSynthesis.cancel();
    conversation.innerHTML = '<div class="conversation-empty"><span class="chat-symbol">✧</span><span>Your conversation will appear here</span></div>';
    lastAnswer = "";
    lastProduct = null;
    setStatus("Ready when you are");
    voiceSub.textContent = "Tap the button and tell me what you're looking for.";
  });
  document.querySelectorAll("[data-query]").forEach(button => button.addEventListener("click", () => handleQuery(button.dataset.query)));
  languageBtn.addEventListener("click", () => { languageMenu.hidden = !languageMenu.hidden; });
  languageMenu.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
  document.addEventListener("click", (event) => {
    if (!languageMenu.hidden && !languageMenu.contains(event.target) && event.target !== languageBtn) languageMenu.hidden = true;
  });
  if (!("SpeechRecognition" in window || "webkitSpeechRecognition" in window)) {
    voiceSub.textContent = "Voice works best in Chrome or Edge. You can try the sample questions below.";
  }
})();