// ================= ELEMENTS =================
const subtitle = document.getElementById("subtitle");
const footerText = document.getElementById("footerText");
const languageSelect = document.getElementById("languageSelect");

const tabGeneral = document.getElementById("tabGeneral");
const tabStomach = document.getElementById("tabStomach");
const tabHead = document.getElementById("tabHead");
const tabEmergency = document.getElementById("tabEmergency");

const general = document.getElementById("general");
const stomach = document.getElementById("stomach");
const head = document.getElementById("head");
const emergency = document.getElementById("emergency");

const result = document.getElementById("result");

const listenBtn = document.getElementById("listenBtn");
const stopBtn = document.getElementById("stopBtn");
const listenText = document.getElementById("listenText");
const stopText = document.getElementById("stopText");

// ================= STATE =================
let lang = "en";
let lastText = "";

// ================= DATA =================
const data = {
  en: {
    subtitle: "Your health is our highest priority",
    footer: "⚠️ This is not medical advice",
    listen: "Listen",
    stop: "Stop",
    tabs: ["General", "Stomach", "Head", "Emergency"],

    buttons: {
      general: [
        ["fever","🤒 Fever"],
        ["cold","🤧 Cold"],
        ["cough","😷 Cough"],
        ["weakness","😴 Weakness"]
      ],
      stomach: [
        ["stomachPain","🤢 Stomach Pain"],
        ["gas","💨 Gas"],
        ["acidity","🔥 Acidity"],
        ["diarrhea","🚽 Diarrhea"]
      ],
      head: [
        ["headache","🤕 Headache"],
        ["migraine","🧠 Migraine"],
        ["dizziness","😵 Dizziness"]
      ],
      emergency: [
        ["chestPain","❤️ Chest Pain"],
        ["breathing","🫁 Breathing Issue"],
        ["bleeding","🩸 Heavy Bleeding"],
        ["unconscious","⚠️ Unconscious"]
      ]
    },

    advice: {
      fever: "Drink fluids and take proper rest.",
      cold: "Keep yourself warm.",
      cough: "Drink warm liquids.",
      weakness: "Eat nutritious food.",
      stomachPain: "Avoid spicy food.",
      gas: "Light walking helps.",
      acidity: "Avoid oily food.",
      diarrhea: "ORS is recommended.",
      headache: "Rest your eyes.",
      migraine: "Avoid bright lights.",
      dizziness: "Sit or lie down.",
      chestPain: "Emergency! Visit hospital immediately.",
      breathing: "Emergency! Seek medical help.",
      bleeding: "Apply pressure and seek help.",
      unconscious: "Call emergency services immediately."
    }
  },

  hi: {
    subtitle: "आपका स्वास्थ्य हमारी प्राथमिकता है",
    footer: "⚠️ यह चिकित्सा सलाह नहीं है",
    listen: "सुने",
    stop: "रोकें",
    tabs: ["सामान्य", "पेट", "सिर", "आपातकाल"],

    buttons: {
      general: [
        ["fever","🤒 बुखार"],
        ["cold","🤧 जुकाम"],
        ["cough","😷 खाँसी"],
        ["weakness","😴 कमजोरी"]
      ],
      stomach: [
        ["stomachPain","🤢 पेट दर्द"],
        ["gas","💨 गैस"],
        ["acidity","🔥 एसिडिटी"],
        ["diarrhea","🚽 दस्त"]
      ],
      head: [
        ["headache","🤕 सिरदर्द"],
        ["migraine","🧠 माइग्रेन"],
        ["dizziness","😵 चक्कर"]
      ],
      emergency: [
        ["chestPain","❤️ सीने में दर्द"],
        ["breathing","🫁 सांस की समस्या"],
        ["bleeding","🩸 तेज खून बहना"],
        ["unconscious","⚠️ बेहोशी"]
      ]
    },

    advice: {
      fever: "पानी पिएँ और आराम करें।",
      cold: "खुद को गर्म रखें।",
      cough: "गर्म तरल लें।",
      weakness: "पौष्टिक भोजन करें।",
      stomachPain: "मसालेदार भोजन न करें।",
      gas: "हल्की सैर करें।",
      acidity: "तेल वाला भोजन न करें।",
      diarrhea: "ORS लें।",
      headache: "आंखों को आराम दें।",
      migraine: "तेज़ रोशनी से बचें।",
      dizziness: "बैठ जाएँ या लेट जाएँ।",
      chestPain: "आपातकाल! तुरंत अस्पताल जाएँ।",
      breathing: "आपातकाल! तुरंत मदद लें।",
      bleeding: "दबाव डालें और मदद लें।",
      unconscious: "आपात सेवा बुलाएँ।"
    }
  }
};

// ================= FUNCTIONS =================
function renderButtons(section, items){
  section.innerHTML = "";
  items.forEach(i=>{
    section.innerHTML += `<button onclick="showAdvice('${i[0]}')">${i[1]}</button>`;
  });
}

function buildUI(){
  subtitle.innerText = data[lang].subtitle;
  footerText.innerText = data[lang].footer;
  listenText.innerText = data[lang].listen;
  stopText.innerText = data[lang].stop;

  tabGeneral.innerText = data[lang].tabs[0];
  tabStomach.innerText = data[lang].tabs[1];
  tabHead.innerText = data[lang].tabs[2];
  tabEmergency.innerText = data[lang].tabs[3];

  renderButtons(general, data[lang].buttons.general);
  renderButtons(stomach, data[lang].buttons.stomach);
  renderButtons(head, data[lang].buttons.head);
  renderButtons(emergency, data[lang].buttons.emergency);
}

function showAdvice(key){
  lastText = data[lang].advice[key];
  result.innerText = lastText;
  result.classList.remove("hidden");

  if(["chestPain","breathing","bleeding","unconscious"].includes(key)){
    speak();
  }
}

function speak(){
  speechSynthesis.cancel();
  const msg = new SpeechSynthesisUtterance(lastText);
  msg.lang = lang === "hi" ? "hi-IN" : "en-US";
  speechSynthesis.speak(msg);
}

function showSection(sec){
  [general, stomach, head, emergency].forEach(s => s.classList.add("hidden"));
  sec.classList.remove("hidden");
}

// ================= EVENTS =================
languageSelect.onchange = () => {
  lang = languageSelect.value;
  buildUI();
};

listenBtn.onclick = speak;
stopBtn.onclick = () => speechSynthesis.cancel();

tabGeneral.onclick = () => showSection(general);
tabStomach.onclick = () => showSection(stomach);
tabHead.onclick = () => showSection(head);
tabEmergency.onclick = () => showSection(emergency);

// ================= FOOTER CONTACT FORM =================
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = contactForm.querySelectorAll("input, textarea");
    let formData = {};

    inputs.forEach(input => {
      formData[input.placeholder] = input.value.trim();
    });

    if (!formData["First Name"] || !formData["Mail"]) {
      alert("Please enter Name and Email");
      return;
    }

    let messages = JSON.parse(localStorage.getItem("contactMessages")) || [];
    messages.push({
      ...formData,
      time: new Date().toLocaleString()
    });

    localStorage.setItem("contactMessages", JSON.stringify(messages));

    alert("✅ Thank you! Your message has been sent.");
    contactForm.reset();
  });
}

// ================= INIT =================
buildUI();
showSection(general);