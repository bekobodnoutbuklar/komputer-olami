/* =========================================================
   Texnika Olami — asosiy skript
   ========================================================= */

/* ---------- 1. Ma'lumotlar ---------- */

const PC_PARTS = [
  {
    icon: "🧠",
    title: "Protsessor (CPU)",
    tag: "Miya",
    short: "Kompyuterning «miyasi» — barcha hisob-kitoblarni bajaradi.",
    desc: "Protsessor buyruqlarni qabul qiladi va bajaradi. Tezligi gigagers (GHz) bilan, yadrolar soni bilan o'lchanadi. Ko'p yadro bir vaqtda bir nechta vazifani bajarishga yordam beradi.",
    specs: [["Vazifasi", "Hisoblash"], ["Tezlik", "GHz (takts chastotasi)"], ["Yadrolar", "2 dan 24+ gacha"], ["Ishlab chiqaruvchilar", "Intel, AMD, Apple"]]
  },
  {
    icon: "🎮",
    title: "Videokarta (GPU)",
    tag: "Grafika",
    short: "O'yin, video va 3D grafikani chizadi.",
    desc: "GPU minglab kichik yadrolardan iborat va parallel hisoblashga moslashgan. Shuning uchun u o'yinlardagi tasvirlarni real vaqtda chizadi. Video montaj va sun'iy intellektda ham muhim.",
    specs: [["Vazifasi", "Grafika va parallel hisoblash"], ["Xotira", "GDDR6 / GDDR6X"], ["Muhim", "O'yin uchun kuchli GPU"], ["Ishlab chiqaruvchilar", "NVIDIA, AMD, Intel"]]
  },
  {
    icon: "⚡",
    title: "Operativ xotira (RAM)",
    tag: "Tezkor",
    short: "Vaqtinchalik ma'lumotlar saqlanadigan tez xotira.",
    desc: "RAM kompyuter o'chganda tozalanadi. Unda ochiq dasturlar va fayllar turadi. RAM qancha ko'p bo'lsa, shuncha ko'p dasturni bir vaqtda ishlatish mumkin.",
    specs: [["Vazifasi", "Vaqtinchalik saqlash"], ["Hajm", "8–64 GB"], ["Tur", "DDR4 / DDR5"], ["Tezlik", "3200–6400 MHz"]]
  },
  {
    icon: "💾",
    title: "Doimiy xotira (SSD/HDD)",
    tag: "Ombor",
    short: "Fayllar, dasturlar va operatsion tizim saqlanadi.",
    desc: "SSD — tez va jim, harakatlanuvchi qismi yo'q. HDD — arzon va katta hajmli, lekin sekinroq. Bugun tizim uchun albatta SSD tavsiya etiladi.",
    specs: [["Vazifasi", "Doimiy saqlash"], ["SSD tezligi", "500–7000 MB/s"], ["HDD tezligi", "100–200 MB/s"], ["Hajm", "256 GB – 4 TB"]]
  },
  {
    icon: "🔌",
    title: "Ona plata",
    tag: "Asos",
    short: "Barcha qismlarni bir-biriga bog'laydigan plata.",
    desc: "Ona plata (motherboard) protsessor, RAM, videokarta va xotirani ulaydi. U orqali ma'lumotlar almashinadi. Soket turi protsessorga mos bo'lishi shart.",
    specs: [["Vazifasi", "Ulash va aloqa"], ["Formatlar", "ATX, micro-ATX, mini-ITX"], ["Muhim", "Socket mosligi"], ["Portlar", "USB, HDMI, LAN"]]
  },
  {
    icon: "❄️",
    title: "Sovutish tizimi",
    tag: "Himoya",
    short: "Qizib ketishdan himoya qiladi.",
    desc: "Protsessor va videokarta ishlaganda qiziydi. Radiator, ventilyator yoki suyuq sovutish ularni sovuq tutadi. Haddan tashqari qizish tezlikni pasaytiradi.",
    specs: [["Vazifasi", "Haroratni nazorat qilish"], ["Turlari", "Havo, suyuq (AIO)"], ["Ideal harorat", "40–75 °C"], ["Muhim", "Changdan tozalash"]]
  }
];

