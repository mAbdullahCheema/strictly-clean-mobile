import { DetailingPackage, Review, FAQItem, ImageSlot } from "./types";

export const businessConfig = {
  name: "Strictly Clean Mobile Detail",
  legalName: "Strictly Clean Mobile Detail Service LLC",
  tagline: "We Come To You and Get Your Vehicle Cleaned",
  phone: "(210) 269-9784",
  phoneRaw: "+12102699784",
  email: "Strictlyclean@yahoo.com",
  address: "4835 Medical Dr, San Antonio, TX 78240",
  addressNotes: "Located in Medical Center Apartments",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=4835+Medical+Dr,+San+Antonio,+TX+78240",
  hours: "Open 24 Hours",
  instagramPlaceholder: "strictlyclean_mobiledetail", // recommended on Instagram!
  googleRating: 4.3,
  reviewCount: 6,
  serviceArea: "San Antonio, Texas & Surrounding Areas",
};

export const imageSlots: ImageSlot[] = [
  {
    id: "logo-slot",
    purpose: "Business Logo Brand Identity",
    description: "Gold initials 'SC' monogram combined elegantly in serif typography over a deep charcoal or black backplate with 'STRICTLY CLEAN MOBILE DETAIL' text.",
    fallbackLabel: "Strictly Clean SC Monogram",
    suggestedImage: "Elegant serif SC initials in glowing gold on custom dark plate",
    aspectRatio: "aspect-square",
    imagePath: "/images/logo-sc.png",
  },
  {
    id: "hero-primary",
    purpose: "Hero Exterior Mirror Finish Showcase",
    description: "Deep red Tesla Model 3 sedan parked outside with doors extended, demonstrating an incredible mirror-like paint correction and reflective ceramic-style shine on the hood.",
    fallbackLabel: "Pristine Red Tesla Ceramic Shine",
    suggestedImage: "Glossy red Tesla front-end reflecting beautiful surrounding architecture",
    aspectRatio: "aspect-[4/3] md:aspect-[16/10]",
    imagePath: "/images/hero-primary.png",
  },
  {
    id: "hero-secondary",
    purpose: "Hero Interior Detailing White Leather Showcase",
    description: "Up-close pristine perspective of Tesla Model 3 interior, focusing on ultra-clean white leather seats, immaculate black steering wheel with white trim dashboard, and spotless center console.",
    fallbackLabel: "Immaculate White Leather Interior",
    suggestedImage: "Spotless modern white leather seats and dashboard from driver's door",
    aspectRatio: "aspect-[4/3]",
    imagePath: "/images/hero-secondary.png",
  },
  {
    id: "gallery-truck-exterior",
    purpose: "Heavy Duty Truck Exterior Detailing Showcase",
    description: "Front perspective of a premium white custom truck (Ford F-150 / super-duty style) reflecting a broad blue Texas sky with clouds directly on its mirror-finished hood.",
    fallbackLabel: "Mirror-Reflective F-150 Truck Hood",
    suggestedImage: "Gleaming white truck front grille with clouds reflected perfectly in the enamel paint",
    aspectRatio: "aspect-[4/3]",
    imagePath: "/images/gallery-truck-exterior.png",
  },
  {
    id: "gallery-truck-interior",
    purpose: "Truck Interior Detailing Deep Stain Extraction",
    description: "Immaculate cockpit of a custom RAM truck showing deep charcoal leather trim, highly detailed air vents, spotless dashboard paneling, and fresh carpets.",
    fallbackLabel: "Spacious Premium Truck Cockpit",
    suggestedImage: "Luxury black leather Dodge RAM cab looking pristine and highly vacuumed",
    aspectRatio: "aspect-[4/3]",
    imagePath: "/images/gallery-truck-interior.png",
  },
  {
    id: "service-showroom",
    purpose: "Showroom Detail Service Thumbnail",
    description: "Macro paint detail showing a high-end orbital polisher or buff wax glow on a vehicle fender, capturing liquid gloss aesthetics.",
    fallbackLabel: "Buff Wax and Polish Liquid Gloss",
    suggestedImage: "High-end buffer running over paint with dramatic shine starbursts",
    aspectRatio: "aspect-video",
    imagePath: "/images/service-showroom.png",
  },
  {
    id: "service-pressure-wash",
    purpose: "Pressure Wash Service Thumbnail",
    description: "Action shot showing water spray from a high-PSI pressure washer nozzle sweeping over a dirty driveway, patio, or exterior wall.",
    fallbackLabel: "High-PSI Concrete Pressure Washing",
    suggestedImage: "Water fan clearing grit and stains from a gray stone walkway",
    aspectRatio: "aspect-video",
    imagePath: "/images/service-pressure-wash.png",
  },
  {
    id: "contact-visual",
    purpose: "Mobile Detail Mobile Rig and Complete Setup",
    description: "Pristine mobile detail rig, van, or trailer on location under perfect lighting, showing professional tools like generators, wash tanks, and microfiber setups ready to work.",
    fallbackLabel: "Mobile Washing Rig Ready to Come to You",
    suggestedImage: "Clean professional utility rig organized with high-end detailing supplies",
    aspectRatio: "aspect-[4/3]",
    imagePath: "/images/contact-visual.png",
  },
];

