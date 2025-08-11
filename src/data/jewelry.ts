import diamondRing from "@/assets/diamond-ring.jpg";
import goldNecklace from "@/assets/gold-necklace.jpg";
import silverBracelet from "@/assets/silver-bracelet.jpg";
import pearlEarrings from "@/assets/pearl-earrings.jpg";
import sapphireRing from "@/assets/sapphire-ring.jpg";
import rubyNecklace from "@/assets/ruby-necklace.jpg";
import platinumWatch from "@/assets/platinum-watch.jpg";
import emeraldEarrings from "@/assets/emerald-earrings.jpg";
import titaniumWatch from "@/assets/titanium-watch.jpg";
import tennisBracelet from "@/assets/tennis-bracelet.jpg";
import roseGoldRing from "@/assets/rose-gold-ring.jpg";
import amethystNecklace from "@/assets/amethyst-necklace.jpg";

export interface JewelryItem {
  id: string;
  name: string;
  price: number;
  category: "Ring" | "Necklace" | "Bracelet" | "Earrings" | "Watch";
  image: string;
  description: string;
  material: string;
  features: string[];
}

export const jewelryData: JewelryItem[] = [
  {
    id: "1",
    name: "Diamond Ring",
    price: 2500,
    category: "Ring",
    image: diamondRing,
    description: "18K gold ring with a brilliant-cut diamond.",
    material: "18K Gold",
    features: ["Brilliant-cut diamond", "Classic solitaire setting", "Comfort fit band"]
  },
  {
    id: "2",
    name: "Gold Necklace",
    price: 1800,
    category: "Necklace",
    image: goldNecklace,
    description: "Handcrafted 22K gold necklace with timeless elegance.",
    material: "22K Gold",
    features: ["Handcrafted design", "Adjustable length", "Luxury finish"]
  },
  {
    id: "3",
    name: "Silver Bracelet",
    price: 1200,
    category: "Bracelet",
    image: silverBracelet,
    description: "Sterling silver bracelet with intricate chain pattern.",
    material: "Sterling Silver",
    features: ["Intricate chain design", "Adjustable fit", "Anti-tarnish coating"]
  },
  {
    id: "4",
    name: "Pearl Earrings",
    price: 950,
    category: "Earrings",
    image: pearlEarrings,
    description: "Elegant freshwater pearl drop earrings.",
    material: "Gold & Pearl",
    features: ["Freshwater pearls", "Gold-plated hooks", "Hypoallergenic"]
  },
  {
    id: "5",
    name: "Emerald Ring",
    price: 3200,
    category: "Ring",
    image: roseGoldRing,
    description: "Exquisite emerald ring with diamond accents.",
    material: "Platinum",
    features: ["Natural emerald", "Diamond accents", "Platinum setting"]
  },
  {
    id: "6",
    name: "Tennis Bracelet",
    price: 2800,
    category: "Bracelet",
    image: tennisBracelet,
    description: "Classic tennis bracelet with premium diamonds.",
    material: "White Gold",
    features: ["Premium diamonds", "Secure clasp", "Timeless design"]
  },
  {
    id: "7",
    name: "Sapphire Ring",
    price: 4200,
    category: "Ring",
    image: sapphireRing,
    description: "Stunning blue sapphire ring with diamond halo.",
    material: "18K White Gold",
    features: ["Natural sapphire", "Diamond halo", "Elegant design"]
  },
  {
    id: "8",
    name: "Ruby Necklace",
    price: 3800,
    category: "Necklace",
    image: rubyNecklace,
    description: "Exquisite ruby pendant with gold chain.",
    material: "24K Gold",
    features: ["Natural ruby", "Handcrafted chain", "Luxury finish"]
  },
  {
    id: "9",
    name: "Platinum Watch",
    price: 8500,
    category: "Watch",
    image: platinumWatch,
    description: "Luxury platinum watch with diamond markers.",
    material: "Platinum",
    features: ["Swiss movement", "Diamond markers", "Water resistant"]
  },
  {
    id: "10",
    name: "Emerald Earrings",
    price: 2200,
    category: "Earrings",
    image: emeraldEarrings,
    description: "Beautiful emerald drop earrings with gold setting.",
    material: "18K Gold",
    features: ["Natural emeralds", "Drop design", "Secure backing"]
  },
  {
    id: "11",
    name: "Titanium Watch",
    price: 5200,
    category: "Watch",
    image: titaniumWatch,
    description: "Modern titanium watch with luxury gold accents.",
    material: "Titanium & Gold",
    features: ["Titanium case", "Gold accents", "Scratch resistant"]
  },
  {
    id: "12",
    name: "Amethyst Necklace",
    price: 1650,
    category: "Necklace",
    image: amethystNecklace,
    description: "Stunning amethyst pendant with elegant gold chain.",
    material: "18K Gold",
    features: ["Natural amethyst", "Adjustable chain", "Premium setting"]
  },
  {
    id: "13",
    name: "Rose Gold Ring",
    price: 2900,
    category: "Ring",
    image: roseGoldRing,
    description: "Elegant rose gold engagement ring with center stone.",
    material: "Rose Gold",
    features: ["Rose gold setting", "Center stone", "Elegant design"]
  },
  {
    id: "14",
    name: "Diamond Tennis Bracelet",
    price: 4200,
    category: "Bracelet",
    image: tennisBracelet,
    description: "Premium diamond tennis bracelet with white gold setting.",
    material: "White Gold",
    features: ["Premium diamonds", "White gold", "Secure clasp"]
  }
];

export const categories = ["All", "Ring", "Necklace", "Bracelet", "Earrings", "Watch"] as const;