const PHONE_PARTS = [
  {
    icon: "📱",
    title: "Displey",
    tag: "Ekran",
    short: "Tasvirni ko'rsatadigan asosiy qism.",
    desc: "AMOLED ekranlar yorqin rang beradi va kam quvvat sarflaydi. IPS ekranlar esa arzonroq. Yangilanish chastotasi (90 Hz, 120 Hz) animatsiyalarni silliq qiladi.",
    specs: [["Turlari", "AMOLED, IPS"], ["O'lcham", '6.1" – 6.8"'], ["Yangilanish", "60 / 90 / 120 Hz"], ["Yorqinlik", "400–2000 nit"]]
  },
  {
    icon: "🧠",
    title: "SoC (chip)",
    tag: "Kuch",
    short: "Protsessor, GPU va aloqa modullari bitta chipda.",
    desc: "SoC — System on Chip. Unda CPU, GPU, NPU (neyrochip), modem va xotira kontrolleri jamlangan. Bu joyni tejaydi va quvvatni kam sarflaydi.",
    specs: [["Tarkibi", "CPU + GPU + NPU + modem"], ["Yadrolar", "6–8 (big.LITTLE)"], ["Misol", "Snapdragon, Dimensity, A-series"], ["Jarayon", "3–7 nm"]]
  },
  {
    icon: "🔋",
    title: "Batareya",
    tag: "Quvvat",
    short: "Telefonni kun bo'yi ishlatish imkonini beradi.",
    desc: "Hajmi mA·soat (mAh) bilan o'lchanadi. Tez quvvatlash (fast charging) batareyani qisqa vaqtda to'ldiradi. 4500–6000 mAh — zamonaviy me'yor.",
    specs: [["Hajm", "4000–6000 mA·soat"], ["Tez quvvatlash", "18–120 W"], ["Tur", "Li-Po / Li-Ion"], ["Muhim", "80% dan oshirmaslik"]]
  },
  {
    icon: "📷",
    title: "Kamera",
    tag: "Optika",
    short: "Rasm va video yozib oladi.",
    desc: "Megapiksel (MP) — rasm o'lchami, lekin sifat faqat undan bog'liq emas. Matritsa kattaligi, optika va dasturiy ishlov (AI) ham muhim rol o'ynaydi.",
    specs: [["Asosiy", "12–200 MP"], ["Matritsa", "1/1.3\" – 1/2.8\""], ["Video", "4K 30/60 fps"], ["Muhim", "OIS stabilizatsiya"]]
  },
  {
    icon: "🧩",
    title: "Xotira (RAM/ROM)",
    tag: "Saqlash",
    short: "Dasturlar uchun operativ va fayllar uchun doimiy xotira.",
    desc: "RAM ochiq ilovalarni ushlab turadi, ROM esa rasmlar, videolar va dasturlarni saqlaydi. Telefonda ular odatda kengaytirilmaydi — tanlashda ehtiyot bo'ling.",
    specs: [["RAM", "6–16 GB"], ["ROM", "128 GB – 1 TB"], ["Tur", "LPDDR5, UFS 3.1/4.0"], ["Kengaytma", "Ba'zi modellarda microSD"]]
  },
  {
    icon: "📶",
    title: "Aloqa modullari",
    tag: "Bog'lanish",
    short: "5G, Wi-Fi, Bluetooth va GPS.",
    desc: "Modem orqali telefon internetga ulanadi. Wi-Fi uy va ofisda tez internet beradi, Bluetooth quloqchin va soatlar bilan bog'laydi, GPS esa joylashuvni aniqlaydi.",
    specs: [["Uyali aloqa", "4G LTE / 5G"], ["Wi-Fi", "Wi-Fi 5 / 6 / 6E"], ["Bluetooth", "5.0 – 5.4"], ["Navigatsiya", "GPS, GLONASS, Galileo"]]
  }
];

/* ---------- 2. Kartochkalarni chizish ---------- */

function renderCards(containerId, list) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = list.map((item, i) => `
    <article class="card reveal" tabindex="0" role="button"
             data-index="${i}" style="transition-delay:${Math.min(i * 60, 300)}ms">
      <span class="card__tag">${item.tag}</span>
      <div class="card__icon">${item.icon}</div>
      <h3 class="card__title">${item.title}</h3>
      <p class="card__desc">${item.short}</p>
      <span class="card__more">Batafsil <span aria-hidden="true">→</span></span>
    </article>
  `).join("");

  // Har bir kartochka uchun modal ochish
  container.querySelectorAll(".card").forEach(card => {
    const open = () => openModal(list[Number(card.dataset.index)]);
    card.addEventListener("click", open);
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
    });
  });
}

