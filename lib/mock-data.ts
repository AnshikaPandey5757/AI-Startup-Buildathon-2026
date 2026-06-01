export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
  category: string;
}

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  service: string;
}

export interface Salon {
  id: string;
  name: string;
  tagline: string;
  city: string;
  area: string;
  address: string;
  category: string[];
  rating: number;
  reviewCount: number;
  priceRange: "₹" | "₹₹" | "₹₹₹";
  services: Service[];
  images: string[];
  phone: string;
  whatsapp: string;
  featured: boolean;
  tags: string[];
  reviews: Review[];
  openTime: string;
  closeTime: string;
}

export interface Booking {
  id: string;
  salonId: string;
  salonName: string;
  salonImage: string;
  service: string;
  servicePrice: number;
  date: string;
  timeSlot: string;
  status: "confirmed" | "pending" | "cancelled" | "completed";
  area: string;
}

// ─── Salons ───────────────────────────────────────────────────────────────────

export const salons: Salon[] = [
  {
    id: "the-luxe-atelier",
    name: "The Luxe Atelier",
    tagline: "Where every strand tells a story",
    city: "Mumbai",
    area: "Bandra West",
    address: "14th Road, Khar West, Mumbai 400052",
    category: ["Bridal", "Hair", "Makeup"],
    rating: 4.9,
    reviewCount: 287,
    priceRange: "₹₹₹",
    featured: true,
    openTime: "10:00",
    closeTime: "20:00",
    phone: "+91 98200 11234",
    whatsapp: "919820011234",
    tags: ["Luxury", "Bridal", "Award-winning"],
    images: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&h=600&fit=crop&auto=format&q=80",
    ],
    services: [
      { id: "s1", name: "Bridal Package (Full)", price: 45000, duration: "8 hrs", description: "Complete bridal makeover — hair, makeup, draping, pre-bridal facials.", category: "Bridal" },
      { id: "s2", name: "Pre-Bridal Package", price: 18000, duration: "3 sessions", description: "Three-session glow-up kit with facials, threading, and waxing.", category: "Bridal" },
      { id: "s3", name: "Hair Color (Global)", price: 4500, duration: "2.5 hrs", description: "Premium salon-grade global color with conditioning treatment.", category: "Hair" },
      { id: "s4", name: "Keratin Smoothening", price: 8000, duration: "3 hrs", description: "Brazilian keratin treatment for silky, frizz-free hair.", category: "Hair" },
      { id: "s5", name: "Party Makeup", price: 3500, duration: "1.5 hrs", description: "Glamorous makeup for events, parties, and functions.", category: "Makeup" },
      { id: "s6", name: "HydraFacial", price: 3200, duration: "1 hr", description: "Deep cleansing, exfoliation & hydration in one session.", category: "Skin" },
    ],
    reviews: [
      { id: "r1", userName: "Priya Sharma", userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80", rating: 5, comment: "Absolutely stunning results for my wedding! The team at Luxe Atelier made me feel like royalty. Every detail was perfect.", date: "2025-04-12", service: "Bridal Package" },
      { id: "r2", userName: "Aarti Mehta", userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80", rating: 5, comment: "Best keratin treatment I've had in Mumbai. My hair has never looked this good. Worth every rupee!", date: "2025-03-28", service: "Keratin Smoothening" },
      { id: "r3", userName: "Sunita Kapoor", userAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&q=80", rating: 5, comment: "The HydraFacial completely transformed my skin. The staff is knowledgeable and the ambience is divine.", date: "2025-03-14", service: "HydraFacial" },
    ],
  },

  {
    id: "bliss-salon-spa",
    name: "Bliss Salon & Spa",
    tagline: "Surrender to serenity",
    city: "Mumbai",
    area: "Juhu",
    address: "JVPD Scheme, Juhu, Mumbai 400049",
    category: ["Spa", "Wellness", "Hair"],
    rating: 4.7,
    reviewCount: 412,
    priceRange: "₹₹₹",
    featured: true,
    openTime: "09:00",
    closeTime: "21:00",
    phone: "+91 98200 22345",
    whatsapp: "919820022345",
    tags: ["Spa", "Relaxation", "Couples"],
    images: [
      "https://images.unsplash.com/photo-1583416750470-965b2707b355?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1620756236308-65c3ef5d25f3?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop&auto=format&q=80",
    ],
    services: [
      { id: "s1", name: "Full Body Swedish Massage", price: 4500, duration: "1.5 hrs", description: "Relaxing Swedish massage targeting tension and improving circulation.", category: "Spa" },
      { id: "s2", name: "Couple Spa Ritual", price: 9800, duration: "2.5 hrs", description: "Private couple suite with body scrub, massage & rose bath.", category: "Spa" },
      { id: "s3", name: "Hair Spa Treatment", price: 2200, duration: "1 hr", description: "Deep conditioning hair spa with scalp massage and nourishing mask.", category: "Hair" },
      { id: "s4", name: "Manicure & Pedicure", price: 1800, duration: "1.5 hrs", description: "Classic mani-pedi with exfoliation and moisturising treatment.", category: "Nails" },
      { id: "s5", name: "Aromatherapy Massage", price: 3800, duration: "1.5 hrs", description: "Customised essential oil therapy for deep relaxation.", category: "Spa" },
      { id: "s6", name: "Gold Facial", price: 3500, duration: "1 hr", description: "Luxurious 24K gold infused facial for radiant skin.", category: "Skin" },
    ],
    reviews: [
      { id: "r1", userName: "Neha Joshi", userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&q=80", rating: 5, comment: "The couple spa experience was absolutely magical. Perfect for anniversaries. The ambience is next level!", date: "2025-04-20", service: "Couple Spa Ritual" },
      { id: "r2", userName: "Rahul Verma", userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80", rating: 4, comment: "Great Swedish massage. The therapist really knew pressure points well. Will definitely return.", date: "2025-04-05", service: "Full Body Swedish Massage" },
      { id: "r3", userName: "Deepika Nair", userAvatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&q=80", rating: 5, comment: "Gold facial left my skin glowing for days. The products used are top-notch and results are visible.", date: "2025-03-20", service: "Gold Facial" },
    ],
  },

  {
    id: "studio-one-hair",
    name: "Studio One Hair",
    tagline: "Crafting confidence, one cut at a time",
    city: "Mumbai",
    area: "Andheri West",
    address: "Lokhandwala Complex, Andheri West, Mumbai 400053",
    category: ["Hair", "Color", "Styling"],
    rating: 4.6,
    reviewCount: 893,
    priceRange: "₹₹",
    featured: true,
    openTime: "10:00",
    closeTime: "20:30",
    phone: "+91 98200 33456",
    whatsapp: "919820033456",
    tags: ["Popular", "Hair Expert", "Color Specialist"],
    images: [
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop&auto=format&q=80",
    ],
    services: [
      { id: "s1", name: "Haircut & Style (Women)", price: 900, duration: "1 hr", description: "Precision cut with blow-dry and styling by senior stylist.", category: "Hair" },
      { id: "s2", name: "Haircut (Men)", price: 500, duration: "45 min", description: "Classic or modern cut tailored to your face shape.", category: "Hair" },
      { id: "s3", name: "Global Color", price: 2800, duration: "2.5 hrs", description: "Single-process global hair color using Wella / L'Oréal.", category: "Color" },
      { id: "s4", name: "Highlights / Balayage", price: 4500, duration: "3 hrs", description: "Hand-painted highlights or balayage for natural dimension.", category: "Color" },
      { id: "s5", name: "Smoothening / Straightening", price: 6000, duration: "3.5 hrs", description: "Advanced smoothening treatment for frizz-free straight hair.", category: "Treatment" },
      { id: "s6", name: "Hair Spa", price: 1400, duration: "1 hr", description: "Nourishing hair spa with steam and deep conditioning mask.", category: "Treatment" },
    ],
    reviews: [
      { id: "r1", userName: "Kiran Patel", userAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&q=80", rating: 5, comment: "Best balayage in Mumbai! The technique is flawless and the result looks incredibly natural. Highly recommend.", date: "2025-04-25", service: "Highlights / Balayage" },
      { id: "r2", userName: "Meera Singh", userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80", rating: 4, comment: "Great haircut, understands exactly what you want. Fair pricing for the quality you get.", date: "2025-04-10", service: "Haircut & Style" },
    ],
  },

  {
    id: "the-grooming-club",
    name: "The Grooming Club",
    tagline: "Refined grooming for the modern gentleman",
    city: "Mumbai",
    area: "Colaba",
    address: "Colaba Causeway, Mumbai 400005",
    category: ["Grooming", "Beard", "Barber"],
    rating: 4.8,
    reviewCount: 564,
    priceRange: "₹₹",
    featured: false,
    openTime: "09:30",
    closeTime: "20:00",
    phone: "+91 98200 44567",
    whatsapp: "919820044567",
    tags: ["Men's Grooming", "Barber", "Classic"],
    images: [
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?w=800&h=600&fit=crop&auto=format&q=80",
    ],
    services: [
      { id: "s1", name: "Classic Haircut", price: 650, duration: "45 min", description: "Precision scissor cut with hot towel finish and styling.", category: "Hair" },
      { id: "s2", name: "Royal Shave", price: 550, duration: "45 min", description: "Hot towel, straight razor shave with pre/post shave treatment.", category: "Grooming" },
      { id: "s3", name: "Beard Design & Trim", price: 400, duration: "30 min", description: "Expert beard shaping, outlining and conditioning.", category: "Grooming" },
      { id: "s4", name: "Face Cleanup", price: 800, duration: "1 hr", description: "Deep cleanse, scrub, face pack and moisturising for men.", category: "Skin" },
      { id: "s5", name: "Head Massage", price: 600, duration: "45 min", description: "Therapeutic scalp and head massage with warm oil.", category: "Wellness" },
      { id: "s6", name: "The Works (Groom Package)", price: 2200, duration: "2 hrs", description: "Haircut + shave + cleanup + head massage — full treatment.", category: "Package" },
    ],
    reviews: [
      { id: "r1", userName: "Vikram Malhotra", userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&q=80", rating: 5, comment: "The Royal Shave experience is unlike anything else in Mumbai. Feels straight out of a gentlemen's club.", date: "2025-04-22", service: "Royal Shave" },
      { id: "r2", userName: "Arjun Nair", userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&q=80", rating: 5, comment: "Best beard trim in the city. The guy knows beard shaping like no one else. I come every 2 weeks.", date: "2025-04-08", service: "Beard Design & Trim" },
    ],
  },

  {
    id: "nails-and-beyond",
    name: "Nails & Beyond",
    tagline: "Your canvas, our craft",
    city: "Mumbai",
    area: "Powai",
    address: "Galleria Mall, Powai, Mumbai 400076",
    category: ["Nail Art", "Extensions", "Pedicure"],
    rating: 4.7,
    reviewCount: 736,
    priceRange: "₹₹",
    featured: false,
    openTime: "10:00",
    closeTime: "21:00",
    phone: "+91 98200 55678",
    whatsapp: "919820055678",
    tags: ["Nail Art", "Gel Nails", "Extensions"],
    images: [
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&h=600&fit=crop&auto=format&q=80",
    ],
    services: [
      { id: "s1", name: "Gel Manicure", price: 1500, duration: "1.5 hrs", description: "Long-lasting gel polish with cuticle care and hand massage.", category: "Manicure" },
      { id: "s2", name: "Nail Extensions (Full Set)", price: 2500, duration: "2 hrs", description: "Acrylic or gel extensions with custom shape and finish.", category: "Extensions" },
      { id: "s3", name: "Nail Art (per nail)", price: 200, duration: "Varies", description: "Custom nail art designs — florals, ombre, geometric, 3D.", category: "Nail Art" },
      { id: "s4", name: "Pedicure (Luxury)", price: 1800, duration: "1.5 hrs", description: "Deep soak, scrub, mask, callus removal and massage.", category: "Pedicure" },
      { id: "s5", name: "Bridal Nail Package", price: 6500, duration: "3 hrs", description: "Custom bridal nails — extensions, art, gel polish, all 20 nails.", category: "Bridal" },
      { id: "s6", name: "Nail Repair & Fill", price: 800, duration: "1 hr", description: "Fill-in or repair for existing gel/acrylic extensions.", category: "Extensions" },
    ],
    reviews: [
      { id: "r1", userName: "Ritika Gupta", userAvatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&q=80", rating: 5, comment: "The nail art here is on another level! Got custom florals for my friend's wedding and received so many compliments.", date: "2025-04-18", service: "Nail Art" },
      { id: "r2", userName: "Pooja Shah", userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80", rating: 4, comment: "Gel manicure lasted 3 weeks without chipping! Amazing quality and the staff is super friendly.", date: "2025-04-02", service: "Gel Manicure" },
    ],
  },

  {
    id: "serenity-wellness-spa",
    name: "Serenity Wellness Spa",
    tagline: "Ancient wisdom, modern luxury",
    city: "Mumbai",
    area: "Worli",
    address: "Worli Sea Face, Mumbai 400018",
    category: ["Spa", "Ayurveda", "Massage"],
    rating: 4.8,
    reviewCount: 321,
    priceRange: "₹₹₹",
    featured: true,
    openTime: "09:00",
    closeTime: "21:00",
    phone: "+91 98200 66789",
    whatsapp: "919820066789",
    tags: ["Ayurveda", "Luxury Spa", "Wellness"],
    images: [
      "https://images.unsplash.com/photo-1620756236308-65c3ef5d25f3?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1583416750470-965b2707b355?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&fit=crop&auto=format&q=80",
    ],
    services: [
      { id: "s1", name: "Abhyanga (Ayurvedic Massage)", price: 5500, duration: "1.5 hrs", description: "Traditional four-hand Abhyanga with medicated herbal oils.", category: "Ayurveda" },
      { id: "s2", name: "Shirodhara", price: 4800, duration: "1.5 hrs", description: "Continuous warm oil stream on forehead for deep calm and clarity.", category: "Ayurveda" },
      { id: "s3", name: "Couple Spa Escape", price: 10800, duration: "3 hrs", description: "Private couple suite — body wrap, Abhyanga, flower bath, tea.", category: "Couple" },
      { id: "s4", name: "Deep Tissue Massage", price: 4200, duration: "1.5 hrs", description: "Therapeutic deep tissue for muscle knots and chronic tension.", category: "Massage" },
      { id: "s5", name: "Ayurvedic Facial", price: 3200, duration: "1 hr", description: "Herbal face pack, marma massage and natural ingredients.", category: "Skin" },
      { id: "s6", name: "Panchakarma (1 day)", price: 12000, duration: "Full day", description: "Comprehensive Ayurvedic detox and rejuvenation program.", category: "Ayurveda" },
    ],
    reviews: [
      { id: "r1", userName: "Dr. Kavitha Rao", userAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&q=80", rating: 5, comment: "The Shirodhara experience was genuinely transformative. I came in with migraines and left feeling completely at peace.", date: "2025-04-15", service: "Shirodhara" },
      { id: "r2", userName: "Anil Mehta", userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&q=80", rating: 5, comment: "Did the Couple Spa Escape for our anniversary — couldn't have picked a better experience. Pure luxury.", date: "2025-03-30", service: "Couple Spa Escape" },
    ],
  },

  {
    id: "hair-couture-studio",
    name: "Hair Couture Studio",
    tagline: "Where hair becomes art",
    city: "Mumbai",
    area: "Malabar Hill",
    address: "Walkeshwar Road, Malabar Hill, Mumbai 400006",
    category: ["Hair", "Bridal", "Color"],
    rating: 4.9,
    reviewCount: 198,
    priceRange: "₹₹₹",
    featured: false,
    openTime: "10:00",
    closeTime: "19:30",
    phone: "+91 98200 77890",
    whatsapp: "919820077890",
    tags: ["Elite", "Bridal Hair", "Color Expert"],
    images: [
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&h=600&fit=crop&auto=format&q=80",
    ],
    services: [
      { id: "s1", name: "Bridal Hair Styling", price: 15000, duration: "3 hrs", description: "Customised bridal hair with extensions, pins, accessories.", category: "Bridal" },
      { id: "s2", name: "Creative Color", price: 6500, duration: "3 hrs", description: "Custom fashion colors — vivid, pastels, rainbow, smoky tones.", category: "Color" },
      { id: "s3", name: "Luxury Cut & Finish", price: 2500, duration: "1.5 hrs", description: "Precision haircut by master stylist with scalp treatment.", category: "Hair" },
      { id: "s4", name: "Olaplex Treatment", price: 5500, duration: "2 hrs", description: "Bond-building treatment to repair and strengthen damaged hair.", category: "Treatment" },
      { id: "s5", name: "Hair Extensions", price: 18000, duration: "3 hrs", description: "Premium Remy hair extensions — clip-in, tape, or fusion.", category: "Extensions" },
      { id: "s6", name: "Scalp Detox Ritual", price: 3500, duration: "1.5 hrs", description: "Deep scalp cleanse, micro-needling and serum infusion.", category: "Treatment" },
    ],
    reviews: [
      { id: "r1", userName: "Ishaan Chawla", userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80", rating: 5, comment: "Creative color specialists! Got a stunning smoky silver and the technique is impeccable. Best in Mumbai.", date: "2025-04-28", service: "Creative Color" },
    ],
  },

  {
    id: "glow-studio-versova",
    name: "Glow Studio",
    tagline: "Reveal your natural radiance",
    city: "Mumbai",
    area: "Versova",
    address: "Four Bungalows, Versova, Andheri West, Mumbai 400061",
    category: ["Skincare", "Facial", "Makeup"],
    rating: 4.5,
    reviewCount: 521,
    priceRange: "₹₹",
    featured: false,
    openTime: "10:00",
    closeTime: "20:00",
    phone: "+91 98200 88901",
    whatsapp: "919820088901",
    tags: ["Skincare", "Facials", "Affordable Luxury"],
    images: [
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=600&fit=crop&auto=format&q=80",
    ],
    services: [
      { id: "s1", name: "HydraFacial", price: 3500, duration: "1 hr", description: "Medical-grade HydraFacial for deep cleansing and hydration.", category: "Facial" },
      { id: "s2", name: "Basic Cleanup", price: 800, duration: "45 min", description: "Cleansing, steam, blackhead removal, pack and moisturiser.", category: "Facial" },
      { id: "s3", name: "LED Light Therapy Facial", price: 2200, duration: "1 hr", description: "Red and blue LED therapy for anti-aging and acne control.", category: "Facial" },
      { id: "s4", name: "Threading (Full Face)", price: 250, duration: "20 min", description: "Eyebrow, upper lip and chin threading with aloe soothing.", category: "Grooming" },
      { id: "s5", name: "Party Makeup", price: 2500, duration: "1 hr", description: "Flawless airbrush or HD makeup for events.", category: "Makeup" },
      { id: "s6", name: "Waxing (Full Body)", price: 2800, duration: "1.5 hrs", description: "Full body wax using Rica or chocolate wax.", category: "Grooming" },
    ],
    reviews: [
      { id: "r1", userName: "Shweta Iyer", userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80", rating: 5, comment: "HydraFacial gave me the most incredible glass-skin glow. The therapist was skilled and explained every step.", date: "2025-04-19", service: "HydraFacial" },
    ],
  },

  {
    id: "the-mens-den",
    name: "The Men's Den",
    tagline: "Your daily ritual, perfected",
    city: "Mumbai",
    area: "Lower Parel",
    address: "Phoenix Mills, Lower Parel, Mumbai 400013",
    category: ["Grooming", "Barber", "Spa"],
    rating: 4.6,
    reviewCount: 678,
    priceRange: "₹₹",
    featured: false,
    openTime: "09:00",
    closeTime: "21:00",
    phone: "+91 98200 99012",
    whatsapp: "919820099012",
    tags: ["Men's Grooming", "Modern Barber", "Facial"],
    images: [
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?w=800&h=600&fit=crop&auto=format&q=80",
    ],
    services: [
      { id: "s1", name: "Fade Haircut", price: 550, duration: "45 min", description: "Skin/taper fade with scissors on top. Modern finish.", category: "Hair" },
      { id: "s2", name: "Beard Grooming", price: 400, duration: "30 min", description: "Precision beard trim, outline, hot towel and beard oil.", category: "Grooming" },
      { id: "s3", name: "Men's Facial", price: 1200, duration: "1 hr", description: "Anti-tan, anti-acne or brightening facial for men.", category: "Skin" },
      { id: "s4", name: "Head & Shoulder Massage", price: 700, duration: "45 min", description: "De-stress massage with warm oil on scalp, neck and shoulders.", category: "Wellness" },
      { id: "s5", name: "The Den Special", price: 2000, duration: "2 hrs", description: "Fade cut + beard + facial + head massage — complete grooming.", category: "Package" },
      { id: "s6", name: "D-Tan Treatment", price: 900, duration: "1 hr", description: "Full face and neck de-tan with brightening pack.", category: "Skin" },
    ],
    reviews: [
      { id: "r1", userName: "Siddharth Roy", userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&q=80", rating: 5, comment: "The Den Special package is incredible value. Best grooming experience in Lower Parel. Always come here.", date: "2025-04-24", service: "The Den Special" },
    ],
  },

  {
    id: "bridal-bliss-santacruz",
    name: "Bridal Bliss",
    tagline: "Your most beautiful day, made perfect",
    city: "Mumbai",
    area: "Santacruz West",
    address: "Perry Road, Santacruz West, Mumbai 400054",
    category: ["Bridal", "Makeup", "Hair"],
    rating: 4.8,
    reviewCount: 145,
    priceRange: "₹₹₹",
    featured: true,
    openTime: "09:00",
    closeTime: "19:00",
    phone: "+91 98200 10123",
    whatsapp: "919820010123",
    tags: ["Bridal Specialists", "Luxury", "Mehendi"],
    images: [
      "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=600&fit=crop&auto=format&q=80",
    ],
    services: [
      { id: "s1", name: "Full Bridal Package", price: 55000, duration: "10 hrs", description: "Complete bridal experience — pre-bridal + D-day hair + makeup + draping.", category: "Bridal" },
      { id: "s2", name: "Bridal Makeup (D-day)", price: 22000, duration: "4 hrs", description: "Airbrush HD bridal makeup with lashes and touch-up kit.", category: "Makeup" },
      { id: "s3", name: "Bridal Hair Styling", price: 12000, duration: "2.5 hrs", description: "Elaborate bridal hair — bun, braids or open style with accessories.", category: "Hair" },
      { id: "s4", name: "Mehendi (Bridal Full)", price: 6500, duration: "4 hrs", description: "Intricate full hand + feet mehendi with premium cone.", category: "Mehendi" },
      { id: "s5", name: "Trial Makeup & Hair", price: 8000, duration: "3 hrs", description: "Pre-wedding trial for finalising the D-day look.", category: "Bridal" },
      { id: "s6", name: "Bridesmaid Package (4 pax)", price: 20000, duration: "6 hrs", description: "Makeup and hair for 4 bridesmaids with coordinated look.", category: "Bridal" },
    ],
    reviews: [
      { id: "r1", userName: "Ananya Kapoor", userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80", rating: 5, comment: "Made me look absolutely ethereal on my wedding day! Every guest couldn't stop complimenting. Pure perfection.", date: "2025-04-30", service: "Full Bridal Package" },
      { id: "r2", userName: "Sneha Rao", userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&q=80", rating: 5, comment: "The mehendi artist is extraordinarily talented. Got the most intricate design and it lasted beautifully.", date: "2025-04-14", service: "Mehendi (Bridal Full)" },
    ],
  },
];

// ─── Bookings (Mock User Bookings) ────────────────────────────────────────────

export const myBookings: Booking[] = [
  {
    id: "bk-001",
    salonId: "the-luxe-atelier",
    salonName: "The Luxe Atelier",
    salonImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop&q=80",
    service: "HydraFacial",
    servicePrice: 3200,
    date: "2026-06-08",
    timeSlot: "11:00 AM",
    status: "confirmed",
    area: "Bandra West",
  },
  {
    id: "bk-002",
    salonId: "bliss-salon-spa",
    salonName: "Bliss Salon & Spa",
    salonImage: "https://images.unsplash.com/photo-1583416750470-965b2707b355?w=400&h=300&fit=crop&q=80",
    service: "Full Body Swedish Massage",
    servicePrice: 4500,
    date: "2026-06-15",
    timeSlot: "03:00 PM",
    status: "pending",
    area: "Juhu",
  },
  {
    id: "bk-003",
    salonId: "studio-one-hair",
    salonName: "Studio One Hair",
    salonImage: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=400&h=300&fit=crop&q=80",
    service: "Highlights / Balayage",
    servicePrice: 4500,
    date: "2026-05-10",
    timeSlot: "12:00 PM",
    status: "completed",
    area: "Andheri West",
  },
  {
    id: "bk-004",
    salonId: "the-grooming-club",
    salonName: "The Grooming Club",
    salonImage: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&h=300&fit=crop&q=80",
    service: "Royal Shave",
    servicePrice: 550,
    date: "2026-04-22",
    timeSlot: "10:00 AM",
    status: "completed",
    area: "Colaba",
  },
];

export const savedSalons = salons.filter((s) =>
  ["the-luxe-atelier", "bliss-salon-spa", "serenity-wellness-spa"].includes(s.id)
);

// ─── Categories ───────────────────────────────────────────────────────────────

export const categories = [
  { name: "Hair",      emoji: "💇",  color: "from-[#7C1D35] to-[#B5304A]", count: 142 },
  { name: "Bridal",   emoji: "👑",  color: "from-[#C9952A] to-[#E8C850]", count: 48  },
  { name: "Grooming", emoji: "🪒",  color: "from-[#1D4A7C] to-[#2E7ABF]", count: 85  },
  { name: "Spa",      emoji: "💆",  color: "from-[#3D3B7A] to-[#6E6EB5]", count: 67  },
  { name: "Nail Art", emoji: "💅",  color: "from-[#7C1D55] to-[#B5304A]", count: 93  },
  { name: "Skincare", emoji: "✨",  color: "from-[#2A6B3E] to-[#4A9E6B]", count: 76  },
];

// ─── Areas ────────────────────────────────────────────────────────────────────

export const mumbaiAreas = [
  "Bandra West", "Juhu", "Andheri West", "Colaba", "Worli",
  "Powai", "Malabar Hill", "Versova", "Lower Parel", "Santacruz West",
  "Dadar", "Matunga", "Kurla", "Borivali", "Malad",
];

// ─── Time Slots ───────────────────────────────────────────────────────────────

export const generateTimeSlots = (): { time: string; available: boolean }[] => {
  const slots = [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM",
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
    "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM",
    "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM",
  ];
  const bookedIndices = [1, 3, 7, 9, 12, 16];
  return slots.map((time, i) => ({ time, available: !bookedIndices.includes(i) }));
};
