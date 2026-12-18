// AlarmLock NZ v20 — White-Label Trade-Grade Security Product Catalogue
// Note: Intrusion alarm, CCTV, and specialist gate systems are supplied as tailored quotes (POA).

const ALARMLOCK_PRODUCTS = [
  {
    id: "yale-3109",
    name: "Yale 3109 Digital Mortice Door Lock",
    category: "digital",
    categoryLabel: "Digital Locks",
    image: "assets/images/yale-3109.svg",
    isPhoto: false,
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
    categoryLabel: "Digital Locks",
    image: "assets/images/smart-deadbolt.svg",
    isPhoto: false,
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
    image: "assets/images/keypad-lock.svg",
    isPhoto: false,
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
    id: "lockwood-001",
    name: "Lockwood 001 Double Cylinder Deadlatch",
    category: "locks",
    categoryLabel: "Mechanical Locks",
    image: "assets/images/lockwood-001.svg",
    isPhoto: false,
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "Lockwood Classic",
    shortDesc: "Iconic high-security rim deadlatch offering double-cylinder locking protection for residential entrance doors.",
    specs: [
      "Cut-resistant stainless steel latch bolt",
      "Safety Release™ helps prevent accidental lockouts",
      "Compatible with standard timber & hinged entry doors",
      "Keyed alike option available — contact for pricing"
    ]
  },
  {
    id: "deadbolt-set",
    name: "High-Security Double Cylinder Deadbolt",
    category: "locks",
    categoryLabel: "Mechanical Locks",
    image: "assets/images/deadbolt-set.svg",
    isPhoto: false,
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
    image: "assets/images/master-cylinder.svg",
    isPhoto: false,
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
    image: "assets/images/transponder-key.svg",
    isPhoto: false,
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
    image: "assets/images/gate-remote.svg",
    isPhoto: false,
    price: 68.00,
    installPrice: 0,
    badge: "Ready to Code",
    shortDesc: "Genuine and compatible rolling-code replacement transmitters for major NZ garage door and gate openers.",
    specs: [
      "Compatible with Merlin, Dominator, B&D, ATA, Nice, BFT & FAAC",
      "Includes fresh lithium battery pre-installed",
      "Simple pairing instructions or in-store coding",
      "Compact keyring design with protective slide cover"
    ]
  },
  {
    id: "remote-battery",
    name: "Lithium Remote & Car Key Battery Pack (2-Pack)",
    category: "remotes",
    categoryLabel: "Remotes & Batteries",
    image: "assets/images/remote-battery.svg",
    isPhoto: false,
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
    id: "gate-bft-deimos",
    name: "BFT Deimos Ultra Sliding Gate Motor Kit",
    category: "gates",
    categoryLabel: "Gate Automation",
    image: "assets/images/gate-bft-deimos.png",
    isPhoto: true,
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "Italian Trade Grade",
    shortDesc: "Proven 24V residential & light-commercial sliding gate operator with rolling-code remote and keyed manual release.",
    specs: [
      "D-Track obstacle detection & smooth soft-start/stop operation",
      "Front-facing control unit for easy setup & diagnostics",
      "Keyed manual override lever for power outages",
      "Tailored supply, rack & installation quote across Auckland"
    ]
  },
  {
    id: "gate-hikvision-motor",
    name: "Hikvision Automatic Sliding Gate Motor",
    category: "gates",
    categoryLabel: "Gate Automation",
    image: "assets/images/gate-hikvision-motor.jpg",
    isPhoto: true,
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "Smart Gate Access",
    shortDesc: "Heavy-duty weather-sealed sliding gate motor designed for modern residential driveways and commercial entrances.",
    specs: [
      "Durable enclosed housing built for NZ coastal & rain exposure",
      "Pairs cleanly with safety photocells, keypads & intercom access",
      "Manual release override for power cuts",
      "Site inspection & tailored pricing on request (POA)"
    ]
  },
  {
    id: "gate-motor",
    name: "Automated Sliding Gate Motor Kit (600kg)",
    category: "gates",
    categoryLabel: "Gate Automation",
    image: "assets/images/gate-motor.svg",
    isPhoto: false,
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
    id: "dsc-neo-hs2016",
    name: "DSC PowerSeries Neo HS2016 Alarm Kit",
    category: "alarms",
    categoryLabel: "Burglar Alarms",
    image: "assets/images/alarm-dsc.png",
    isPhoto: true,
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "Trade Grade",
    shortDesc: "Hybrid wired & wireless PowerG intrusion alarm panel expandable for homes and commercial premises.",
    specs: [
      "6 on-board hardwired zones, expandable up to 16 zones",
      "Supports long-range encrypted PowerG wireless sensors",
      "Custom Stay/Away arming profiles (ideal for pets & garages)",
      "Supply, installation & servicing via JB Electronics (027 4977 208)"
    ]
  },
  {
    id: "paradox-spectra-magellan",
    name: "Paradox Spectra / Magellan Alarm Package",
    category: "alarms",
    categoryLabel: "Burglar Alarms",
    image: "assets/images/alarm-paradox.png",
    isPhoto: true,
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "Trade Grade",
    shortDesc: "Proven hardwired Spectra or wireless Magellan alarm systems tailored for NZ homes, offices, and warehouses.",
    specs: [
      "Expandable zone options with StayD instant protection",
      "Smartphone app control options available with IP module",
      "Pet-immune motion detectors & reed switches supported",
      "Tailored quote & installation via JB Electronics (027 4977 208)"
    ]
  },
  {
    id: "arrowhead-aap-alarm",
    name: "Arrowhead (AAP) Elite Alarm System",
    category: "alarms",
    categoryLabel: "Burglar Alarms",
    image: "assets/images/alarm-arrowhead.png",
    isPhoto: true,
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "NZ Favourite",
    shortDesc: "New Zealand designed Arrowhead Alarm Products keypad & panel solution built for reliable home and commercial protection.",
    specs: [
      "Easy-read backlit LCD keypad with quick Arm, Stay & Bypass keys",
      "Multi-area partitioning & flexible zone expansion",
      "Remote app & monitoring options available",
      "Supply, programming & servicing via JB Electronics (027 4977 208)"
    ]
  },
  {
    id: "risco-touch-alarm",
    name: "RISCO Touchscreen Smart Alarm System",
    category: "alarms",
    categoryLabel: "Burglar Alarms",
    image: "assets/images/alarm-risco.png",
    isPhoto: true,
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "Smart Hybrid",
    shortDesc: "Modern wall-mounted touchscreen intrusion panel supporting hybrid wired/wireless zones and mobile app arming.",
    specs: [
      "Intuitive colour touchscreen interface for home or office",
      "Multi-partition control with smart alerts & automation options",
      "Supports indoor/outdoor detectors & pet-immune PIR sensors",
      "Tailored quote & installation via JB Electronics (027 4977 208)"
    ]
  },
  {
    id: "provision-isr-4k",
    name: "Provision-ISR 4K UHD CCTV NVR Kit",
    category: "cctv",
    categoryLabel: "CCTV Cameras",
    image: "assets/images/cctv-provision-2cam.png",
    isPhoto: true,
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "4K Surveillance",
    shortDesc: "Commercial-grade Provision-ISR turret cameras paired with a dedicated NVR recorder and mobile remote viewing.",
    specs: [
      "Crystal-clear 4K UHD recording with Check Point embedded security",
      "Weatherproof IP67 housings with crisp night vision",
      "Dedicated local NVR storage — zero mandatory monthly cloud fees",
      "Site assessment & quote via JB Electronics (027 4977 208)"
    ]
  },
  {
    id: "hikvision-turret-cctv",
    name: "Hikvision IP Turret CCTV Camera Package",
    category: "cctv",
    categoryLabel: "CCTV Cameras",
    image: "assets/images/cctv-hikvision-turret.png",
    isPhoto: true,
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "Pro CCTV",
    shortDesc: "High-definition Hikvision turret camera & NVR surveillance package with smart motion alerts and low-light night vision.",
    specs: [
      "Compact weather-resistant turret dome housing for eaves & soffits",
      "Crisp day & low-light IR/colour night recording",
      "Instant mobile push alerts & playback via smartphone app",
      "Custom 2, 4, 6, or 8+ camera quotes via JB Electronics (027 4977 208)"
    ]
  },
  {
    id: "uniview-4mp-ip",
    name: "Uniview 4MP IP PoE Camera Package",
    category: "cctv",
    categoryLabel: "CCTV Cameras",
    image: "assets/images/uniview-4mp-ip.svg",
    isPhoto: false,
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "IP Security",
    shortDesc: "Reliable 4MP IP surveillance package featuring Ultra 265 compression, wide dynamic range, and mobile alerts.",
    specs: [
      "Sharp 4MP resolution with low-light IR night vision",
      "Ultra 265 video compression saves hard drive space",
      "Instant push notifications & playback via smartphone app",
      "Custom 4, 6, or 8+ camera quotes via JB Electronics (027 4977 208)"
    ]
  }
];
