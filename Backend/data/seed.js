const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Product = require('../models/productModels');
const Category = require('../models/categoryModels');

dotenv.config({ path: path.join(__dirname, '..', 'config', 'config.env') });

/**
 * EXACT FLIPKART DATA SEEDER
 * Hierarchy: Category (13) -> Subcategory (5+) -> Brand (5+)
 */

const categoriesDef = [
    {
        id: 1, name: "Fashion", icon: "👕",
        subcategories: [
            { id: 101, name: "Men's Wear", brands: ["Nike", "Adidas", "Puma", "Levis", "Zara", "USPA", "Wrangler"] },
            { id: 102, name: "Women's Wear", brands: ["H&M", "Forever 21", "Biba", "Libas", "Only", "Vero Moda"] },
            { id: 103, name: "Footwear", brands: ["Bata", "Skechers", "Crocs", "Aldo", "Red Tape", "Woodland"] },
            { id: 104, name: "Kids' Wear", brands: ["Mothercare", "Gini & Jony", "Hopscotch", "FirstCry", "USPA Kids"] },
            { id: 105, name: "Watches & Accessories", brands: ["Fossil", "Titan", "Casio", "Ray-Ban", "Fastrack", "Daniel Wellington"] }
        ]
    },
    {
        id: 2, name: "Mobiles", icon: "📱",
        subcategories: [
            { id: 201, name: "Smartphones", brands: ["Apple", "Samsung", "Xiaomi", "OnePlus", "Realme", "Google", "Motorola", "Nothing"] },
            { id: 202, name: "Feature Phones", brands: ["Nokia", "Lava", "Itel", "Jio", "Micromax"] },
            { id: 203, name: "Mobile Accessories", brands: ["Spigen", "Boat", "OnePlus", "Apple", "Samsung", "Anker"] }
        ]
    },
    {
        id: 3, name: "Beauty", icon: "💄",
        subcategories: [
            { id: 301, name: "Makeup", brands: ["Maybelline", "Lakme", "L'Oreal", "MAC", "Sugar", "Nykaa"] },
            { id: 302, name: "Skincare", brands: ["Nivea", "Neutrogena", "Mamaearth", "Cetaphil", "Minimalist", "Dove"] },
            { id: 303, name: "Fragrances", brands: ["Beardo", "Engage", "Axe", "Fogg", "Wild Stone", "Titan Skinn"] },
            { id: 304, name: "Personal Care", brands: ["Philips", "Panasonic", "Vega", "Braun", "Syska"] }
        ]
    },
    {
        id: 4, name: "Electronics", icon: "💻",
        subcategories: [
            { id: 401, name: "Laptops", brands: ["Apple", "HP", "Dell", "Lenovo", "ASUS", "Acer", "MSI"] },
            { id: 402, name: "Audio", brands: ["Sony", "Bose", "JBL", "Sennheiser", "Boat", "Skullcandy", "Noise"] },
            { id: 403, name: "Smart Wearables", brands: ["Apple", "Samsung", "Fitbit", "Garmin", "Amazfit", "Fossil"] },
            { id: 404, name: "Cameras", brands: ["Canon", "Nikon", "Sony", "Fujifilm", "GoPro"] },
            { id: 405, name: "Tablets", brands: ["Apple", "Samsung", "Lenovo", "Xiaomi", "Realme"] }
        ]
    },
    {
        id: 5, name: "Home", icon: "🛏️",
        subcategories: [
            { id: 501, name: "Living Room", brands: ["IKEA", "Pepperfry", "Home Centre", "Nilkamal", "Godrej Interio"] },
            { id: 502, name: "Kitchen & Dining", brands: ["Prestige", "Pigeon", "Hawkins", "Milton", "Cello", "Borosil"] },
            { id: 503, name: "Decor", brands: ["D'Decor", "Bombay Dyeing", "Spaces", "Usha", "Philips Lighting"] },
            { id: 504, name: "Home Storage", brands: ["Hode", "Amazon Basics", "Cello", "Nilkamal", "Kuber Industries"] }
        ]
    },
    {
        id: 6, name: "Appliances", icon: "❄️",
        subcategories: [
            { id: 601, name: "Refrigerators", brands: ["Samsung", "LG", "Whirlpool", "Haier", "Godrej"] },
            { id: 602, name: "Washing Machines", brands: ["Bosch", "Samsung", "IFB", "LG", "Panasonic"] },
            { id: 603, name: "Air Conditioners", brands: ["Voltas", "Blue Star", "Daikin", "Hitachi", "Lloyd"] },
            { id: 604, name: "Televisions", brands: ["Sony", "Samsung", "MI", "LG", "OnePlus", "VU", "TCL"] }
        ]
    },
    {
        id: 7, name: "Toys, Baby & More", icon: "🧸",
        subcategories: [
            { id: 701, name: "Toys", brands: ["Hot Wheels", "Lego", "Barbie", "Nerf", "Disney", "Fisher-Price"] },
            { id: 702, name: "Baby Care", brands: ["Pampers", "Huggies", "Johnson's", "Himalaya", "Sebamed"] },
            { id: 703, name: "Baby Gear", brands: ["LuvLap", "Chicco", "R for Rabbit", "Fisher-Price"] }
        ]
    },
    {
        id: 8, name: "Food & Grocery", icon: "🥗",
        subcategories: [
            { id: 801, name: "Staples", brands: ["Fortune", "Tata", "Aashirvaad", "Daawat", "Catch"] },
            { id: 802, name: "Snacks", brands: ["Lay's", "Kurkure", "Haldiram's", "Cadbury", "Amul"] },
            { id: 803, name: "Beverages", brands: ["Pepsi", "Coke", "Red Bull", "Nescafe", "Taj Mahal"] }
        ]
    },
    {
        id: 9, name: "Auto Accessories", icon: "🚗",
        subcategories: [
            { id: 901, name: "Car Care", brands: ["3M", "Formula 1", "Turtle Wax", "Motul", "Michelin"] },
            { id: 902, name: "Helmet & Gear", brands: ["Vega", "Steelbird", "Studds", "Royal Enfield", "LS2"] }
        ]
    },
    {
        id: 10, name: "2 Wheelers", icon: "🛵",
        subcategories: [
            { id: 1001, name: "Electric Bikes", brands: ["Ola Electric", "Ather", "TVS", "Bajaj", "Revolt"] }
        ]
    },
    {
        id: 11, name: "Sports & More", icon: "🎾",
        subcategories: [
            { id: 1101, name: "Indoor/Outdoor", brands: ["Yonex", "Cosco", "Spartan", "Spalding", "Decathlon"] },
            { id: 1102, name: "Gym Gear", brands: ["Lifelong", "Kore", "Fitbit", "Stryder", "Cockatoo"] }
        ]
    },
    {
        id: 12, name: "Books & More", icon: "📖",
        subcategories: [
            { id: 1201, name: "Literature", brands: ["Penguin", "HarperCollins", "Scholastic", "Bloomsbury"] },
            { id: 1202, name: "Entrance Exams", brands: ["Arihant", "Oswaal", "Dinesh", "S.Chand"] }
        ]
    },
    {
        id: 13, name: "Furniture", icon: "🛋️",
        subcategories: [
            { id: 1301, name: "Bedroom", brands: ["Sleepwell", "Kurl-On", "The Sleep Company", "Godrej Interio"] },
            { id: 1302, name: "Office", brands: ["Nilkamal", "Wakefit", "Durian", "GreenSoul"] }
        ]
    }
];

