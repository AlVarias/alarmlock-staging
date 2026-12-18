// Locky — AlarmLock Interactive Cartoon Security Assistant
(function () {
  if (document.body && document.body.dataset.noBot === "true") return;

  const knowledge = [
    {
      keys: ["lockout", "locked out", "emergency", "urgent", "stuck", "broken key"],
      reply: "Locked out or urgent issue? Call us right now for fast Auckland mobile dispatch:<br><br>📞 <strong>Freephone:</strong> <a href='tel:0800420420'>0800 420 420</a><br>📱 <strong>Direct Mobile:</strong> <a href='tel:021946115'>021 946 115</a>"
    },
    {
      keys: ["yale", "digital", "smart lock", "pin", "code lock", "keypad", "keyless"],
      reply: "Our best-seller is the <strong>Yale 3109 Digital Mortice Lock</strong> — <strong>$549.00 Supply Only</strong> or <strong>$769.00 Supply + Auckland Install</strong> (PIN, RFID tag, voice guide &amp; key override). We also stock Smart Touchpad Deadbolts ($389) and battery-free mechanical code locks ($325).<br><br><a href='products.html'>Browse Digital Locks &rarr;</a>"
    },
    {
      keys: ["alarm", "dsc", "paradox", "arrowhead", "risco", "cctv", "camera", "provision", "hikvision", "uniview", "jesse", "jb"],
      reply: "We supply trade-grade <strong>DSC, Paradox, Arrowhead, Provision-ISR, Hikvision &amp; Uniview</strong> kits. For burglar alarm installations, servicing, and CCTV cameras, contact <strong>Jesse at JB Electronics</strong> directly on <a href='tel:0274977208'>027 4977 208</a>.<br><br><a href='products.html'>View Alarms &amp; CCTV &rarr;</a>"
    },
    {
      keys: ["knob", "handle", "lever", "deadbolt", "rekey", "cylinder", "master key", "patio", "window"],
      reply: "We fit and rekey <strong>deadbolts ($115+), entrance lever handles ($129+), door knobs ($69+), patio bolts ($54+)</strong>, and restricted master key systems across Auckland! We can key multiple locks alike so one key fits all.<br><br><a href='contact.html?service=Locksmithing%20%26%20Rekeying'>Book Rekeying / Quote &rarr;</a>"
    },
    {
      keys: ["car", "auto", "transponder", "ignition", "fob", "vehicle", "lost key"],
      reply: "Need a spare or replacement car key? We cut and program <strong>transponder &amp; remote car keys from $185</strong> for most Japanese, European &amp; Australasian vehicles. Just let us know your <strong>Make, Model &amp; Year</strong>!<br><br><a href='contact.html?service=Key%20Cutting%20%26%20Automotive%20Keys'>Request Car Key Quote &rarr;</a>"
    },
    {
      keys: ["gate", "bft", "motor", "remote", "garage", "battery", "cr2032", "merlin", "dominator"],
      reply: "We handle <strong>600kg Sliding Gate Kits ($890)</strong>, heavy-duty <strong>BFT 24V Gate Operators ($1,295)</strong>, rolling-code remotes ($68 — Merlin, Dominator, B&amp;D, ATA, Nice, FAAC, BFT), and fresh lithium batteries ($14.50).<br><br><a href='products.html'>See Gates &amp; Remotes &rarr;</a>"
    },
    {
      keys: ["hour", "open", "address", "where", "location", "east tamaki", "ormiston", "papakura", "map", "visit"],
      reply: "📍 <strong>Workshop:</strong> Unit 3, 19 Ormiston Road, East Tamaki, Auckland 2016<br>🕒 <strong>Hours:</strong> Monday – Friday (By Appointment)<br>🚐 Mobile locksmith coverage across East Tamaki, Papakura &amp; Greater Auckland.<br><br><a href='contact.html'>Open Map &amp; Book &rarr;</a>"
    },
    {
      keys: ["pspla", "licence", "license", "qualified", "cert", "review", "google", "trust", "about"],
      reply: "AlarmLock Ltd has <strong>25+ years</strong> serving Auckland! Check our <strong>About Us</strong> page for our <strong>PSPLA security licensing statement</strong>, <strong>NZ Certificate in Electronic Security (Level 4)</strong>, and 5-star Google Reviews.<br><br><a href='about.html'>Visit About Us &rarr;</a>"
    },
    {
      keys: ["price", "cost", "quote", "how much"],
      reply: "Prices start at <strong>$14.50</strong> for remote batteries, <strong>$68</strong> for gate remotes, <strong>$69</strong> for door knobs, <strong>$115</strong> for deadbolts, and <strong>$549</strong> for the Yale 3109 digital lock. Call <a href='tel:0800420420'>0800 420 420</a> for a free tailored quote!"
    },
    {
      keys: ["hi", "hello", "hey", "gday", "kia ora"],
      reply: "Kia ora! I'm <strong>Locky</strong>, AlarmLock's friendly security assistant! How can I help protect your home, business, gate, or car today?"
    }
  ];

  const chips = [
    { label: "Locked Out!", query: "I am locked out" },
    { label: "Yale 3109 Price", query: "Yale 3109 digital lock price" },
    { label: "Alarms & CCTV", query: "DSC Paradox Provision CCTV" },
    { label: "Car Keys", query: "Transponder car key" },
    { label: "Gate Automation", query: "BFT gate motor remote" },
    { label: "Address & Hours", query: "Workshop address hours" }
  ];

  const launcher = document.createElement("button");
  launcher.id = "lockyLauncher";
  launcher.type = "button";
  launcher.setAttribute("aria-label", "Chat with Locky security assistant");
  launcher.innerHTML = `<img src="images/locky-avatar.png" alt="Locky mascot" /><span class="locky-label">Ask Locky <span class="locky-pulse"></span></span>`;

  const win = document.createElement("div");
  win.id = "lockyWindow";
  win.setAttribute("role", "dialog");
  win.setAttribute("aria-label", "Locky Security Assistant");
  win.innerHTML = `
    <div class="locky-head">
      <div class="locky-head-left">
        <img src="images/locky-avatar.png" alt="Locky" />
        <div>
          <h4>Locky — AlarmLock Bot</h4>
          <small>Online &bull; 0800 420 420</small>
        </div>
      </div>
      <button type="button" class="close-btn" id="lockyClose" aria-label="Close chat">&times;</button>
    </div>
    <div class="locky-messages" id="lockyMsgs">
      <div class="locky-msg bot">Kia ora! I'm <strong>Locky</strong> 👋 Ask me about <strong>digital locks, rekeying, car keys, gates, DSC/Paradox alarms, CCTV</strong>, or tap a button below!</div>
    </div>
    <div class="locky-chips" id="lockyChips"></div>
    <form class="locky-form" id="lockyForm">
      <input type="text" id="lockyInput" placeholder="Ask about locks, alarms, keys..." autocomplete="off" />
      <button type="submit">Send</button>
    </form>
  `;

  document.body.appendChild(launcher);
  document.body.appendChild(win);

  const msgs = win.querySelector("#lockyMsgs");
  const chipBar = win.querySelector("#lockyChips");
  const input = win.querySelector("#lockyInput");

  function addMsg(html, sender) {
    const div = document.createElement("div");
    div.className = "locky-msg " + sender;
    div.innerHTML = html;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function respond(query) {
    const q = query.toLowerCase();
    for (const item of knowledge) {
      if (item.keys.some((k) => q.includes(k))) {
        setTimeout(() => addMsg(item.reply, "bot"), 220);
        return;
      }
    }
    setTimeout(() => addMsg(
      "Great question! For fast advice or a free quote, give our East Tamaki team a ring on <a href='tel:0800420420'>0800 420 420</a> or mobile <a href='tel:021946115'>021 946 115</a> — or email <a href='mailto:info@alarmlock.co.nz'>info@alarmlock.co.nz</a>.",
      "bot"
    ), 240);
  }

  chips.forEach((c) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "locky-chip";
    btn.textContent = c.label;
    btn.addEventListener("click", () => {
      addMsg(escapeHtml(c.query), "user");
      respond(c.query);
    });
    chipBar.appendChild(btn);
  });

  launcher.addEventListener("click", () => {
    win.classList.toggle("open");
    if (win.classList.contains("open")) input.focus();
  });
  win.querySelector("#lockyClose").addEventListener("click", () => win.classList.remove("open"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && win.classList.contains("open")) win.classList.remove("open");
  });
  win.querySelector("#lockyForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) return;
    addMsg(escapeHtml(val), "user");
    input.value = "";
    respond(val);
  });
})();
