import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import Jewellery from "../models/Jewellery.js";

dotenv.config();

const ITEMS_PER_CATEGORY = 1000;

const styleWords = [
  "Royal",
  "Heritage",
  "Classic",
  "Temple",
  "Modern",
  "Floral",
  "Elegant",
  "Signature",
  "Luxe",
  "Radiant",
  "Velvet",
  "Regal"
];

const craftWords = [
  "Filigree",
  "Polki",
  "Kundan",
  "Meenakari",
  "Textured",
  "Handcrafted",
  "Mirror",
  "Lotus",
  "Paisley",
  "Peacock",
  "Pearl",
  "Antique"
];

const finishWords = [
  "Gloss",
  "Matte",
  "Dual Tone",
  "Premium Cut",
  "Festival Edition",
  "Wedding Finish",
  "Daily Wear",
  "Statement",
  "Artisan",
  "Heritage Finish"
];

const categoryConfig = {
  "Gold Rings": {
    basePrice: 12000,
    range: 38000,
    images: [
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=900&q=80"
    ]
  },
  Chains: {
    basePrice: 18000,
    range: 52000,
    images: [
      "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1631982637091-5f7e5f5ad788?auto=format&fit=crop&w=900&q=80"
    ]
  },
  Necklaces: {
    basePrice: 22000,
    range: 90000,
    images: [
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1543295204-8e6d5f8ac9d7?auto=format&fit=crop&w=900&q=80"
    ]
  },
  Earrings: {
    basePrice: 8000,
    range: 32000,
    images: [
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80"
    ]
  },
  Bangles: {
    basePrice: 15000,
    range: 50000,
    images: [
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1523252014058-f2a14b890cf8?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1617038260897-41a1f5efcc71?auto=format&fit=crop&w=900&q=80"
    ]
  },
  "Bridal Jewellery": {
    basePrice: 70000,
    range: 180000,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1621784563330-caee0b138a00?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?auto=format&fit=crop&w=900&q=80"
    ]
  },
  "Custom Designs": {
    basePrice: 10000,
    range: 95000,
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80"
    ]
  }
};

const categories = Object.keys(categoryConfig);

const makeName = (category, index) => {
  const style = styleWords[index % styleWords.length];
  const craft = craftWords[(index * 3) % craftWords.length];
  const finish = finishWords[(index * 7) % finishWords.length];
  return `${style} ${craft} ${category} ${finish} #${index + 1}`;
};

const makeDescription = (category, index) => {
  const style = styleWords[(index * 5) % styleWords.length];
  const craft = craftWords[(index * 2) % craftWords.length];
  return `Premium ${category.toLowerCase()} with ${craft.toLowerCase()} detailing and ${style.toLowerCase()} styling for festive and bridal occasions.`;
};

const makePrice = (basePrice, range, index) => {
  return basePrice + ((index * 1379) % range);
};

const buildSeedData = () => {
  const all = [];

  categories.forEach((category) => {
    const config = categoryConfig[category];

    for (let i = 0; i < ITEMS_PER_CATEGORY; i += 1) {
      all.push({
        name: makeName(category, i),
        category,
        price: makePrice(config.basePrice, config.range, i),
        description: makeDescription(category, i),
        imageUrl: config.images[i % config.images.length],
        tags: [
          styleWords[i % styleWords.length],
          craftWords[(i * 2) % craftWords.length],
          "Premium"
        ],
        isFeatured: i < 12
      });
    }
  });

  return all;
};

const seed = async () => {
  const sampleData = buildSeedData();
  await connectDB(process.env.MONGO_URI);
  await Jewellery.deleteMany();
  await Jewellery.insertMany(sampleData);
  console.log(`Inserted ${sampleData.length} jewellery designs`);
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
