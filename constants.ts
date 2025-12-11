import { Product, Category, CategoryId } from './types';

export const CATEGORIES: Category[] = [
  {
    id: CategoryId.MOBILITY,
    name: 'Mobility Aids',
    description: 'Canes, crutches, walkers, wheelchairs, and scooters for independence.',
    imageUrl: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=800', // Elderly hands on walker
  },
  {
    id: CategoryId.SUPPORTS,
    name: 'Supports & Braces',
    description: 'Wrist, knee, ankle, back, and pregnancy supports.',
    imageUrl: 'https://images.unsplash.com/photo-1544118029-79d19a1240c5?auto=format&fit=crop&q=80&w=800', // Runner/Fitness support
  },
  {
    id: CategoryId.COMPRESSION,
    name: 'Compression Stockings',
    description: 'JOBST® knee-high, thigh-high, and maternity compression wear.',
    imageUrl: 'https://images.unsplash.com/photo-1605252814897-4b67958992bd?auto=format&fit=crop&q=80&w=800', // Putting on socks
  },
  {
    id: CategoryId.BATHROOM,
    name: 'Bathroom Safety',
    description: 'Bath benches, grab bars, commodes, and raised toilet seats.',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800', // Clean bathroom
  },
  {
    id: CategoryId.URBAN_POLES,
    name: 'Urban Poles',
    description: 'Walking poles for fitness, rehabilitation, and balance.',
    imageUrl: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&q=80&w=800', // Hiking poles
  },
];

