/* AlarmLock Security Facts & Assistant Bot */
(function () {
  const SECURITY_KB = [
    {
      keywords: ["pspla", "licence", "license", "licensing", "certificate", "coa", "regulated", "legal", "law"],
      title: "PSPLA Licensing & Compliance",
      answer: "In New Zealand, private security work is regulated under the Private Security Personnel and Private Investigation Act and overseen by the Private Security Personnel Licensing Authority (PSPLA). Licensed operators and security personnel hold appropriate PSPLA licences or Certificates of Approval (COA) for their approved classes of work."
    },
    {
      keywords: ["deadbolt", "deadbolts", "bolt", "door lock", "exterior door", "solid core", "strike"],
      title: "Exterior Door Deadbolts & Strike Plates",
      answer: "Exterior doors—especially solid-core front, back, and garage-entry doors—should be fitted with a quality deadbolt (ideally with a long bolt throw and reinforced strike plate) alongside a latch lock. Always rekey or replace locks when moving into a new home or when keys are lost."
    },
    {
      keywords: ["rekey", "rekeying", "new home", "moved", "tenant", "lost key", "stolen key"],
      title: "When to Rekey Locks",
      answer: "Rekeying changes the internal pin configuration of an existing lock cylinder so old keys no longer work, while letting you keep working keys or establish a unified key setup. It is strongly recommended whenever you move into a new property, change tenants, or suspect a key is missing."
    },
    {
      keywords: ["master key", "restricted", "key control", "commercial", "office", "business"],
      title: "Master Keying & Restricted Key Profiles",
      answer: "A master key system gives specific staff or managers access to designated doors while a master key opens the required set of doors. Restricted key profiles help prevent unauthorized key duplication by requiring authorized signature or verification for extra keys."
    },
    {
      keywords: ["digital lock", "smart lock", "pin", "rfid", "tag", "keyless", "yale", "3109", "auto lock"],
      title: "Digital & Smart Door Locks",
      answer: "Digital locks allow entry via PIN codes, RFID key tags/cards, or supported smart features, often with mechanical key override and auto-lock options. Change default codes immediately upon installation, avoid easy-to-guess PINs, and replace batteries before low-battery warnings become critical."
    },
    {
      keywords: ["transponder", "car key", "automotive", "immobiliser", "key cutting", "cut to code", "blank"],
      title: "Car Keys & Transponder Immobilisers",
      answer: "Many modern vehicles use an immobiliser transponder chip inside the key head that must be paired to the vehicle so the engine starts, even if the blade is cut accurately. Having a working spare key and fresh key fob battery helps prevent stressful lockouts or no-start situations."
    },
    {
      keywords: ["gate", "garage", "remote", "motor", "photocell", "safety beam", "rolling code", "battery"],
      title: "Garage Doors, Gate Automation & Remotes",
      answer: "Automated gates and garage doors benefit from regular servicing, working safety sensors/beams, and rolling-code remotes. If a remote loses range or stops responding, test or replace the coin/lithium cell first and verify the opener receiver."
    },
    {
      keywords: ["alarm", "cctv", "camera", "sensor", "motion", "burglary", "jesse", "jb electronics", "027 4977 208"],
      title: "Alarms, Sensors & Security Cameras",
      answer: "Layered security combines physical door/window hardware, perimeter lighting or cameras, and intruder alarm detection. For burglar alarm and CCTV camera enquiries, you can also contact Jesse at JB Electronics directly on 027 4977 208."
    },
    {
      keywords: ["hours", "address", "location", "east tamaki", "ormiston", "papakura", "auckland", "phone", "0800", "021"],
      title: "Workshop, Hours & Contact Details",
      answer: "AlarmLock Ltd is based at Unit 3, 19 Ormiston Road, East Tamaki, Auckland (open Monday to Friday by appointment, with mobile locksmith coverage across Auckland including Papakura). Call Freephone 0800 420 420, Locksmith Mobile 021 946 115, or email info@alarmlock.co.nz."
    },
    {
      keywords: ["checklist", "security tips", "burglary", "window", "sliding door", "ranch slider"],
      title: "Practical Property Security Tips",
      answer: "Key practical steps include securing sliding doors and ground-floor windows, fitting quality deadbolts on exterior doors, keeping entryways well-lit, not hiding spare keys in obvious spots, and testing alarm/lock hardware regularly."
    }
  ];

  function findAnswer(queryText) {
    const q = (queryText || "").toLowerCase().trim();
    if (!q) {
      return "Ask me a basic question about PSPLA licensing, deadbolts, rekeying, master keys, digital locks, car transponder keys, gate remotes, or Auckland workshop appointments.";
    }
    let bestMatch = null;
    let bestScore = 0;
    for (const item of SECURITY_KB) {
      let score = 0;
      for (const kw of item.keywords) {
        if (q.includes(kw)) {
          score += kw.includes(" ") ? 3 : 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = item;
      }
    }
    if (bestMatch && bestScore > 0) {
      return `<strong>${bestMatch.title}:</strong> ${bestMatch.answer}`;
    }
    return "I can answer basic security questions on <strong>PSPLA licensing</strong>, <strong>deadbolts &amp; rekeying</strong>, <strong>master keys</strong>, <strong>digital locks</strong>, <strong>car transponder keys</strong>, and <strong>gate/garage remotes</strong>. For specific quotes or urgent locksmith bookings, call <strong>0800 420 420</strong> or <strong>021 946 115</strong>.";
  }

  document.addEventListener("DOMContentLoaded", () => {
    const widgetHTML = `
      <button type="button" class="sec-bot-fab" id="secBotFab" aria-label="Open Security Facts Bot" title="Ask Security Facts Bot">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          <circle cx="9" cy="10" r="1"/><circle cx="15" cy="10" r="1"/><path d="M9 14c1.2 1 4.8 1 6 0"/>
        </svg>
        <span>Security Bot</span>
      </button>

      <section class="sec-bot-panel" id="secBotPanel" aria-label="Security Facts Assistant" aria-hidden="true">
        <div class="sec-bot-header">
          <div>
            <strong>Security Facts Bot</strong>
            <small>Basic security &amp; PSPLA info</small>
          </div>
          <button type="button" class="sec-bot-close" id="secBotClose" aria-label="Close Security Bot">&times;</button>
        </div>
        <div class="sec-bot-chips" id="secBotChips">
          <button type="button" class="sec-bot-chip" data-q="What is PSPLA licensing?">PSPLA Licence</button>
          <button type="button" class="sec-bot-chip" data-q="When should I rekey my locks?">Rekeying</button>
          <button type="button" class="sec-bot-chip" data-q="How do digital door locks work?">Digital Locks</button>
          <button type="button" class="sec-bot-chip" data-q="How do I book or call in Auckland?">Contact &amp; Hours</button>
        </div>
        <div class="sec-bot-messages" id="secBotMessages">
          <div class="sec-bot-msg bot">
            Hi! I can answer basic questions about <strong>PSPLA security licensing</strong>, locks, rekeying, digital locks, car keys, and gate/garage remotes. Tap a topic or type a question below.
          </div>
        </div>
        <form class="sec-bot-form" id="secBotForm">
          <input type="text" id="secBotInput" placeholder="Ask a basic security question..." autocomplete="off" required />
          <button type="submit">Ask</button>
        </form>
      </section>
    `;

    document.body.insertAdjacentHTML("beforeend", widgetHTML);

    const fab = document.getElementById("secBotFab");
    const panel = document.getElementById("secBotPanel");
    const closeBtn = document.getElementById("secBotClose");
    const form = document.getElementById("secBotForm");
    const input = document.getElementById("secBotInput");
    const messages = document.getElementById("secBotMessages");
    const chips = document.getElementById("secBotChips");

    function setOpen(isOpen) {
      panel.classList.toggle("open", isOpen);
      panel.setAttribute("aria-hidden", String(!isOpen));
      if (isOpen) {
        setTimeout(() => input.focus(), 100);
      }
    }

    function appendMsg(text, sender) {
      const div = document.createElement("div");
      div.className = `sec-bot-msg ${sender}`;
      if (sender === "user") {
        div.textContent = text;
      } else {
        div.innerHTML = text;
      }
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    fab.addEventListener("click", () => {
      setOpen(!panel.classList.contains("open"));
    });

    closeBtn.addEventListener("click", () => setOpen(false));

    if (chips) {
      chips.querySelectorAll(".sec-bot-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          const q = chip.getAttribute("data-q") || chip.textContent;
          setOpen(true);
          appendMsg(q, "user");
          appendMsg(findAnswer(q), "bot");
        });
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      appendMsg(q, "user");
      appendMsg(findAnswer(q), "bot");
      input.value = "";
    });
  });
})();