export const detailingPackages: DetailingPackage[] = [
  {
    id: "showroom-detail",
    name: "Showroom Detail",
    description: "The ultimate bumper-to-bumper deep restoration & protection package. Includes premium buff wax for that signature deep liquid shine.",
    carPrice: 200,
    truckPrice: 250,
    features: [
      "Prisristine Exterior Hand Wash & Air dry",
      "Full Rims & Tires Detailed with Long-lasting Tire Shine",
      "Meticulous Door Jambs & Under-hood Gaskets Cleaned",
      "Deep Window Polish (Interior & Exterior)",
      "Premium Carnauba Blend Buff Wax for Deep Mirror Reflection",
      "Full Carpet, Floor Mat & Seat Fabric Shampoo Extractions",
      "Leather Seat Clean & Protective Conditioner (If Applicable)",
      "Deep Vinyl Cleaning of Dashboard, Center Console & Door Panels",
      "Long-lasting UV Vinyl Protectant Spray Coating",
      "Complimentary Premium Air Freshener of Your Choice"
    ],
    badge: "Most Premium Service",
    popular: true
  },
  {
    id: "super-clean",
    name: "Super Clean Detail",
    description: "Comprehensive mobile detailing covering both inside and out. Ideal for vehicles needing standard stain correction and absolute hygiene.",
    carPrice: 150,
    truckPrice: 200,
    features: [
      "Extensive Exterior Hand Wash & Dry",
      "Rims, Tires & Wheel Well Wash with Tire Armor Shine",
      "Door Jamb Flush & Clean",
      "Streak-free Window Cleaning",
      "Deep Carpet, Floor Mat & Seat Shampooing",
      "Leather Seat Cleaning (Leather Conditioner Applied)",
      "Dashboard, Center Console & Door Panels Meticulously Cleaned",
      "UV Protective Vinyl Coating Layered",
      "Interior Vacuum & Decontamination"
    ],
    badge: "Best Selling Value"
  },
  {
    id: "interior-super-clean",
    name: "Interior Super Clean",
    description: "Focused exclusively on restoring the cockpit of your vehicle to day-one beauty. Deeply targets stains, allergens, dust, and odors.",
    carPrice: 100,
    truckPrice: 125,
    features: [
      "Deep Carpet & Floor Mat Hot-Water Shampooing",
      "Deep Seat Shampooing & Stain Extractions",
      "Premium Leather Clean & Professional Conditioner Gels",
      "Vinyl Cleansing of Dashboard, Console, Cupholders & Side Pockets",
      "Satin Finish Vinyl Protection Coating",
      "Complete Odor Neutralization & Vacuuming",
      "Inside Window Polish & Streak-free Finish"
    ]
  }
];

