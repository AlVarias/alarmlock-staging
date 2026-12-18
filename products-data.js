// AlarmLock Total Security NZ (v18) — Product Catalogue Data
// Pricing for trade-grade alarm/CCTV packages is set to null ("Quote / POA")
// so you can confirm current SWL / TSS wholesale & install margins before publishing.

const ALARMLOCK_PRODUCTS = [
  {
    id: "yale-3109",
    name: "Yale 3109 Digital Mortice Door Lock",
    category: "digital",
    categoryLabel: "Popular Digital Locks",
    supplier: "ASSA ABLOY",
    badge: "Best Seller",
    badgeStyle: "red",
    price: 549.00,
    installPrice: 220.00,
    iconType: "digital-lock",
    shortDesc: "Keyless PIN code & RFID proximity tag entry with voice guide, auto-lock, and mechanical key override.",
    specs: [
      "Stores up to 30 user PIN codes & 40 RFID key tags",
      "Heavy-duty mortice lock body with automatic locking",
      "Emergency mechanical override keys & 9V external battery terminal",
      "Suitable for residential & commercial timber doors"
    ]
  },
  {
    id: "smart-deadbolt",
    name: "Smart Touchpad Digital Deadbolt",
    category: "digital",
    categoryLabel: "Digital Locks",
    supplier: "Retail / Trade",
    badge: "Keyless Entry",
    badgeStyle: "",
    price: 389.00,
    installPrice: 165.00,
    iconType: "digital-lock",
    shortDesc: "Backlit touchscreen deadbolt with temporary guest PINs and anti-peep code protection.",
    specs: [
      "Backlit weather-resistant touch keypad",
      "One-time PIN codes ideal for family, cleaners, or guests",
      "Fits standard 54mm deadbolt door preparation",
      "Low-battery alert with mechanical key backup"
    ]
  },
  {
    id: "commercial-keypad",
    name: "Heavy-Duty Commercial Push-Button Code Lock",
    category: "digital",
    categoryLabel: "Digital Locks",
    supplier: "Trade Grade",
    badge: "Commercial",
    badgeStyle: "",
    price: 325.00,
    installPrice: 180.00,
    iconType: "keypad",
    shortDesc: "Mechanical non-battery digital code lock built for high-traffic office doors and staff entrances.",
    specs: [
      "100% mechanical operation — zero batteries required",
      "Satin chrome heavy-duty commercial lever handle",
      "Easy code-change procedure for staff turnover",
      "Passage mode function available"
    ]
  },
  {
    id: "dsc-neo-hs2016",
    name: "DSC PowerSeries Neo HS2016 Hybrid Alarm Kit",
    category: "alarms",
    categoryLabel: "Alarms & Detection",
    supplier: "SWL NZ",
    badge: "Trade Favourite",
    badgeStyle: "red",
    price: null,
    installPrice: null,
    iconType: "alarm",
    shortDesc: "Flexible hybrid wired/wireless intruder alarm system with PowerG long-range encrypted wireless support.",
    specs: [
      "Supports hardwired zones plus optional PowerG wireless devices",
      "Expandable from 6 onboard zones up to 16+ (Neo HS2016)",
      "LCD/touchscreen keypad options & Stay/Away arming profiles",
      "Professional installation & pet-immune sensor upgrades available"
    ]
  },
  {
    id: "paradox-m25-kit",
    name: "Paradox Wireless / Magellan Intruder Alarm Kit",
    category: "alarms",
    categoryLabel: "Alarms & Detection",
    supplier: "TSS NZ",
    badge: "Smart Ready",
    badgeStyle: "",
    price: null,
    installPrice: null,
    iconType: "alarm",
    shortDesc: "Reliable Paradox residential & commercial intrusion kit supplied through Trade Security Supplies NZ.",
    specs: [
      "Paradox M25 / Magellan wireless ecosystem compatibility",
      "Optional wireless external siren with blue strobe (SR230 class)",
      "Pet-friendly motion detectors & Stay arming support",
      "Servicing & expansion for Spectra, Magellan & Digiplex EVO panels"
    ]
  },
  {
    id: "provision-4ch-kit",
    name: "Provision-ISR 4-Camera 4MP PoE NVR CCTV Kit",
    category: "cctv",
    categoryLabel: "CCTV & Surveillance",
    supplier: "SWL NZ",
    badge: "NDAA / Trade",
    badgeStyle: "red",
    price: null,
    installPrice: null,
    iconType: "cctv",
    shortDesc: "4MP S-Sight IP camera package with PoE NVR, night vision, Check Point cybersecurity edge protection, and mobile app.",
    specs: [
      "4× 4MP weatherproof turret/bullet IP cameras with IR night vision",
      "4-channel PoE NVR with local HDD recording (single-cable PoE)",
      "DDA smart analytics for accurate human/vehicle alerts",
      "Remote live view & playback on iOS, Android, and PC"
    ]
  },
  {
    id: "uniview-ip-kit",
    name: "Uniview 4MP Commercial IP Camera System",
    category: "cctv",
    categoryLabel: "CCTV & Surveillance",
    supplier: "TSS NZ",
    badge: "Commercial IP",
    badgeStyle: "",
    price: null,
    installPrice: null,
    iconType: "cctv",
    shortDesc: "High-definition Uniview IP surveillance kit sourced via TSS NZ — engineered for crisp retail, office, and home coverage.",
    specs: [
      "High-definition IP cameras with Smart IR night clarity",
      "H.265 compression to maximize NVR storage retention",
      "Weather-rated outdoor housings for NZ conditions",
      "Custom 4, 8, and 16 camera layouts quoted to site"
    ]
  },
  {
    id: "deadbolt-set",
    name: "High-Security Double Cylinder Deadbolt",
    category: "locks",
    categoryLabel: "Mechanical Locks",
    supplier: "Locksmith Spec",
    badge: "Insurance Spec",
    badgeStyle: "",
    price: 115.00,
    installPrice: 120.00,
    iconType: "deadbolt",
    shortDesc: "Hardened steel deadbolt with anti-drill cylinder protection and heavy-duty strike plate for exterior doors.",
    specs: [
      "Solid 25mm throw hardened steel bolt",
      "Anti-saw & anti-drill hardened pins",
      "Can be keyed alike to your existing house keys",
      "Satin Chrome, Brushed Nickel, or Matte Black"
    ]
  },
  {
    id: "master-cylinder",
    name: "Restricted Master Key Euro Cylinder",
    category: "locks",
    categoryLabel: "Mechanical Locks",
    supplier: "Locksmith Spec",
    badge: "Restricted Key",
    badgeStyle: "",
    price: 145.00,
    installPrice: 85.00,
    iconType: "key",
    shortDesc: "Legally protected restricted profile cylinder preventing unauthorized key duplication for commercial & rental sites.",
    specs: [
      "Protected key profile — copies require authorized signature",
      "Custom master key hierarchy design available",
      "Anti-pick and anti-bump precision pin tumblers",
      "Supplied with 2 restricted keys per cylinder"
    ]
  },
  {
    id: "transponder-key",
    name: "Automotive Transponder & Remote Car Key",
    category: "automotive",
    categoryLabel: "Automotive Keys",
    supplier: "AlarmLock Workshop",
    badge: "Cut & Coded",
    badgeStyle: "",
    price: 185.00,
    installPrice: 0,
    iconType: "key",
    shortDesc: "Replacement or spare transponder chip car key cut to code and programmed to your vehicle immobiliser.",
    specs: [
      "Precision laser or edge-cut blade using latest key machines",
      "Includes immobiliser transponder chip programming",
      "Covers most Japanese, European & Australasian vehicles",
      "Provide vehicle Make, Model & Year at checkout"
    ]
  },
  {
    id: "gate-remote",
    name: "Garage Door & Automatic Gate Remote",
    category: "remotes",
    categoryLabel: "Remotes & Batteries",
    supplier: "Multi-Brand",
    badge: "Ready to Code",
    badgeStyle: "",
    price: 68.00,
    installPrice: 0,
    iconType: "remote",
    shortDesc: "Genuine and compatible rolling-code replacement transmitters for major NZ garage door and gate openers.",
    specs: [
      "Compatible with Merlin, Dominator, B&D, ATA, Nice & FAAC",
      "Includes fresh lithium battery pre-installed",
      "Simple pairing instructions or in-store coding",
      "Compact keyring design with protective slide cover"
    ]
  },
  {
    id: "gate-motor",
    name: "Automated Sliding Gate Motor Kit (600kg)",
    category: "gates",
    categoryLabel: "Gate Automation",
    supplier: "Trade Grade",
    badge: "Complete Kit",
    badgeStyle: "",
    price: 890.00,
    installPrice: 450.00,
    iconType: "gate",
    shortDesc: "Reliable residential & light-commercial sliding gate motor kit with 2 remotes, safety photocells, and manual release key.",
    specs: [
      "Rated for sliding gates up to 600kg",
      "Soft-start & soft-stop motor control with auto-close timer",
      "Includes 2 wireless remotes & infrared safety beam sensors",
      "Keyed manual override clutch for power outages"
    ]
  },
  {
    id: "remote-battery",
    name: "Lithium Remote & Car Key Battery Pack (2-Pack)",
    category: "remotes",
    categoryLabel: "Remotes & Batteries",
    supplier: "In Store",
    badge: "In Stock",
    badgeStyle: "",
    price: 14.50,
    installPrice: 0,
    iconType: "remote",
    shortDesc: "Long-life 3V CR2032 / CR2025 / CR2016 or 12V 27A / 23A lithium cells for car keys and gate remotes.",
    specs: [
      "Industrial-grade lithium cells",
      "Specify battery code (CR2032, CR2025, 27A, etc.) in order notes",
      "Free fitment & RF test at East Tamaki workshop",
      "Auckland-wide courier or workshop pickup"
    ]
  }
];