/* ---------- 3. Modal ---------- */

const modal = document.getElementById("modal");

function openModal(item) {
  document.getElementById("modalIcon").textContent = item.icon;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalDesc").textContent = item.desc;
  document.getElementById("modalSpecs").innerHTML = item.specs
    .map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`)
    .join("");

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.querySelector(".modal__close").focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

modal.addEventListener("click", e => {
  if (e.target.hasAttribute("data-close")) closeModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

/* ---------- 4. Mavzu (theme) ---------- */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeIcon.textContent = theme === "light" ? "☀️" : "🌙";
  try { localStorage.setItem("texnika-theme", theme); } catch (e) {}
}

let savedTheme = "dark";
try { savedTheme = localStorage.getItem("texnika-theme") || "dark"; } catch (e) {}
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
});

/* ---------- 5. Navigatsiya ---------- */

const nav = document.getElementById("nav");
const burger = document.getElementById("burger");
const header = document.getElementById("header");
const progress = document.getElementById("progress");
const navLinks = [...document.querySelectorAll(".nav__link")];
const sections = navLinks
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

burger.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  burger.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
});

navLinks.forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("is-open");
  burger.classList.remove("is-open");
  burger.setAttribute("aria-expanded", "false");
}));

function onScroll() {
  const y = window.scrollY;

  header.classList.toggle("is-scrolled", y > 10);
  toTop.classList.toggle("is-visible", y > 600);

  const height = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = height > 0 ? `${(y / height) * 100}%` : "0%";

  // Faol bo'limni aniqlash
  let current = sections[0];
  sections.forEach(sec => {
    if (y >= sec.offsetTop - 140) current = sec;
  });
  navLinks.forEach(link => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${current.id}`);
  });
}

window.addEventListener("scroll", onScroll, { passive: true });

/* Boshiga qaytish tugmasi */
const toTop = document.getElementById("toTop");
toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------- 6. Reveal animatsiyasi ---------- */

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });

function observeReveals() {
  document.querySelectorAll(".reveal:not(.is-visible)").forEach(el => revealObserver.observe(el));
}

/* ---------- 7. Raqamlar animatsiyasi ---------- */

