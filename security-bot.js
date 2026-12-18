// AlarmLock Total Security NZ (v18) — "Locky" Interactive Security Chatbot
// Rename the mascot or change its greeting easily via BOT_CONFIG below.

(function () {
  const BOT_CONFIG = {
    name: "Locky",
    subtitle: "AlarmLock Virtual Security Helper",
    avatarSrc: "assets/locky-mascot.svg",
    welcome:
      "Kia ora! I'm <strong>Locky</strong>, AlarmLock's security helper. Ask me about lockouts, digital locks (like the Yale 3109), DSC/Paradox alarms, Provision-ISR/Uniview CCTV, car keys, PSPLA licensing, or booking a technician!"
  };

  const QUICK_CHIPS = [
    { label: "Emergency Lockout", q: "lockout" },
    { label: "Yale 3109", q: "yale 3109" },
    { label: "Alarms & CCTV", q: "alarms cctv" },
    { label: "Car Keys & Remotes", q: "car key remote" },
    { label: "PSPLA & NZC Level 4", q: "pspla qualification" },
    { label: "Book Technician", q: "book" }
  ];

  function safe(text) {
    return String(text || "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[c]));
  }

  function getReply(rawInput) {
    const q = rawInput.toLowerCase();

    if (/lockout|locked out|emergency|urgent|broken key/.test(q)) {
      return `For urgent lockouts or broken keys in Auckland, call us right away:<br>
        &bull; Freephone: <a href="tel:0800420420">0800 420 420</a><br>
        &bull; Direct Mobile: <a href="tel:021946115">021 946 115</a><br>
        Our mobile locksmith covers East Tamaki, Papakura, and Greater Auckland.`;
    }
    if (/yale|3109|digital|smart lock|pin|rfid|keypad/.test(q)) {
      return `Our best-seller is the <strong>Yale 3109 Digital Mortice Lock</strong> ($549 supply / +$220 install) — stores up to 30 PINs &amp; 40 RFID tags with voice guide &amp; key override. We also fit smart deadbolts and mechanical commercial code locks. <a href="products.html?cat=digital">Browse digital locks &rarr;</a>`;
    }
    if (/alarm|dsc|paradox|cctv|camera|provision|uniview|jesse|jb electronics/.test(q)) {
      return `We supply and service trade-grade systems from NZ wholesalers (<strong>SWL</strong> &amp; <strong>TSS</strong>):<br>
        &bull; <strong>Alarms:</strong> DSC PowerSeries Neo (HS2016) &amp; Paradox systems<br>
        &bull; <strong>CCTV:</strong> Provision-ISR &amp; Uniview 4MP IP NVR kits<br>
        For burglar alarms &amp; CCTV enquiries, contact <strong>Jesse at JB Electronics</strong> on <a href="tel:0274977208">027 4977 208</a> or <a href="products.html?cat=alarms">view alarm kits &rarr;</a>`;
    }
    if (/car|auto|transponder|ignition|remote|garage|battery|cr2032/.test(q)) {
      return `We cut and program transponder chip car keys ($185 starting guide price), replace garage &amp; gate remotes ($68 — Merlin, Dominator, B&amp;D, ATA, Nice, FAAC), and fit lithium key batteries ($14.50 2-pack). <a href="products.html?cat=remotes">See remotes &amp; keys &rarr;</a>`;
    }
    if (/gate|sliding|motor|automatic/.test(q)) {
      return `Our <strong>Automated Sliding Gate Motor Kit (600kg)</strong> is $890 supply / +$450 install, complete with 2 remotes, safety photocells, and manual override. <a href="products.html?cat=gates">View gate automation &rarr;</a>`;
    }
    if (/pspla|licence|license|coa|cert|level 4|nzqa|qualification|compliant|compliance/.test(q)) {
      return `Under New Zealand's PSP&amp;PI Act, security technicians and consultants are licensed by the <strong>Private Security Personnel Licensing Authority (PSPLA)</strong> — searchable on the Ministry of Justice public register. We also highlight the <strong>New Zealand Certificate in Electronic Security (Level 4)</strong> industry benchmark. <a href="about.html#compliance">Read compliance &amp; standards &rarr;</a>`;
    }
    if (/hour|open|address|where|east tamaki|papakura|ormiston|map|workshop/.test(q)) {
      return `<strong>AlarmLock Workshop:</strong> Unit 3, 19 Ormiston Road, East Tamaki, Auckland (Mon&ndash;Fri by appointment).<br>
        Mobile coverage includes East Tamaki, Papakura &amp; Auckland-wide.<br>
        Phone: <a href="tel:092996007">(09) 299 6007</a> or <a href="tel:0800420420">0800 420 420</a>.`;
    }
    if (/book|quote|price|cost|email|contact|appointment/.test(q)) {
      return `You can book online via our <a href="contact.html">Contact &amp; Booking Form</a>, email <a href="mailto:info@alarmlock.co.nz">info@alarmlock.co.nz</a>, or call <a href="tel:0800420420">0800 420 420</a>. Need a quick parts list? Add products to your Cart on <a href="products.html">Products</a> to email a quote summary.`;
    }
    return `I can help with locksmithing, <strong>Yale 3109</strong> digital locks, <strong>DSC/Paradox</strong> alarms, <strong>Provision-ISR/Uniview</strong> CCTV, car keys, gate motors, or <strong>PSPLA</strong> compliance.<br>
      Or speak with the team directly on <a href="tel:0800420420">0800 420 420</a> / <a href="tel:021946115">021 946 115</a>.`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const widget = `
      <button type="button" class="locky-launcher" id="lockyLauncher" aria-label="Chat with ${BOT_CONFIG.name}">
        <span class="locky-avatar"><img src="${BOT_CONFIG.avatarSrc}" alt="${BOT_CONFIG.name}" width="38" height="38" /></span>
        <span class="locky-label">
          <strong>Ask ${BOT_CONFIG.name}</strong>
          <small>Security Helper &bull; Online</small>
        </span>
      </button>
      <section class="locky-panel" id="lockyPanel" aria-label="${BOT_CONFIG.name} Security Chat">
        <div class="locky-head">
          <div class="locky-head-left">
            <img src="${BOT_CONFIG.avatarSrc}" alt="${BOT_CONFIG.name}" />
            <div>
              <strong>${BOT_CONFIG.name}</strong>
              <small>${BOT_CONFIG.subtitle}</small>
            </div>
          </div>
          <button type="button" class="close-btn" id="lockyClose" aria-label="Close Chat">&times;</button>
        </div>
        <div class="locky-messages" id="lockyMessages">
          <div class="bot-msg">${BOT_CONFIG.welcome}</div>
        </div>
        <div class="locky-chips" id="lockyChips">
          ${QUICK_CHIPS.map((c) => `<button type="button" class="locky-chip" data-q="${safe(c.q)}">${safe(c.label)}</button>`).join("")}
        </div>
        <form class="locky-form" id="lockyForm">
          <input type="text" id="lockyInput" placeholder="Ask about locks, alarms, CCTV..." autocomplete="off" />
          <button type="submit" class="locky-send">Send</button>
        </form>
      </section>
    `;
    document.body.insertAdjacentHTML("beforeend", widget);

    const launcher = document.getElementById("lockyLauncher");
    const panel = document.getElementById("lockyPanel");
    const closeBtn = document.getElementById("lockyClose");
    const messages = document.getElementById("lockyMessages");
    const form = document.getElementById("lockyForm");
    const input = document.getElementById("lockyInput");

    const toggleChat = () => {
      panel.classList.toggle("open");
      if (panel.classList.contains("open")) input.focus();
    };
    launcher.addEventListener("click", toggleChat);
    closeBtn.addEventListener("click", toggleChat);

    function appendMessage(html, cls) {
      const div = document.createElement("div");
      div.className = cls;
      div.innerHTML = html;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    function sendUserQuery(text) {
      const trimmed = text.trim();
      if (!trimmed) return;
      appendMessage(safe(trimmed), "user-msg");
      setTimeout(() => {
        appendMessage(getReply(trimmed), "bot-msg");
      }, 180);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      sendUserQuery(input.value);
      input.value = "";
    });

    document.getElementById("lockyChips").querySelectorAll(".locky-chip").forEach((chip) => {
      chip.addEventListener("click", () => sendUserQuery(chip.textContent));
    });
  });
})();
