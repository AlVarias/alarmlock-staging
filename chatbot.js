// AlarmLock NZ — "Locky" Cartoon Security Assistant Chatbot
(function () {
  if (document.getElementById("lockyLauncher")) return;

  const STORE_KEY = "alarmlock_locky_chat_v21";
  const QUICK_CHIPS = [
    "Emergency Lockout",
    "DSC & Paradox Alarms",
    "Provision CCTV Quote",
    "Digital Smart Locks",
    "Gate Motors & Remotes",
    "Car Keys",
    "Location & Hours"
  ];

  const WELCOME = "Kia ora! I'm <strong>Locky</strong>, AlarmLock's security helper. Ask me about lockouts, digital locks, DSC &amp; Paradox alarms, Provision-ISR CCTV, automatic gates, car keys, or bookings!";

  let history = [];
  try { history = JSON.parse(sessionStorage.getItem(STORE_KEY)) || []; } catch (e) { history = []; }

  function saveHistory() {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify(history.slice(-30))); } catch (e) {}
  }

  function getReply(raw) {
    const q = raw.toLowerCase();
    if (/lockout|locked out|urgent|emergency|stuck|broken key/.test(q)) {
      return "For urgent lockouts or broken keys, call us straight away on <a href='tel:0800420420'>0800 420 420</a> or mobile <a href='tel:021946115'>021 946 115</a>. Our mobile locksmith fleet covers East Tamaki, Papakura &amp; Greater Auckland.";
    }
    if (/alarm|dsc|paradox|arrowhead|hs2016|trouble|beep|battery|bypass|siren/.test(q)) {
      return "We install, service, and troubleshoot <strong>DSC</strong> (Classic &amp; PowerSeries Neo HS2016), <strong>Paradox</strong> (Spectra, Magellan &amp; EVO), and <strong>Arrowhead</strong> alarm panels. If your keypad is beeping or showing a trouble/battery fault, book a technician on <a href='contact.html?service=Alarm%20Service%20%2F%20Install'>Contact Us</a> or call <a href='tel:0800420420'>0800 420 420</a>.";
    }
    if (/cctv|camera|provision|nvr|dvr|recorder|4k/.test(q)) {
      return "We supply and install <strong>Provision-ISR</strong> 4K IP CCTV kits and smart turret/dome cameras with mobile phone viewing and zero monthly fees. Check out our CCTV packages in <a href='products.html#cctv'>Products</a> or ask for an onsite quote via <a href='contact.html?service=CCTV%20Quote'>Contact Us</a>.";
    }
    if (/yale|3109|digital|smart lock|pin|keypad|rfid|keyless/.test(q)) {
      return "Our best-selling smart lock is the <strong>Yale 3109 Digital Mortice Lock</strong> ($549 supply / +$220 installed est.), alongside touchscreen deadbolts and heavy-duty mechanical code locks. Browse them in <a href='products.html#digital'>Products</a>.";
    }
    if (/gate|sliding|swing|motor|remote|merlin|b&d|dominator|faac|batter|cr2032/.test(q)) {
      return "We install and repair <strong>automatic sliding &amp; swing gate motors</strong> (including 600kg kits), code replacement garage &amp; gate remotes, and fit fresh CR2032/27A batteries in East Tamaki. View kits on <a href='products.html#gates'>Products</a> or call <a href='tel:0800420420'>0800 420 420</a>.";
    }
    if (/car key|auto|transponder|fob|immobiliser|vehicle|spare key/.test(q)) {
      return "We cut and program <strong>automotive transponder &amp; remote car keys</strong> for most Japanese, European &amp; Australasian vehicles. Just have your Make, Model &amp; Year ready when calling <a href='tel:0800420420'>0800 420 420</a> or submit via <a href='contact.html?service=Automotive%20Car%20Key'>Contact Us</a>.";
    }
    if (/rekey|master key|cylinder|deadbolt|locksmith|cut key|key cutting/.test(q)) {
      return "We handle residential &amp; commercial rekeying, insurance-spec deadbolts, restricted master key hierarchies, and precision key cutting at our East Tamaki workshop or onsite. See hardware in <a href='products.html#locks'>Products</a>.";
    }
    if (/pspla|licen|cert|qualif|level 4|experience|about|trust|review/.test(q)) {
      return "AlarmLock Ltd brings <strong>25+ years</strong> of Auckland security experience with <strong>PSPLA-licensed</strong> operations and technicians holding the <strong>New Zealand Certificate in Electronic Security (Level 4)</strong>. Read more on <a href='about.html'>About Us</a>.";
    }
    if (/hour|open|address|where|location|east tamaki|ormiston|map|papakura|area/.test(q)) {
      return "Find us at <strong>Unit 3, 19 Ormiston Road, East Tamaki, Auckland 2016</strong> (Mon–Fri by appointment). Mobile technicians service East Tamaki, Botany, Howick, Flat Bush, Manukau, Papakura, Takanini, Mt Wellington &amp; Greater Auckland. See <a href='contact.html'>Contact Us</a> for the map.";
    }
    if (/price|cost|quote|how much|gst|install|book/.test(q)) {
      return "Supply-only and installed NZD guide pricing is shown on our <a href='products.html'>Products</a> page (indicative incl. GST). For an exact written quote or onsite assessment, send an enquiry on <a href='contact.html'>Contact Us</a> or call <a href='tel:0800420420'>0800 420 420</a>.";
    }
    if (/hi|hello|kia ora|hey|thanks|thank you/.test(q)) {
      return "Kia ora! Happy to help keep your home, vehicle, or business secure. Tap one of the quick topics below or call <a href='tel:0800420420'>0800 420 420</a> anytime during business hours.";
    }
    return "Good question! Our locksmith and security technicians can give you an exact answer. Call <a href='tel:0800420420'>0800 420 420</a>, email <a href='mailto:info@alarmlock.co.nz'>info@alarmlock.co.nz</a>, or send a quick message on <a href='contact.html'>Contact Us</a>.";
  }

  const html = `
    <button type="button" class="locky-launcher" id="lockyLauncher" aria-label="Chat with Locky security assistant">
      <span class="locky-dot" aria-hidden="true"></span>
      <img src="images/locky-avatar.svg" alt="Locky mascot" />
      <span class="label">Ask Locky</span>
    </button>
    <section class="locky-window" id="lockyWindow" aria-label="Locky Chat Assistant">
      <div class="locky-head">
        <img src="images/locky-avatar.svg" alt="Locky" />
        <div class="locky-head-info">
          <strong>Locky — AlarmLock Helper</strong>
          <small>Online &bull; Auckland Security Guide</small>
        </div>
        <button type="button" class="locky-close" id="lockyClose" aria-label="Close chat">&times;</button>
      </div>
      <div class="locky-messages" id="lockyMessages"></div>
      <div class="locky-chips" id="lockyChips">
        ${QUICK_CHIPS.map(c => `<button type="button" class="lchip" data-chip="${c}">${c}</button>`).join("")}
      </div>
      <form class="locky-input-row" id="lockyForm">
        <input type="text" id="lockyInput" placeholder="Ask about locks, alarms, CCTV..." autocomplete="off" aria-label="Message Locky" />
        <button type="submit">Send</button>
      </form>
    </section>
  `;
  document.body.insertAdjacentHTML("beforeend", html);

  const launcher = document.getElementById("lockyLauncher");
  const win = document.getElementById("lockyWindow");
  const closeBtn = document.getElementById("lockyClose");
  const messagesEl = document.getElementById("lockyMessages");
  const form = document.getElementById("lockyForm");
  const input = document.getElementById("lockyInput");

  function appendMsg(role, htmlContent, skipSave) {
    const div = document.createElement("div");
    div.className = `lmsg ${role}`;
    div.innerHTML = htmlContent;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    if (!skipSave) {
      history.push({ role, html: htmlContent });
      saveHistory();
    }
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, ch => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[ch]));
  }

  function handleSend(text) {
    const clean = text.trim();
    if (!clean) return;
    appendMsg("user", escapeHtml(clean));
    const reply = getReply(clean);
    setTimeout(() => appendMsg("bot", reply), 260);
  }

  if (history.length === 0) {
    appendMsg("bot", WELCOME);
  } else {
    history.forEach(m => appendMsg(m.role, m.html, true));
  }

  launcher.addEventListener("click", () => {
    win.classList.toggle("open");
    if (win.classList.contains("open")) input.focus();
  });
  closeBtn.addEventListener("click", () => win.classList.remove("open"));

  form.addEventListener("submit", e => {
    e.preventDefault();
    handleSend(input.value);
    input.value = "";
  });

  document.getElementById("lockyChips").addEventListener("click", e => {
    const btn = e.target.closest(".lchip");
    if (btn) handleSend(btn.getAttribute("data-chip"));
  });
})();
