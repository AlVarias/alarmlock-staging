// AlarmLock New Zealand — Product Catalogue (Clean Trade-Brand Edition)
const ALARMLOCK_PRODUCTS = [
  {
    id: "yale-3109",
    name: "Yale 3109 Digital Mortice Door Lock",
    category: "digital",
    categoryLabel: "Digital Locks",
    image: "images/yale-3109.png",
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
    image: "images/smart-deadbolt.png",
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
    image: "images/keypad-lock.png",
    price: 325.00,
    installPrice: 180.00,
    badge: "No Batteries",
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
    categoryLabel: "Door Knobs & Locks",
    image: "images/deadbolt-set.png",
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
    id: "door-lever-handle",
    name: "Architectural Entrance Lever Handle Set",
    category: "locks",
    categoryLabel: "Door Knobs & Locks",
    image: "images/door-lever-handle.png",
    price: 129.00,
    installPrice: 110.00,
    badge: "Popular Upgrade",
    shortDesc: "Modern front-door lever handle set on heavy-duty backplate or rosette with Euro cylinder compatibility.",
    specs: [
      "Available in Matte Black, Satin Nickel, or Brushed Stainless",
      "Solid brass & zinc alloy internal latch mechanism",
      "Matches standard New Zealand residential entrance doors",
      "Can be keyed alike with existing locks on site"
    ]
  },
  {
    id: "door-knob-set",
    name: "Keyed Entrance & Privacy Door Knob Set",
    category: "locks",
    categoryLabel: "Door Knobs & Locks",
    image: "images/door-knob-set.png",
    price: 69.00,
    installPrice: 85.00,
    badge: "In Stock",
    shortDesc: "Classic spherical door knobs for front doors, interior bedrooms, and bathrooms in stainless or antique brass.",
    specs: [
      "Keyed entrance, privacy, or passage functions available",
      "Adjustable 60mm / 70mm backset latch included",
      "Durable corrosion-resistant NZ coastal finishes",
      "Ideal for fast home refreshes and rental turnovers"
    ]
  },
  {
    id: "master-cylinder",
    name: "Restricted Master Key Euro Cylinder",
    category: "locks",
    categoryLabel: "Door Knobs & Locks",
    image: "images/master-cylinder.png",
    price: 145.00,
    installPrice: 85.00,
    badge: "Restricted Key",
    shortDesc: "High-security restricted profile cylinder preventing unauthorised key duplication for commercial & rental sites.",
    specs: [
      "Protected key profile — copies require authorised signature",
      "Custom master key hierarchy design available",
      "Anti-pick and anti-bump precision pin tumblers",
      "Supplied with 2 restricted keys per cylinder"
    ]
  },
  {
    id: "patio-window-bolt",
    name: "Keyed Sliding Door Patio Bolt & Window Stay",
    category: "locks",
    categoryLabel: "Door Knobs & Locks",
    image: "images/patio-window-bolt.png",
    price: 54.00,
    installPrice: 75.00,
    badge: "Insurance Ready",
    shortDesc: "Heavy-duty key-operated deadbolt for aluminium ranch sliders and ground-floor window frames.",
    specs: [
      "Hardened steel concealed locking bolt",
      "Push-to-lock button with key-release security",
      "Can be keyed alike across multiple doors and windows",
      "Available in Black, White, and Silver powder coat"
    ]
  },
  {
    id: "dsc-alarm-kit",
    name: "DSC PowerSeries Neo Hybrid Alarm Kit",
    category: "alarms",
    categoryLabel: "Alarm Systems",
    image: "images/dsc-alarm-kit.png",
    price: 895.00,
    installPrice: 480.00,
    badge: "Trade Favourite",
    shortDesc: "Reliable hardwired & wireless DSC Neo intrusion alarm kit ideal for NZ homes, offices, and warehouses.",
    specs: [
      "Expandable HS2016 hybrid panel with LCD backlit keypad",
      "Supports hardwired & encrypted wireless sensors",
      "Pet-immune motion detectors & indoor/outdoor sirens included",
      "Enquire via AlarmLock or Jesse (JB Electronics) on 027 4977 208"
    ]
  },
  {
    id: "paradox-alarm-kit",
    name: "Paradox Spectra / Magellan Wireless Alarm Kit",
    category: "alarms",
    categoryLabel: "Alarm Systems",
    image: "images/paradox-alarm-kit.png",
    price: 945.00,
    installPrice: 460.00,
    badge: "App Ready",
    shortDesc: "Modern Paradox security panel with Stay/Sleep/Away arming, touchscreen option, and pet-friendly detectors.",
    specs: [
      "Fast Stay & Away one-touch arming for busy households",
      "Compatible with Paradox touchscreen & LCD keypads",
      "Optional IP/4G communicator for smartphone alerts",
      "Installation & servicing routed via JB Electronics (027 4977 208)"
    ]
  },
  {
    id: "arrowhead-alarm-kit",
    name: "Arrowhead Elite NZ-Built Alarm Kit",
    category: "alarms",
    categoryLabel: "Alarm Systems",
    image: "images/arrowhead-alarm-kit.png",
    price: 790.00,
    installPrice: 450.00,
    badge: "NZ Built",
    shortDesc: "Dependable New Zealand-engineered intruder alarm kit backed by straightforward keypad control.",
    specs: [
      "Designed specifically for New Zealand residential conditions",
      "Simple LED/LCD keypad with clear zone status",
      "Expandable for garages, sheds, and roller doors",
      "Professional installation available across Greater Auckland"
    ]
  },
  {
    id: "provision-cctv-kit",
    name: "Provision-ISR 4-Camera 4K PoE NVR CCTV Kit",
    category: "cctv",
    categoryLabel: "CCTV Cameras",
    image: "images/provision-cctv-kit.png",
    price: 1290.00,
    installPrice: 680.00,
    badge: "4K PoE Kit",
    shortDesc: "Complete 4-camera Provision-ISR IP security package with network recorder, night vision, and mobile viewing.",
    specs: [
      "4× IP67 weatherproof 4K cameras (turret or bullet options)",
      "4/8-channel PoE NVR with surveillance-grade hard drive",
      "Free smartphone app live view & smart motion playback",
      "Alarm & camera division enquiries: Jesse on 027 4977 208"
    ]
  },
  {
    id: "hikvision-dome-cam",
    name: "Hikvision 4K Full-Colour Night Turret Camera",
    category: "cctv",
    categoryLabel: "CCTV Cameras",
    image: "images/hikvision-dome-cam.png",
    price: 349.00,
    installPrice: 220.00,
    badge: "Colour Night",
    shortDesc: "Add-on or standalone 4K weatherproof turret camera capturing sharp colour detail after dark.",
    specs: [
      "Ultra-low-light full-colour night imaging",
      "IP67 metal housing built for Auckland coastal weather",
      "Human/vehicle smart detection reduces false alerts",
      "Integrates with compatible PoE NVR recorders"
    ]
  },
  {
    id: "transponder-key",
    name: "Automotive Transponder & Remote Car Key",
    category: "automotive",
    categoryLabel: "Automotive Keys",
    image: "images/transponder-key.png",
    price: 185.00,
    installPrice: 0,
    badge: "Cut & Coded",
    shortDesc: "Replacement or spare transponder chip car key cut to code and programmed to your vehicle immobiliser.",
    specs: [
      "Precision laser or edge-cut blade on latest key machines",
      "Includes immobiliser transponder chip programming",
      "Covers most Japanese, European, and Australasian vehicles",
      "Include vehicle Make, Model & Year in checkout notes"
    ]
  },
  {
    id: "gate-remote",
    name: "Garage Door & Automatic Gate Remote",
    category: "remotes",
    categoryLabel: "Remotes & Batteries",
    image: "images/gate-remote.png",
    price: 68.00,
    installPrice: 0,
    badge: "Ready to Code",
    shortDesc: "Genuine and compatible rolling-code replacement transmitters for major NZ garage door and gate openers.",
    specs: [
      "Compatible with Merlin, Dominator, B&D, ATA, Nice, BFT & FAAC",
      "Fresh lithium battery pre-installed and RF tested",
      "Easy pairing guide or quick workshop coding",
      "Compact keyring design with protective slide cover"
    ]
  },
  {
    id: "remote-battery",
    name: "Lithium Remote & Car Key Battery Pack (2-Pack)",
    category: "remotes",
    categoryLabel: "Remotes & Batteries",
    image: "images/remote-battery.png",
    price: 14.50,
    installPrice: 0,
    badge: "In Stock",
    shortDesc: "Long-life 3V CR2032 / CR2025 / CR2016 or 12V 27A / 23A lithium cells for car keys and gate remotes.",
    specs: [
      "Industrial-grade lithium chemistry for reliable range",
      "Specify cell code (CR2032, CR2025, 27A, etc.) in order notes",
      "Free fitment & RF signal check at East Tamaki workshop",
      "Auckland-wide courier or workshop pickup"
    ]
  },
  {
    id: "gate-motor",
    name: "Automated Sliding Gate Motor Kit (600kg)",
    category: "gates",
    categoryLabel: "Gate Automation",
    image: "images/gate-motor.png",
    price: 890.00,
    installPrice: 450.00,
    badge: "Complete Kit",
    shortDesc: "Residential & light-commercial sliding gate kit with 2 remotes, safety photocells, and manual release key.",
    specs: [
      "Rated for sliding gates up to 600kg",
      "Soft-start & soft-stop control with auto-close timer",
      "Includes 2 wireless remotes & infrared safety beam sensors",
      "Keyed manual override clutch for power outages"
    ]
  },
  {
    id: "bft-gate-motor",
    name: "BFT Heavy-Duty Sliding Gate Operator (24V)",
    category: "gates",
    categoryLabel: "Gate Automation",
    image: "images/bft-gate-motor.png",
    price: 1295.00,
    installPrice: 520.00,
    badge: "Trade Grade",
    shortDesc: "Italian-engineered 24V sliding gate operator designed for high-cycle driveways and commercial entrances.",
    specs: [
      "24V DC smooth speed control with obstacle detection",
      "Battery backup ready for uninterrupted operation",
      "Supports keypad, intercom, and smartphone control add-ons",
      "Installed and serviced across Auckland by AlarmLock"
    ]
  }
];
