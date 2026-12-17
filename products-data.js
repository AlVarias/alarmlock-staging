const ALARMLOCK_PRODUCTS = [
  {
    id: "yale-3109",
    name: "Yale 3109 Digital Mortice Door Lock",
    category: "digital",
    categoryLabel: "Popular Digital Locks",
    image: "images/yale-3109.svg",
    price: 549.00,
    installPrice: 220.00,
    badge: "Best Seller",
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
    categoryLabel: "Latest Digital Locks",
    image: "images/smart-deadbolt.svg",
    price: 389.00,
    installPrice: 165.00,
    badge: "Keyless Entry",
    shortDesc: "Sleek backlit touchscreen deadbolt with temporary guest PINs and anti-peep code protection.",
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
    image: "images/keypad-lock.svg",
    price: 325.00,
    installPrice: 180.00,
    badge: "Commercial Grade",
    shortDesc: "Mechanical non-battery digital code lock built for high-traffic office doors, storerooms, and staff entrances.",
    specs: [
      "100% mechanical operation — zero batteries required",
      "Satin chrome heavy-duty commercial lever handle",
      "Easy code-change procedure for staff turnover",
      "Passage mode function available"
    ]
  },
  {
    id: "deadbolt-set",
    name: "High-Security Double Cylinder Deadbolt",
    category: "locks",
    categoryLabel: "Mechanical Locks",
    image: "images/deadbolt-set.svg",
    price: 115.00,
    installPrice: 120.00,
    badge: "Insurance Spec",
    shortDesc: "Hardened steel deadbolt with anti-drill cylinder protection and heavy-duty strike plate for exterior doors.",
    specs: [
      "Solid 25mm throw hardened steel bolt",
      "Anti-saw & anti-drill hardened pins",
      "Can be keyed alike to your existing house keys",
      "Available in Satin Chrome, Brushed Nickel, or Matte Black"
    ]
  },
  {
    id: "master-cylinder",
    name: "Restricted Master Key Euro Cylinder",
    category: "locks",
    categoryLabel: "Mechanical Locks",
    image: "images/master-cylinder.svg",
    price: 145.00,
    installPrice: 85.00,
    badge: "Restricted Key",
    shortDesc: "High-security restricted profile cylinder preventing unauthorized key duplication for commercial & rental properties.",
    specs: [
      "Legally protected key profile — copies require authorized signature",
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
    image: "images/transponder-key.svg",
    price: 185.00,
    installPrice: 0,
    badge: "Cut & Coded",
    shortDesc: "Replacement or spare transponder chip car key cut to code and programmed to your vehicle immobiliser.",
    specs: [
      "Precision laser or edge-cut blade using latest key machines",
      "Includes immobiliser transponder chip programming",
      "Covers most Japanese, European, and Australasian vehicles",
      "Please include vehicle Make, Model & Year at checkout"
    ]
  },
  {
    id: "gate-remote",
    name: "Garage Door & Automatic Gate Remote",
    category: "remotes",
    categoryLabel: "Remotes & Batteries",
    image: "images/gate-remote.svg",
    price: 68.00,
    installPrice: 0,
    badge: "Ready to Code",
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
    image: "images/gate-motor.svg",
    price: 890.00,
    installPrice: 450.00,
    badge: "Complete Kit",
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
    image: "images/remote-battery.svg",
    price: 14.50,
    installPrice: 0,
    badge: "In Stock",
    shortDesc: "High-capacity 3V CR2032 / CR2025 / CR2016 or 12V 27A / 23A lithium cells for car keys and gate remotes.",
    specs: [
      "Long-life industrial-grade lithium cells",
      "Specify battery code (e.g. CR2032, CR2025, 27A) in order notes",
      "Free battery fitment & RF signal test at East Tamaki workshop",
      "Auckland-wide courier or workshop pickup"
    ]
  },
  {
    id: "dsc-neo-hs2016-kit",
    name: "DSC PowerSeries Neo HS2016 Alarm Kit",
    category: "alarms",
    categoryLabel: "Alarms & Keypads",
    image: "images/dsc-neo.svg",
    price: 549.00,
    installPrice: 380.00,
    badge: "Popular Alarm",
    shortDesc: "Commercial & residential DSC PowerSeries Neo HS2016 hybrid alarm kit with keypad, PIR sensors, and sirens.",
    specs: [
      "Expandable 6 to 16 hardwired/wireless zones (PowerG ready)",
      "Includes LCD keypad, dual PIR motion detectors & reed switch",
      "12V backup battery & internal/external siren kit included",
      "Full Auckland onsite installation & programming by AlarmLock"
    ]
  },
  {
    id: "provision-isr-4k-cctv",
    name: "Provision-ISR 4K CCTV Camera Kit",
    category: "cctv",
    categoryLabel: "CCTV & Surveillance",
    image: "images/provision-cctv.svg",
    price: 899.00,
    installPrice: 450.00,
    badge: "4K Surveillance",
    shortDesc: "High-definition Provision-ISR IP CCTV surveillance package with NVR recorder, 4x dome/turret cameras, and mobile app viewing.",
    specs: [
      "4x 4K / 8MP weatherproof IR night-vision cameras (IP67)",
      "4-channel PoE NVR with 2TB surveillance-grade HDD",
      "Remote viewing via Provision Cam2 mobile & desktop app",
      "Motion/line-crossing smart alerts & onsite NZ installation"
    ]
  },
  {
    id: "paradox-spectra-alarm-kit",
    name: "Paradox Spectra SP / MG Alarm Kit",
    category: "alarms",
    categoryLabel: "Alarms & Keypads",
    image: "images/paradox-alarm.svg",
    price: 529.00,
    installPrice: 380.00,
    badge: "Hybrid Alarm",
    shortDesc: "Reliable Paradox Spectra SP / Magellan hybrid intruder alarm system with keypad, motion sensors, and siren.",
    specs: [
      "Paradox SP6000 / MG5050 control panel with StayD security mode",
      "Includes K32LCD+ or K10V keypad & pet-immune PIR sensors",
      "Supports wired & wireless expansion modules and 4G reporting",
      "Onsite Auckland installation, testing & battery backup setup"
    ]
  },
  {
    id: "paradox-tm70-keypad",
    name: "Paradox TM70 Touch Keypad & Expansion",
    category: "alarms",
    categoryLabel: "Alarms & Keypads",
    image: "images/paradox-tm70.svg",
    price: 289.00,
    installPrice: 140.00,
    badge: "Touchscreen",
    shortDesc: "Sleek 7-inch Paradox TM70 color touchscreen keypad for easy arming, zone status monitoring, and floorplan views.",
    specs: [
      "7-inch bright capacitive color touchscreen display",
      "Compatible with Paradox Spectra SP, Magellan MG & EVO panels",
      "Quick Stay, Sleep, and Away arming with zone bypass menu",
      "Professional onsite upgrade & programming available"
    ]
  },
  {
    id: "lockwood-001touch-plus",
    name: "Lockwood 001Touch Plus Keyless Deadlatch",
    category: "digital",
    categoryLabel: "Digital Locks",
    image: "images/lockwood-001touch.svg",
    price: 429.00,
    installPrice: 195.00,
    badge: "Keyless Entry",
    shortDesc: "Modern keyless touchscreen deadlatch combining Lockwood's trusted 001 body with PIN code and smart-home convenience.",
    specs: [
      "Replaces standard Lockwood 001 deadlatch footprint",
      "Backlit touch keypad with up to 20 user PIN codes",
      "Auto-relock and privacy lockout modes built in",
      "Mechanical key override for complete peace of mind"
    ]
  },
  {
    id: "lockwood-001-deadlatch",
    name: "Lockwood 001 Double Cylinder Deadlatch",
    category: "locks",
    categoryLabel: "Mechanical Locks",
    image: "images/lockwood-001.svg",
    price: 169.00,
    installPrice: 135.00,
    badge: "Classic NZ Spec",
    shortDesc: "New Zealand's iconic high-security residential deadlatch with dual-cylinder deadlocking and heavy-duty strike.",
    specs: [
      "18mm stainless steel latch bolt with anti-jimmy protection",
      "Keyed from inside and outside for maximum security",
      "Cut-resistant case & 5-pin tumbler cylinder (rekeyable)",
      "Available in Satin Chrome, Chrome Plate & Everbrass"
    ]
  },
  {
    id: "carbine-nk1-digital-lever",
    name: "Carbine NK1 Digital Entrance Lever Set",
    category: "digital",
    categoryLabel: "Digital Locks",
    image: "images/carbine-nk1.svg",
    price: 279.00,
    installPrice: 160.00,
    badge: "Commercial Grade",
    shortDesc: "Heavy-duty digital push-button entrance lever lock ideal for offices, clinics, and side doors.",
    specs: [
      "100% mechanical push-button operation — no batteries needed",
      "Easy on-door code change with C4 key override",
      "Heavy-duty commercial lever handle with passage option",
      "Weather-resistant satin chrome finish"
    ]
  },
  {
    id: "brava-commercial-lever",
    name: "Brava Commercial 6-Pin Entrance Lever Set",
    category: "locks",
    categoryLabel: "Mechanical Locks",
    image: "images/brava-lever.svg",
    price: 129.00,
    installPrice: 110.00,
    badge: "Fire Rated",
    shortDesc: "Commercial-grade cylindrical entrance lever lockset with 6-pin cylinder for offices, shops, and rentals.",
    specs: [
      "6-pin tumbler cylinder compatible with master key systems",
      "Adjustable 60mm / 70mm latch backset",
      "Fire-rated heavy-duty stainless steel rose & lever",
      "Keyed alike or restricted key options available"
    ]
  }
];