export const secondaryServices = [
  {
    id: "pressure-wash",
    name: "Pro Pressure Washing",
    description: "Professional high-PSI concrete, patio, structure, and walkway restoration services for residential properties and local business fronts.",
    rates: [
      { label: "Residential Home Exterior", price: "$100" },
      { label: "2-Story Large Home", price: "$150" },
      { label: "Driveways & Front Porches", price: "$50" },
      { label: "Patios, Balconies or Back Decks", price: "$50" }
    ],
    icon: "Sparkles"
  },
  {
    id: "car-lots",
    name: "Car Lots - Make Ready",
    description: "Volume-optimized exterior hand washing, express vacuuming, and premium vinyl protection. Perfect for local San Antonio independent dealerships and fleet managers.",
    rates: [
      { label: "Fleets & Lots Over 5 Cars", price: "Negotiable" },
      { label: "Ongoing Contract Detail", price: "Call For Rates" }
    ],
    icon: "Car"
  },
  {
    id: "addOns",
    name: "Expert Add-Ons",
    description: "Specialized services to keep your vehicle looking sharp, fresh, and secure on the road.",
    rates: [
      { label: "Window Tinting", price: "Custom Quote" },
      { label: "Pop N Lock Emergency Services", price: "Instant Quote" },
      { label: "Deep Buff & Wax Only (Hand Wash)", price: "$50 Add-on" }
    ],
    icon: "ShieldAlert"
  }
];

export const reviewsData: Review[] = [
  {
    author: "Parit Malde",
    role: "Verified Google Reviewer",
    rating: 5,
    text: "Michael did an excellent job of cleaning our car in the interior. The car was sparkling clean and he was quick to respond. All the stains on the fabric seat covers were cleaned. Friendly and efficient. Highly recommend him!",
    date: "A year ago"
  },
  {
    author: "Kirk",
    role: "Local Guide",
    rating: 5,
    text: "I was given a recommendation to follow this business on Instagram. The quality of the work is not comparable to the postings! The beige seats in my vehicle are extremely hard to clean - any residual water from a cleaning is extremely visible. Ecstatic I have found a business that is thorough, knows how to clean the material in my vehicle, great with communication, and prompt.",
    date: "3 years ago"
  },
  {
    author: "Jessica Hall",
    role: "Local Guide",
    rating: 4,
    text: "Great car wash, very pricey for a place that you do the pre-scrub yourself but my car was shiny!",
    date: "4 years ago"
  }
];

export const faqsData: FAQItem[] = [
  {
    question: "Do you come to my location, and do I need to supply water or electricity?",
    answer: "Yes! We are 100% mobile. Strictly Clean Mobile Detail brings the entire professional shop directly to your driveway, apartment complex, or workplace anywhere in San Antonio. We hook up efficiently and can operate under various mobile environments."
  },
  {
    question: "How do I request a mobile booking or dynamic detailing quote?",
    answer: "You can book directly by calling us at (210) 269-9784 or filling out our quick request form below. Since Michael responds extremely quickly, we will typically lock in an exact date and arrival estimate inside a couple of minutes."
  },
  {
    question: "Is interior shampooing and stain extraction included?",
    answer: "Yes, both our Showroom Detail and Super Clean packages include heavy-duty carpet, floor mat, and seat shampooing. We specialize in hard-to-clean materials—such as white or beige fabric seats—and guarantee that water stains and deeper residue are thoroughly extracted."
  },
  {
    question: "What environment-friendly chemicals do you use?",
    answer: "All of our cleaning chemicals, buffers, and protectants are environmentally friendly and safe for pets, children, and complex leather/vinyl finishes. We apply high-grade UV protectants and premium leather conditioners."
  },
  {
    question: "How does vehicle sizing affect pricing?",
    answer: "To keep our pricing extremely transparent, we divide bookings into Cars (Coupes, Sedans) and Trucks / SUVs / Vans. Larger cabins require extra materials and deep extraction labor, resulting in minor adjustments easily highlighted in our pricing toggle."
  },
  {
    question: "What secondary services do you offer beyond auto detailing?",
    answer: "Aside from car wash and detail, we provide expert Pressure Washing (homes, driveways, porches, patios), dealership Car Lot Make Ready details, and specialize in Window Tinting and Pop N Lock security services. Contact Michael today for custom-bundled quotes!"
  }
];