function animateCounters() {
  document.querySelectorAll("[data-count]").forEach(el => {
    const target = Number(el.dataset.count);
    const duration = 1200;
    const start = performance.now();

    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

/* ---------- 8. Test (quiz) ---------- */

const QUESTIONS = [
  {
    q: "Kompyuterning «miyasi» deb qaysi qurilma hisoblanadi?",
    options: ["Videokarta", "Protsessor (CPU)", "Operativ xotira", "Quvvat bloki"],
    correct: 1
  },
  {
    q: "Qaysi xotira turi kompyuter o'chganda tozalanadi?",
    options: ["SSD", "HDD", "RAM", "Fleshka"],
    correct: 2
  },
  {
    q: "Smartfondagi SoC qisqartmasi nimani anglatadi?",
    options: ["System on Chip", "Speed of Connection", "Storage on Card", "Screen of Colors"],
    correct: 0
  },
  {
    q: "Batareya hajmi qanday birlikda o'lchanadi?",
    options: ["Gerts (Hz)", "Vatt (W)", "mA·soat (mAh)", "Megapiksel (MP)"],
    correct: 2
  },
  {
    q: "Telefon ekranlarida eng ko'p ishlatiladigan zamonaviy texnologiya?",
    options: ["CRT", "Plazma", "AMOLED", "Lazer"],
    correct: 2
  },
  {
    q: "Kompyuterda o'yin grafikasini asosan qaysi qurilma chizadi?",
    options: ["CPU", "GPU (videokarta)", "RAM", "Ona plata"],
    correct: 1
  },
  {
    q: "Nima uchun kompyuterga sovutish tizimi kerak?",
    options: ["Ovoz chiqarish uchun", "Qizib ketishning oldini olish uchun", "Internet tezlashishi uchun", "Xotirani ko'paytirish uchun"],
    correct: 1
  },
  {
    q: "Qaysi xotira turi eng tez ishlaydi?",
    options: ["HDD", "CD disk", "SSD", "Fleshka"],
    correct: 2
  }
];

const quiz = {
  index: 0,
  score: 0,
  answered: false
};

const elCounter = document.getElementById("quizCounter");
const elBar = document.getElementById("quizBar");
const elQuestion = document.getElementById("quizQuestion");
const elOptions = document.getElementById("quizOptions");
const elFeedback = document.getElementById("quizFeedback");
const elNext = document.getElementById("quizNext");
const elQuiz = document.getElementById("quiz");
const elResult = document.getElementById("quizResult");

const LETTERS = ["A", "B", "C", "D"];

function loadQuestion() {
  const item = QUESTIONS[quiz.index];
  quiz.answered = false;

  elCounter.textContent = `Savol ${quiz.index + 1} / ${QUESTIONS.length}`;
  elBar.style.width = `${(quiz.index / QUESTIONS.length) * 100}%`;
  elQuestion.textContent = item.q;
  elFeedback.textContent = "";
  elFeedback.className = "quiz__feedback";
  elNext.disabled = true;
  elNext.textContent = quiz.index === QUESTIONS.length - 1 ? "Natijani ko'rish →" : "Keyingi savol →";

  elOptions.innerHTML = item.options.map((opt, i) => `
    <button class="option" data-i="${i}">
      <span class="option__letter">${LETTERS[i]}</span>
      <span>${opt}</span>
    </button>
  `).join("");

  elOptions.querySelectorAll(".option").forEach(btn => {
    btn.addEventListener("click", () => answer(Number(btn.dataset.i), btn));
  });
}

function answer(choice, btn) {
  if (quiz.answered) return;
  quiz.answered = true;

  const correct = QUESTIONS[quiz.index].correct;
  const buttons = [...elOptions.querySelectorAll(".option")];

  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === correct) b.classList.add("is-correct");
  });

  if (choice === correct) {
    quiz.score++;
    elFeedback.textContent = "✅ To'g'ri javob!";
    elFeedback.classList.add("ok");
  } else {
    btn.classList.add("is-wrong");
    elFeedback.textContent = `❌ Xato. To'g'ri javob: ${LETTERS[correct]}) ${QUESTIONS[quiz.index].options[correct]}`;
    elFeedback.classList.add("err");
  }

  elNext.disabled = false;
  elBar.style.width = `${((quiz.index + 1) / QUESTIONS.length) * 100}%`;
}

function nextQuestion() {
  if (!quiz.answered) return;

  if (quiz.index < QUESTIONS.length - 1) {
    quiz.index++;
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  elQuiz.hidden = true;
  elResult.hidden = false;

  const total = QUESTIONS.length;
  const s = quiz.score;
  const pct = s / total;

  let emoji = "📚", title = "Yaxshi boshlanish!", text = "Mavzuni yana bir bor o'qib chiqing — keyingi safar albatta yaxshiroq bo'ladi.";
  if (pct === 1) {
    emoji = "🏆"; title = "Mukammal natija!";
    text = "Siz texnika bo'yicha haqiqiy bilimdonsiz. Barcha savollarga to'g'ri javob berdingiz!";
  } else if (pct >= 0.75) {
    emoji = "🎉"; title = "Ajoyib natija!";
    text = "Bilimingiz juda yaxshi. Bir-ikki mavzuni takrorlasangiz, mukammal bo'ladi.";
  } else if (pct >= 0.5) {
    emoji = "👍"; title = "Yaxshi!";
    text = "Asoslarni bilasiz. Ba'zi mavzularni (xotira, SoC) yana ko'rib chiqing.";
  }

  document.getElementById("resultEmoji").textContent = emoji;
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultText").textContent = text;
  document.getElementById("resultScore").textContent = s;
  elResult.scrollIntoView({ behavior: "smooth", block: "center" });
}

function restartQuiz() {
  quiz.index = 0;
  quiz.score = 0;
  quiz.answered = false;
  elResult.hidden = true;
  elQuiz.hidden = false;
  loadQuestion();
}

elNext.addEventListener("click", nextQuestion);
document.getElementById("quizRestart").addEventListener("click", restartQuiz);

/* ---------- 9. Ishga tushirish ---------- */

renderCards("pcCards", PC_PARTS);
renderCards("phoneCards", PHONE_PARTS);

observeReveals();
onScroll();
loadQuestion();

document.getElementById("year").textContent = new Date().getFullYear();

// Hero statistikasi ko'ringanda ishga tushadi
const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounters();
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector(".hero__stats");
if (statsEl) statsObserver.observe(statsEl);
