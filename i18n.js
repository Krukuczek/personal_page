// ===================== i18n =====================
const translations = {
  pl: {
    "nav.home": "Strona główna",
    "nav.about": "O mnie",
    "nav.skills": "Umiejętności",
    "hero.eyebrow": "// it_administrator.init()",
    "hero.role": "Administrator IT",
    "hero.resume": "CV",
    "hero.skills": "Umiejętności",
    "hero.photoTag": "miejsce na zdjęcie",
    "about.title": "O mnie",
    "about.p1": `
      <p>Zawodowo zajmuję się szeroko pojętą administracją IT – od użytkownika, przez aplikacje, po systemy i infrastrukturę. Lubię rozwiązywać problemy i szukać lepszych sposobów na robienie rzeczy. Automatyzacja, optymalizacja, "a może da się to zrobić inaczej?" – to mój naturalny tryb myślenia. Moje podstawowe pytania przy każdym zadaniu to: dlaczego? po co? jaki jest efekt? co można poprawić?</p>
      <p>Miałem okazję pracować w dużym środowisku – zarządzanie infrastrukturą, systemy MDM, wsparcie użytkowników i zespołu, problemy aplikacyjne i infrastrukturalne. Nauczyło mnie to patrzeć na IT całościowo, nie tylko przez pryzmat jednego ticketu czy jednego systemu. Poza codziennymi obowiązkami rozwijam się w kierunku pentestingu i śledzę trendy technologiczne, bo w IT stanie w miejscu po prostu nie wchodzi w grę.</p>
      <p>Poza ekranem – gram na skrzypcach, latam dronem, gram w planszówki, uprawiam sport, podróżuję. Lubię próbować nowych rzeczy i rozumieć jak działa świat – nieważne czy to nowa technologia, książka czy zupełnie nowa zajawka.</p>
    `,
    "skills.title": "Umiejętności",
    "skills.administrative": "Administracja",
    "skills.defensive": "Defensywne",
    "skills.offensive": "Ofensywne",
    "skills.endpoint": "Zarządzanie urządzeniami",
    "skills.creative": "Kreatywne",
    "skills.tools": "Narzędzia",
    "skills.networking": "Networking",
    "skills.excel": "Excel (zaawansowany)",
    "skills.servicedesk": "Service Desk",
  },
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "hero.eyebrow": "// it_administrator.init()",
    "hero.role": "IT Administrator",
    "hero.resume": "Resume",
    "hero.skills": "Skills",
    "hero.photoTag": "photo placeholder",
    "about.title": "About",
    "about.p1": `
      <p>Professionally, I deal with IT administration in a broad sense — from end users, through applications, to systems and infrastructure. I enjoy solving problems and finding better ways to do things. Automation, optimization, "maybe there's a better way?" — that's my natural way of thinking. My go-to questions for every task are: why? what for? what's the outcome? what can be improved?</p>
      <p>I've had the chance to work in a large-scale environment — managing infrastructure, MDM systems, user and team support, handling both application and infrastructure issues. It taught me to look at IT holistically, not just through the lens of a single ticket or system. Outside of my day-to-day work I'm developing my skills in pentesting and keeping up with tech trends — because standing still in IT simply isn't an option.</p>
      <p>Outside the screen — I play violin, fly drones, play board games, do sports, travel. I like trying new things and understanding how the world works — whether it's a new technology, a book, or a completely new hobby.</p>
    `,
    "skills.title": "Skills",
    "skills.administrative": "Administrative",
    "skills.defensive": "Defensive",
    "skills.offensive": "Offensive",
    "skills.endpoint": "Endpoint Management",
    "skills.creative": "Creative",
    "skills.tools": "Tools",
    "skills.networking": "Networking",
    "skills.excel": "Excel (advanced)",
    "skills.servicedesk": "Service Desk",
  }
};

const LANG_KEY = "site-lang";

function applyLanguage(lang) {
  const dict = translations[lang] || translations.pl;

  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-key-html]").forEach(el => {
    const key = el.getAttribute("data-key-html");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.documentElement.lang = lang;

  const codeEl = document.getElementById("langCode");
  const flagEl = document.getElementById("langFlag");
  if (lang === "pl") {
    codeEl.textContent = "PL";
    flagEl.textContent = "🇵🇱";
  } else {
    codeEl.textContent = "EN";
    flagEl.textContent = "🇬🇧";
  }

  localStorage.setItem(LANG_KEY, lang);
}

function initLanguage() {
  const saved = localStorage.getItem(LANG_KEY);
  const browserLang = navigator.language?.toLowerCase().startsWith("pl") ? "pl" : "en";
  const initial = saved || browserLang;
  applyLanguage(initial);

  const switchBtn = document.getElementById("langSwitch");
  switchBtn.addEventListener("click", () => {
    const current = document.documentElement.lang === "pl" ? "pl" : "en";
    applyLanguage(current === "pl" ? "en" : "pl");
  });
}

document.addEventListener("DOMContentLoaded", initLanguage);
