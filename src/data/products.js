// ================= CATEGORIES =================
export const categories = [
  { slug: "nebulizers", name: "Nebulizers", icon: "💨" },
  { slug: "bp-monitors", name: "BP Monitors", icon: "🩺" },
  { slug: "airbeds", name: "Airbeds", icon: "🛏" },
  { slug: "gloves", name: "Gloves & PPE", icon: "🧤" },
  { slug: "wheelchairs", name: "Wheelchairs", icon: "♿" },
  { slug: "surgical", name: "Surgical Instruments", icon: "🔬" },
  { slug: "ortho", name: "Ortho Care", icon: "🦴" },
  { slug: "thermometers", name: "Thermometers", icon: "🌡" },
  { slug: "medicines", name: "Medicines", icon: "💊" },
  { slug: "furniture", name: "Hospital Furniture", icon: "🏥" },
  { slug: "stethoscopes", name: "Stethoscopes", icon: "👂" },
];

// ================= BRANDS =================
export const brandList = ["Omron", "3M", "Romsons", "Surgicare", "Acucheck"];

// ================= PRODUCTS =================
const base = [
  {
    name: "Omron NE-C28 Compressor Nebulizer",
    category: "nebulizers",
    brand: "Omron",
    price: 1799,
    mrp: 2999,
    rating: 4.8,
    reviews: 1240,
    sold: 1200,
    stock: 7,
    badge: "Bestseller",
    doctorRecommended: true,
    icon: "💨",
    images: [
  "/products/Omron NE-C28 Compressor Nebulizer/image.png",
  "/products/Omron NE-C28 Compressor Nebulizer/image2.jpg",
  "/products/Omron NE-C28 Compressor Nebulizer/image3.jpg",
  "/products/Omron NE-C28 Compressor Nebulizer/image4.jpg",
],
    description:
      "Reliable hospital-grade compressor nebulizer for respiratory relief.",
    specs: [
      { label: "Type", value: "Compressor" },
      { label: "Particle Size", value: "3 µm" },
      { label: "Warranty", value: "3 Years" },
    ],
  },

  {
    name: "Omron HEM-7120 BP Monitor",
    category: "bp-monitors",
    brand: "Omron",
    price: 1599,
    mrp: 2499,
    rating: 4.9,
    reviews: 2105,
    sold: 2400,
    stock: 12,
    badge: "Bestseller",
    doctorRecommended: true,
    icon: "🩺",
    images: [
  "/products/Omron HEM-7120 BP Monitor/image.png",
  "/products/Omron HEM-7120 BP Monitor/image2.jpg",
  "/products/Omron HEM-7120 BP Monitor/image3.jpg",
  "/products/Omron HEM-7120 BP Monitor/image4.jpg",
],
    description: "Automatic BP monitor with accurate readings.",
    specs: [
      { label: "Memory", value: "30 readings" },
      { label: "Warranty", value: "5 Years" },
    ],
  },

  {
    name: "Acucheck Glucose Monitor",
    category: "bp-monitors",
    brand: "Acucheck",
    price: 999,
    mrp: 1499,
    rating: 4.7,
    reviews: 890,
    sold: 1500,
    stock: 18,
    badge: "Hot Deal",
    icon: "🩸",
    images: [
      "/products/Acucheck Glucose Monitor/image1.jpg",
      "/products/Acucheck Glucose Monitor/image2.jpg",
      "/products/Acucheck Glucose Monitor/image3.jpg",
      "/products/Acucheck Glucose Monitor/image4.jpg",
  
],
    description: "Fast and accurate glucose monitoring.",
    specs: [
      { label: "Test Time", value: "5 sec" },
      { label: "Memory", value: "500 readings" },
    ],
  },

  {
    name: "Air Mattress with Pump",
    category: "airbeds",
    brand: "Romsons",
    price: 2499,
    mrp: 3999,
    rating: 4.6,
    reviews: 540,
    sold: 380,
    stock: 4,
    icon: "🛏",
    images: [
      "/products/Air Mattress with Pump/image1.jpg",
      "/products/Air Mattress with Pump/image2.jpg",
      "/products/Air Mattress with Pump/image3.jpg",
      "/products/Air Mattress with Pump/image4.jpg",
  
],
    description: "Anti-bedsore mattress for patient care.",
    specs: [
      { label: "Material", value: "Medical PVC" },
      { label: "Capacity", value: "135 kg" },
    ],
  },

  {
    name: "3M Nitrile Gloves (100 pcs)",
    category: "gloves",
    brand: "3M",
    price: 449,
    mrp: 699,
    rating: 4.8,
    reviews: 3210,
    sold: 5400,
    stock: 200,
    badge: "Bestseller",
    icon: "🧤",
    images: [
      "/products/3M Nitrile Gloves (100 pcs)/image1.jpg",
      "/products/3M Nitrile Gloves (100 pcs)/image2.jpg",
      "/products/3M Nitrile Gloves (100 pcs)/image3.jpg",
      "/products/3M Nitrile Gloves (100 pcs)/image4.jpg",
    ],
    description: "Latex-free medical gloves.",
    specs: [
      { label: "Material", value: "Nitrile" },
      { label: "Quantity", value: "100 pcs" },
    ],
  },

  {
    name: "Folding Wheelchair",
    category: "wheelchairs",
    brand: "Surgicare",
    price: 7499,
    mrp: 11999,
    rating: 4.7,
    reviews: 412,
    sold: 280,
    stock: 5,
    icon: "♿",
    images: [
      "/products/Folding Wheelchair/image1.jpg",
       "/products/Folding Wheelchair/image2.jpg",
        "/products/Folding Wheelchair/image3.jpg",
         "/products/Folding Wheelchair/image4.jpg",
    ],
    description: "Lightweight wheelchair with foldable design.",
    specs: [
      { label: "Capacity", value: "120 kg" },
      { label: "Foldable", value: "Yes" },
    ],
  },

  {
    name: "Infrared Thermometer",
    category: "thermometers",
    brand: "Omron",
    price: 799,
    mrp: 1399,
    rating: 4.7,
    reviews: 1820,
    sold: 3200,
    stock: 45,
    badge: "Bestseller",
    icon: "🌡",
    images: [
      "/products/Infrared Thermometer/image1.jpg",
      "/products/Infrared Thermometer/image2.jpg",
      "/products/Infrared Thermometer/image3.jpg",
      "/products/Infrared Thermometer/image4.jpg",
    ],
    description: "Non-contact thermometer.",
    specs: [
      { label: "Accuracy", value: "±0.2°C" },
      { label: "Battery", value: "AAA" },
    ],
  },

  {
    name: "Pulse Oximeter",
    category: "bp-monitors",
    brand: "Acucheck",
    price: 699,
    mrp: 1299,
    rating: 4.7,
    reviews: 2240,
    sold: 4100,
    stock: 60,
    icon: "🫀",
    images: [
      "/products/Pulse Oximeter/image1.jpg",
       "/products/Pulse Oximeter/image2.jpg",
        "/products/Pulse Oximeter/image3.jpg",
         "/products/Pulse Oximeter/image4.jpg",
    ],
    description: "Measures oxygen levels and pulse.",
    specs: [
      { label: "Display", value: "OLED" },
      { label: "Range", value: "35-99%" },
    ],
  },

  {
    name: "Walking Stick",
    category: "wheelchairs",
    brand: "Surgicare",
    price: 549,
    mrp: 999,
    rating: 4.5,
    reviews: 320,
    sold: 480,
    stock: 35,
    icon: "🦯",
    description: "Adjustable walking stick.",
    specs: [
      { label: "Material", value: "Aluminium" },
      { label: "Adjustable", value: "Yes" },
    ],
  },

  {
    name: "Paracetamol 650mg",
    category: "medicines",
    brand: "Romsons",
    price: 35,
    mrp: 50,
    rating: 4.5,
    reviews: 1200,
    sold: 9000,
    stock: 999,
    icon: "💊",
    description: "Fever and pain relief tablet.",
    specs: [
      { label: "Strength", value: "650 mg" },
      { label: "Quantity", value: "10 tabs" },
    ],
  },
];

// ================= FINAL PRODUCTS =================
export const products = base.map((p, i) => ({
  ...p,
  id: `sw-${String(i + 1).padStart(3, "0")}`,
}));

// ================= HELPER =================
export function getProduct(id) {
  return products.find((p) => p.id === id);
}