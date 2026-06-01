export interface Stay {
  id: string;
  slug: string;
  name: string;
  location: string; // Brief location e.g. "Vrindavan"
  city: string;
  state: string;
  vibe: string;
  pricePerNight: number;
  rating: number;
  reviews: number;
  isVerified: boolean;
  description: string;
  vibeLine: string;
  images: string[];
  imageUrl: string; // Kept for backwards compatibility with existing StayCards if needed, or point to images[0]
  tags: string[];
  moods: string[];
  propertyType: string;
  amenities: string[];
  bestFor: string[];
  distanceHighlights: string[];
  vibeScore: {
    aesthetic: number;
    cleanliness: number;
    location: number;
    host: number;
    peacefulness: number;
  };
  houseRules: string[];
  cancellationPolicy: string;
  addOns: {
    id: string;
    name: string;
    price: number;
    description: string;
  }[];
}

export const stays: Stay[] = [
  {
    id: "1",
    slug: "the-vrindavan-courtyard",
    name: "The Vrindavan Courtyard",
    location: "Vrindavan",
    city: "Vrindavan",
    state: "Uttar Pradesh",
    vibe: "Spiritual, Peaceful, Architectural",
    vibeLine: "A peaceful courtyard escape near the temples, designed for families and spiritual weekends.",
    pricePerNight: 24500,
    rating: 4.9,
    reviews: 126,
    isVerified: true,
    description: "Experience the divine energy of Vrindavan in this meticulously restored heritage courtyard. Features traditional architecture blended seamlessly with modern luxury, offering a private sanctuary just moments away from the main temples.",
    images: [
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=2574&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2675&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1564507592224-2c09209594e9?q=80&w=2692&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2569&auto=format&fit=crop"
    ],
    imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=2574&auto=format&fit=crop",
    tags: ["Heritage", "Luxury", "Courtyard"],
    moods: ["Spiritual", "Family Weekend", "Spiritual Retreat", "Family-friendly", "Near temple", "Food available"],
    propertyType: "Heritage Stay",
    amenities: ["WiFi", "AC", "Parking", "Geyser", "Meals", "Temple nearby"],
    bestFor: ["Spiritual getaway", "Family stay", "Couples"],
    distanceHighlights: [
      "1.2 km from Banke Bihari Temple",
      "2.8 km from Prem Mandir",
      "15 min from Mathura Junction"
    ],
    vibeScore: {
      aesthetic: 4.9,
      cleanliness: 4.8,
      location: 5.0,
      host: 4.9,
      peacefulness: 4.7
    },
    houseRules: [
      "Check-in after 1 PM",
      "Check-out before 11 AM",
      "ID required",
      "Quiet hours after 10 PM",
      "No hidden charges",
      "Pure vegetarian only"
    ],
    cancellationPolicy: "Full refund if cancelled 7 days prior to check-in.",
    addOns: [
      { id: "a1", name: "Cab pickup", price: 1500, description: "From Mathura Railway Station" },
      { id: "a2", name: "Satvik meals", price: 2000, description: "Daily breakfast and dinner (per person)" },
      { id: "a3", name: "Darshan assistance", price: 500, description: "Guided visit to main temples" }
    ]
  },
  {
    id: "2",
    slug: "boho-villa-retreat",
    name: "Boho Villa Retreat",
    location: "Jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    vibe: "Creative, Bohemian, Relaxed",
    vibeLine: "An aesthetically curated boho villa for creative souls and intimate friend groups.",
    pricePerNight: 18000,
    rating: 4.8,
    reviews: 84,
    isVerified: true,
    description: "Step into a Pinterest board come to life. This villa features macrame details, natural light flooding through large windows, and a private plunge pool. Perfect for content creators and weekend catch-ups.",
    images: [
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1de2d966ca?q=80&w=2664&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=2674&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2670&auto=format&fit=crop"
    ],
    imageUrl: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=2670&auto=format&fit=crop",
    tags: ["Boho", "Aesthetic", "Plunge Pool"],
    moods: ["Friends Trip", "Friends Villa", "Boho Homestays", "Workation", "Pet-friendly", "Pool"],
    propertyType: "Villa",
    amenities: ["WiFi", "AC", "Pool", "Parking", "Pet-friendly", "Kitchen", "Work desk"],
    bestFor: ["Friends group", "Content creators", "Workation"],
    distanceHighlights: [
      "15 min from City Palace",
      "20 min from Hawa Mahal",
      "25 min from Jaipur Airport"
    ],
    vibeScore: {
      aesthetic: 5.0,
      cleanliness: 4.7,
      location: 4.5,
      host: 4.8,
      peacefulness: 4.6
    },
    houseRules: [
      "Check-in after 2 PM",
      "Check-out before 11 AM",
      "ID required",
      "Pet fee applies"
    ],
    cancellationPolicy: "50% refund if cancelled 14 days prior.",
    addOns: [
      { id: "b1", name: "Photoshoot setup", price: 3000, description: "Props and lighting kit" },
      { id: "b2", name: "Private chef", price: 4000, description: "Authentic Rajasthani dinner" }
    ]
  },
  {
    id: "3",
    slug: "riverside-calm-stay",
    name: "Riverside Calm Stay",
    location: "Rishikesh",
    city: "Rishikesh",
    state: "Uttarakhand",
    vibe: "Nature, Meditative, Riverfront",
    vibeLine: "Wake up to the sound of the Ganges in this serene riverfront cottage.",
    pricePerNight: 12500,
    rating: 4.9,
    reviews: 210,
    isVerified: true,
    description: "Perched right on the banks of the holy Ganges, this cottage is designed for deep relaxation. Enjoy your morning tea on the private balcony overlooking the water, or walk down to a secluded beach.",
    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2574&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=2574&auto=format&fit=crop"
    ],
    imageUrl: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2574&auto=format&fit=crop",
    tags: ["Riverfront", "Nature", "Meditation"],
    moods: ["Spiritual", "Nature", "Spiritual & Peaceful Stays", "Nature Retreats", "Couple-friendly"],
    propertyType: "Cottage",
    amenities: ["WiFi", "Balcony", "Geyser", "Meals", "Yoga Mat"],
    bestFor: ["Couples", "Spiritual getaway", "Solo travelers"],
    distanceHighlights: [
      "Direct river access",
      "2 km from Laxman Jhula",
      "30 min from Jolly Grant Airport"
    ],
    vibeScore: {
      aesthetic: 4.7,
      cleanliness: 4.9,
      location: 5.0,
      host: 4.9,
      peacefulness: 5.0
    },
    houseRules: [
      "Check-in after 1 PM",
      "Check-out before 11 AM",
      "No alcohol or non-veg food on premises",
      "Quiet hours after 9 PM"
    ],
    cancellationPolicy: "Flexible cancellation up to 5 days before.",
    addOns: [
      { id: "c1", name: "Guided meditation", price: 1000, description: "1 hour morning session" },
      { id: "c2", name: "Rafting booking", price: 1500, description: "16km stretch per person" }
    ]
  },
  {
    id: "4",
    slug: "heritage-haveli-escape",
    name: "Heritage Haveli Escape",
    location: "Mathura",
    city: "Mathura",
    state: "Uttar Pradesh",
    vibe: "Historic, Grand, Cultural",
    vibeLine: "Live like royalty in a restored 19th-century haveli.",
    pricePerNight: 21000,
    rating: 4.7,
    reviews: 92,
    isVerified: true,
    description: "A breathtaking historic property offering a glimpse into the region's royal past. Featuring intricate stone carvings, grand archways, and opulent suites.",
    images: [
      "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?q=80&w=2680&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571536802807-3cab2f694e02?q=80&w=2574&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1626266061368-46a8f578ddd6?q=80&w=2574&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=2574&auto=format&fit=crop"
    ],
    imageUrl: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2670&auto=format&fit=crop",
    tags: ["Heritage", "Luxury", "Royal"],
    moods: ["Family Weekend", "Celebration", "Celebration Stays", "Luxury Under Budget", "Family-friendly"],
    propertyType: "Heritage Stay",
    amenities: ["WiFi", "AC", "Parking", "Geyser", "Meals", "Courtyard"],
    bestFor: ["Family stay", "Celebrations"],
    distanceHighlights: [
      "10 min from Krishna Janmabhoomi",
      "5 min from Mathura Museum",
      "10 min from Mathura Junction"
    ],
    vibeScore: {
      aesthetic: 5.0,
      cleanliness: 4.6,
      location: 4.5,
      host: 4.7,
      peacefulness: 4.4
    },
    houseRules: [
      "Check-in after 2 PM",
      "Check-out before 11 AM",
      "ID required"
    ],
    cancellationPolicy: "Strict. 50% refund if cancelled 30 days prior.",
    addOns: [
      { id: "d1", name: "Private dinner", price: 3500, description: "Set up in the central courtyard" },
      { id: "d2", name: "Cab pickup", price: 1500, description: "From Delhi Airport" }
    ]
  },
  {
    id: "5",
    slug: "poolside-weekend-villa",
    name: "Poolside Weekend Villa",
    location: "Delhi NCR Outskirts",
    city: "Gurugram",
    state: "Haryana",
    vibe: "Party, Modern, Spacious",
    vibeLine: "The ultimate modern luxury villa for your next weekend celebration.",
    pricePerNight: 35000,
    rating: 4.8,
    reviews: 145,
    isVerified: true,
    description: "Spread across an acre of lush lawns, this contemporary glass-house villa features a large private pool, barbecue area, and an entertainment lounge. Designed for celebrations and large groups.",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2675&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2670&auto=format&fit=crop"
    ],
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop",
    tags: ["Party", "Pool", "Modern"],
    moods: ["Celebration", "Friends Trip", "Pool Villas", "Celebration Stays", "Pool", "Parking"],
    propertyType: "Villa",
    amenities: ["WiFi", "AC", "Pool", "Parking", "Kitchen", "BBQ", "Music System"],
    bestFor: ["Friends group", "Celebrations", "Family stay"],
    distanceHighlights: [
      "45 min from Cyber Hub",
      "1 hour from Delhi Airport"
    ],
    vibeScore: {
      aesthetic: 4.8,
      cleanliness: 4.8,
      location: 4.6,
      host: 4.9,
      peacefulness: 4.5
    },
    houseRules: [
      "Check-in after 2 PM",
      "Check-out before 11 AM",
      "ID required for all guests",
      "No loud music outdoors after 10 PM"
    ],
    cancellationPolicy: "No refund if cancelled within 14 days.",
    addOns: [
      { id: "e1", name: "Birthday decoration", price: 2500, description: "Balloons and floral setup" },
      { id: "e2", name: "Live BBQ Chef", price: 5000, description: "Chef for 4 hours (ingredients extra)" }
    ]
  },
  {
    id: "6",
    slug: "earthwood-retreat",
    name: "Earthwood Retreat",
    location: "Manali",
    city: "Manali",
    state: "Himachal Pradesh",
    vibe: "Cozy, Wooden, Mountain View",
    vibeLine: "A cozy wooden chalet nestled amidst apple orchards with panoramic snow-peak views.",
    pricePerNight: 15000,
    rating: 4.9,
    reviews: 178,
    isVerified: true,
    description: "Escape the city to this beautiful A-frame wooden cabin. Surrounded by apple orchards, it offers unobstructed views of the Himalayas. Features a fireplace and a glass-fronted bedroom.",
    images: [
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2574&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=2665&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2574&auto=format&fit=crop"
    ],
    imageUrl: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2670&auto=format&fit=crop",
    tags: ["Mountains", "Cozy", "Wooden"],
    moods: ["Romantic", "Nature", "Romantic Escapes", "Nature Retreats", "Couple-friendly", "Workation-ready"],
    propertyType: "Cottage",
    amenities: ["WiFi", "Heater", "Fireplace", "Parking", "Balcony", "Meals"],
    bestFor: ["Couples", "Workation", "Solo travelers"],
    distanceHighlights: [
      "15 min from Mall Road",
      "20 min from Solang Valley",
      "1 hour from Kullu Airport"
    ],
    vibeScore: {
      aesthetic: 5.0,
      cleanliness: 4.8,
      location: 4.9,
      host: 4.9,
      peacefulness: 5.0
    },
    houseRules: [
      "Check-in after 1 PM",
      "Check-out before 11 AM",
      "ID required",
      "No smoking indoors"
    ],
    cancellationPolicy: "Flexible cancellation up to 7 days before.",
    addOns: [
      { id: "f1", name: "Bonfire setup", price: 800, description: "Wood and seating arranged" },
      { id: "f2", name: "Cab pickup", price: 2000, description: "From Kullu Airport" }
    ]
  },
  {
    id: "7",
    slug: "french-quarter-apartment",
    name: "French Quarter Apartment",
    location: "Pondicherry",
    city: "Pondicherry",
    state: "Puducherry",
    vibe: "Colonial, Artistic, Vibrant",
    vibeLine: "A mustard-yellow colonial apartment in the heart of White Town.",
    pricePerNight: 9500,
    rating: 4.7,
    reviews: 112,
    isVerified: true,
    description: "Experience the charm of Pondicherry in this restored colonial apartment. High ceilings, vintage furniture, and a sunlit balcony overlooking a bougainvillea-lined street. Walk to the best cafes and the promenade.",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2574&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=2674&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1de2d966ca?q=80&w=2664&auto=format&fit=crop"
    ],
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2574&auto=format&fit=crop",
    tags: ["Colonial", "Aesthetic", "Central"],
    moods: ["Romantic", "Friends Trip", "Workation", "Couple-friendly"],
    propertyType: "Apartment",
    amenities: ["WiFi", "AC", "Kitchen", "Work desk", "Balcony"],
    bestFor: ["Couples", "Friends group", "Workation"],
    distanceHighlights: [
      "5 min walk to Promenade Beach",
      "2 min walk to Aurobindo Ashram",
      "Surrounded by cafes"
    ],
    vibeScore: {
      aesthetic: 4.9,
      cleanliness: 4.8,
      location: 5.0,
      host: 4.6,
      peacefulness: 4.3
    },
    houseRules: [
      "Check-in after 2 PM",
      "Check-out before 11 AM",
      "ID required",
      "No parties"
    ],
    cancellationPolicy: "50% refund if cancelled 7 days prior.",
    addOns: [
      { id: "g1", name: "Bicycle rental", price: 300, description: "Per day, classic bicycle" }
    ]
  }
];