const priceRange = {
    "Fashion":          { min: 499, max: 7999 },
    "Mobiles":          { min: 5999, max: 149999 },
    "Beauty":           { min: 199, max: 4999 },
    "Electronics":      { min: 1999, max: 89999 },
    "Home":             { min: 299, max: 24999 },
    "Appliances":       { min: 4999, max: 79999 },
    "Toys, Baby & More":{ min: 299, max: 9999 },
    "Food & Grocery":   { min: 50, max: 1999 },
    "Auto Accessories": { min: 199, max: 14999 },
    "2 Wheelers":       { min: 59999, max: 199999 },
    "Sports & More":    { min: 199, max: 24999 },
    "Books & More":     { min: 149, max: 2999 },
    "Furniture":        { min: 2999, max: 49999 }
};

const sellers = ["SuperComNet", "OmniTechRetail", "VisionStar", "FlashStar Commercial", "RetailNet", "TrueComRetail"];

const modelSuffixes = ["Pro", "Ultra", "Lite", "Classic", "Neo", "Edge", "Elite", "Prime", "Plus", "Edition"];

const generateData = () => {
    const products = [];
    const categories = categoriesDef.map(cat => ({
        id: cat.id,
        name: cat.name,
        icon: cat.icon,
        subcategories: cat.subcategories.map(sub => ({
            id: sub.id,
            name: sub.name,
            brands: sub.brands.map(b => ({ name: b }))
        }))
    }));

    let globalId = 10000;
    
    categoriesDef.forEach(cat => {
        const { min, max } = priceRange[cat.name] || { min: 499, max: 9999 };
        cat.subcategories.forEach(sub => {
            sub.brands.forEach(brand => {
                // Generate 8 products per brand for variety
                for (let i = 0; i < 8; i++) {
                    globalId++;
                    const price = Math.floor(Math.random() * (max - min)) + min;
                    const originalPrice = Math.floor(price * (1 + Math.random() * 0.4 + 0.1));
                    const discount = Math.round(((originalPrice - price) / originalPrice) * 100);
                    const suffix = modelSuffixes[Math.floor(Math.random() * modelSuffixes.length)];

                    products.push({
                        id: globalId,
                        name: `${brand} ${sub.name.replace(/s$/i, '').trim()} ${suffix} ${i+1}`,
                        brand,
                        category: cat.name,
                        subcategory: sub.name,
                        price,
                        stock: Math.floor(Math.random() * 100) + 1,
                        rating: parseFloat((Math.random() * 1.5 + 3.5).toFixed(1)),
                        numOfReviews: Math.floor(Math.random() * 5000) + 10,
                        description: `Experience the best of ${cat.name} with ${brand}'s latest ${sub.name.toLowerCase()} offering. Reliability meets style.`,
                        image: `https://picsum.photos/seed/${globalId}/600/600`,
                        seller: sellers[Math.floor(Math.random() * sellers.length)],
                        discount
                    });
                }
            });
        });
    });

    return { products, categories };
};

const runSeeder = async () => {
    try {
        console.log('🚀 SEEDING FLIPKART CLONE DATA...');
        await mongoose.connect(process.env.DB_URL);
        console.log('✅ MongoDB Connected');

        await Product.deleteMany({});
        await Category.deleteMany({});
        console.log('🗑️  Collections cleared');

        const { products, categories } = generateData();

        const chunkSize = 500;
        for (let i = 0; i < products.length; i += chunkSize) {
            await Product.insertMany(products.slice(i, i + chunkSize));
            process.stdout.write(`\r📦 Inserted ${Math.min(i + chunkSize, products.length)}/${products.length} products`);
        }

        await Category.insertMany(categories);
        console.log(`\n✅ Seeded ${categories.length} categories`);
        console.log(`✅ Seeded ${products.length} products`);
        console.log('🏁 Seeding complete!');
        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding failed:', err);
        process.exit(1);
    }
};

runSeeder();