export const PRODUCTS: Product[] = [
  // --- MOBILITY AIDS ---
  {
    id: 'm1',
    name: 'Foldable Aluminum Walker',
    category: CategoryId.MOBILITY,
    description: 'Lightweight walker with dual-button folding mechanism.',
    longDescription: 'A standard aluminum walker designed for stability and ease of use. Features a dual-button release mechanism for easy folding, making it perfect for transport. Height adjustable legs ensure a custom fit.',
    priceRange: '$80 - $150',
    features: ['Lightweight aluminum frame', 'Dual-button folding', 'Height adjustable (32" - 39")', 'Slip-resistant rubber tips'],
    imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600',
    useCases: ['Post-surgery', 'Balance assistance', 'Indoor mobility'],
    specs: { 'Weight Capacity': '300 lbs', 'Product Weight': '6 lbs', 'Material': 'Aluminum' }
  },
  {
    id: 'm2',
    name: 'Transport Wheelchair',
    category: CategoryId.MOBILITY,
    description: 'Compact and lightweight chair for easy patient transport.',
    longDescription: 'Designed for caregivers, this transport chair is significantly lighter than standard wheelchairs. It folds down for storage in car trunks and features swing-away footrests for easy transfers.',
    priceRange: '$250 - $400',
    features: ['Lightweight steel frame', 'Fold-down backrest', 'Swing-away footrests', 'Seat belt included'],
    imageUrl: 'https://images.unsplash.com/photo-1574068469888-26f59ac2b3b8?auto=format&fit=crop&q=80&w=600',
    useCases: ['Travel', 'Doctor visits', 'Short-term mobility'],
    specs: { 'Weight Capacity': '250 lbs', 'Seat Width': '19 inches', 'Weight': '19 lbs' }
  },
  {
    id: 'm3',
    name: '4-Wheel Mobility Scooter',
    category: CategoryId.MOBILITY,
    description: 'Electric scooter for outdoor independence and long distances.',
    longDescription: 'Reclaim your outdoor independence with this sturdy 4-wheel scooter. Features a comfortable swivel seat, front basket, and long-lasting battery. Disassembles into pieces for transport.',
    priceRange: '$1,500 - $3,000',
    features: ['Range up to 15 miles', 'Swivel captain seat', 'Front basket', 'Delta tiller'],
    imageUrl: 'https://images.unsplash.com/photo-1596425101036-7917c7689945?auto=format&fit=crop&q=80&w=600',
    useCases: ['Shopping', 'Outdoor parks', 'Community travel'],
    specs: { 'Max Speed': '5 mph', 'Battery': '12Ah', 'Weight Capacity': '300 lbs' }
  },
  {
    id: 'm4',
    name: 'Adjustable Offset Cane',
    category: CategoryId.MOBILITY,
    description: 'Ergonomic cane with comfortable grip and strap.',
    longDescription: 'The offset handle design distributes weight evenly over the cane shaft for greater stability. Includes a soft foam grip and a wrist strap to prevent dropping.',
    priceRange: '$30 - $60',
    features: ['Offset handle design', 'Soft foam grip', 'Height adjustable', 'Wrist strap included'],
    imageUrl: 'https://images.unsplash.com/photo-1563812282-3cc1d48c8b6e?auto=format&fit=crop&q=80&w=600',
    useCases: ['Mild balance issues', 'Leg injury recovery', 'Walking aid'],
    specs: { 'Height': '29" - 38"', 'Tip Size': '3/4 inch', 'Material': 'Aluminum' }
  },

  // --- SUPPORTS & BRACES ---
  {
    id: 's1',
    name: 'Stabilizing Wrist Brace',
    category: CategoryId.SUPPORTS,
    description: 'Rigid support for carpal tunnel and sprains.',
    longDescription: 'Features a metal splint to immobilize the wrist in a neutral position, promoting healing for sprains, strains, and Carpal Tunnel Syndrome. Breathable fabric ensures all-day comfort.',
    priceRange: '$30 - $50',
    features: ['Removable metal splint', 'Adjustable velcro straps', 'Breathable mesh'],
    imageUrl: 'https://images.unsplash.com/photo-1618939304348-25102c9535e8?auto=format&fit=crop&q=80&w=600',
    useCases: ['Carpal Tunnel', 'Wrist sprains', 'Tendonitis'],
    specs: { 'Size': 'S/M/L', 'Side': 'Left or Right', 'Material': 'Neoprene/Nylon' }
  },
  {
    id: 's2',
    name: 'Hinged Knee Brace',
    category: CategoryId.SUPPORTS,
    description: 'Advanced support for ligament stability (ACL/MCL).',
    longDescription: 'Provides maximum support with dual hinges to prevent hyperextension. Ideal for active recovery from ligament injuries or for arthritis support during activity.',
    priceRange: '$80 - $150',
    features: ['Dual polycentric hinges', 'Open patella design', 'Compression material'],
    imageUrl: 'https://images.unsplash.com/photo-1590301157922-384310a0e91a?auto=format&fit=crop&q=80&w=600',
    useCases: ['ACL/MCL tears', 'Meniscus injury', 'Arthritis'],
    specs: { 'Level': 'Maximum Support', 'Material': 'Latex-free Neoprene', 'Sizes': 'S-XXL' }
  },
  {
    id: 's3',
    name: 'Maternity Support Belt',
    category: CategoryId.SUPPORTS,
    description: 'Relieves back and pelvic pain during pregnancy.',
    longDescription: 'Gently lifts the abdominal area to reduce pressure on the lower back and hips. Fully adjustable to grow with you throughout your pregnancy.',
    priceRange: '$40 - $70',
    features: ['Adjustable tension', 'Breathable elastic', 'Lower back support'],
    imageUrl: 'https://images.unsplash.com/photo-1595856487679-0524458f3c7e?auto=format&fit=crop&q=80&w=600',
    useCases: ['Pregnancy back pain', 'Pelvic pressure', 'Postural support'],
    specs: { 'Size': 'One Size Fits Most', 'Color': 'Beige/Black' }
  },

  // --- COMPRESSION (JOBST) ---
  {
    id: 'c1',
    name: 'JOBST® Opaque Knee High',
    category: CategoryId.COMPRESSION,
    description: 'Medical gradient compression in a soft, opaque knit.',
    longDescription: 'JOBST® Opaque stockings provide relief from tired, aching legs and varicose veins. The opaque texture conceals blemishes and scars while providing correct gradient compression.',
    priceRange: '$80 - $120',
    features: ['Gradient compression (20-30 mmHg)', 'Moisture-wicking', 'Soft texture', 'Durable heel'],
    imageUrl: 'https://images.unsplash.com/photo-1596464716127-f9a0859b4bce?auto=format&fit=crop&q=80&w=600',
    useCases: ['Varicose veins', 'Leg swelling', 'Chronic venous insufficiency'],
    specs: { 'Compression': '15-20 or 20-30 mmHg', 'Style': 'Knee High', 'Brand': 'JOBST' }
  },
  {
    id: 'c2',
    name: 'JOBST® forMen',
    category: CategoryId.COMPRESSION,
    description: 'Ribbed, fashionable compression socks for men.',
    longDescription: 'Looks like a regular dress sock but provides medical grade compression. Ideal for daily wear, travel, or standing for long periods.',
    priceRange: '$90 - $130',
    features: ['Ribbed design', 'Odor control formula', 'Comfort flat toe seam'],
    imageUrl: 'https://images.unsplash.com/photo-1628169222588-44b71f92476d?auto=format&fit=crop&q=80&w=600',
    useCases: ['Travel (DVT prevention)', 'Tired legs', 'Work wear'],
    specs: { 'Compression': '20-30 or 30-40 mmHg', 'Color': 'Black/Navy', 'Brand': 'JOBST' }
  },
  {
    id: 'c3',
    name: 'Maternity Compression Pantyhose',
    category: CategoryId.COMPRESSION,
    description: 'Support for leg health during pregnancy.',
    longDescription: 'Designed with an expandable abdominal panel to accommodate a growing belly while providing compression to the legs to prevent swelling and varicose veins.',
    priceRange: '$120 - $160',
    features: ['Expandable tummy panel', 'Gradient compression', 'Soft fabric'],
    imageUrl: 'https://images.unsplash.com/photo-1551024601-564d6d6744f1?auto=format&fit=crop&q=80&w=600',
    useCases: ['Pregnancy swelling', 'Varicose veins', 'Leg fatigue'],
    specs: { 'Style': 'Pantyhose', 'Compression': '20-30 mmHg', 'Brand': 'JOBST' }
  },

  // --- BATHROOM SAFETY ---
  {
    id: 'b1',
    name: 'Bath Transfer Bench',
    category: CategoryId.BATHROOM,
    description: 'Safe entry/exit for bathtubs with sliding capability.',
    longDescription: 'Extends beyond the edge of the tub, allowing users to sit safely outside and slide into the bathing area. Reversible backrest fits any bathroom configuration.',
    priceRange: '$150 - $220',
    features: ['Reversible backrest', 'Height adjustable', 'Non-slip suction feet', '300lb capacity'],
    imageUrl: 'https://images.unsplash.com/photo-1564540586988-aa4e53c3d76c?auto=format&fit=crop&q=80&w=600', // Bathtub concept
    useCases: ['Fall prevention', 'Limited mobility', 'Post-surgery bathing'],
    specs: { 'Capacity': '300 lbs', 'Material': 'Plastic/Aluminum', 'Drainage': 'Yes' }
  },
  {
    id: 'b2',
    name: 'Raised Toilet Seat with Arms',
    category: CategoryId.BATHROOM,
    description: 'Adds height to toilet for easier sitting and standing.',
    longDescription: 'Adds 5 inches of height to a standard toilet. Integrated armrests provide leverage for standing up. Clamps securely to the bowl without tools.',
    priceRange: '$60 - $100',
    features: ['Adds 5" height', 'Padded armrests', 'Tool-free installation', 'Easy to clean'],
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600',
    useCases: ['Hip replacement recovery', 'Knee pain', 'Arthritis'],
    specs: { 'Height': '5 inches', 'Fits': 'Standard & Elongated', 'Capacity': '300 lbs' }
  },
  {
    id: 'b3',
    name: 'Knurled Chrome Grab Bar',
    category: CategoryId.BATHROOM,
    description: 'Secure wall-mounted support for bathroom safety.',
    longDescription: 'Knurled texture provides a non-slip grip even when wet. Essential for preventing falls in showers or near toilets. Professional installation recommended.',
    priceRange: '$25 - $45',
    features: ['Knurled non-slip texture', 'Rust-resistant chrome', 'Concealed mounting screws'],
    imageUrl: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80&w=600',
    useCases: ['Shower support', 'Toilet transfer', 'Wall safety'],
    specs: { 'Lengths': '12", 16", 18", 24", 32"', 'Finish': 'Chrome', 'Diameter': '1.25"' }
  },
  {
    id: 'b4',
    name: '3-in-1 Steel Commode',
    category: CategoryId.BATHROOM,
    description: 'Versatile bedside toilet or toilet safety frame.',
    longDescription: 'Can be used as a bedside commode, a raised toilet seat, or a toilet safety frame. Comes with bucket, lid, and splash guard.',
    priceRange: '$80 - $120',
    features: ['Versatile 3-in-1 design', 'Steel frame construction', 'Snap-on seat and lid'],
    imageUrl: 'https://images.unsplash.com/photo-1585336566472-7a2e6e8e818b?auto=format&fit=crop&q=80&w=600',
    useCases: ['Bedside use', 'Toilet support', 'Recovery'],
    specs: { 'Weight Capacity': '350 lbs', 'Adjustable Height': 'Yes', 'Width': '25 inches' }
  },

  // --- URBAN POLES ---
  {
    id: 'u1',
    name: 'Urban Poling Activator',
    category: CategoryId.URBAN_POLES,
    description: 'Evidence-based walking poles for rehabilitation.',
    longDescription: 'Designed by therapists, these poles feature a unique button-locking system for safety (bearing up to 200lbs per pole) and ergonomic handles to improve posture and core strength.',
    priceRange: '$110 - $140',
    features: ['Button-lock system', 'Bell tips for stability', 'Ergonomic strapless handles'],
    imageUrl: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&q=80&w=600',
    useCases: ['Parkinson’s', 'Stroke recovery', 'Hip/Knee surgery rehab'],
    specs: { 'Material': 'High-grade Aluminum', 'Tips': 'Rubber Bell Tips', 'Warranty': '2 Years' }
  }
];

export const PROVINCES: string[] = [
  'Alberta', 'British Columbia', 'Manitoba', 'New Brunswick', 'Newfoundland and Labrador',
  'Nova Scotia', 'Northwest Territories', 'Nunavut', 'Ontario', 'Prince Edward Island',
  'Quebec', 'Saskatchewan', 'Yukon'
];