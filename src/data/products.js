// Product data with 100 items
// Using Pexels free stock photos - REAL product images

// Generate random stock level (some items out of stock, some low stock)
const getRandomStock = (id) => {
    // Use id as seed for consistent randomness
    const random = (id * 17) % 60;
    if (random < 5) return 0; // ~8% out of stock
    if (random < 12) return Math.floor(random / 2); // ~12% low stock (1-5)
    return 10 + (random % 40); // rest normal stock
};

const createProduct = (id, name, price, category, desc, imageUrl, rating = 4.5, discount = 0, offer = null, customFeatures = []) => {
    const originalPrice = discount > 0 ? Math.round(price / (1 - discount / 100)) : price;
    const stock = getRandomStock(id);
    return {
        id,
        name,
        price, // This is the final/sale price
        originalPrice, // Original price before discount
        discount, // Discount percentage (0-100)
        offer, // Offer label like "Flash Sale", "Limited Time", etc.
        category,
        description: desc,
        image: imageUrl,
        images: [imageUrl, imageUrl, imageUrl, imageUrl],
        rating,
        stock, // Stock quantity
        features: [
            "Premium Quality",
            "Authentic Brand",
            "Warranty Included",
            ...customFeatures
        ],
        acceptReturns: true,
        acceptExchange: true
    };
};

export const products = [
    // --- 1. Mobiles (Real smartphone images) ---
    createProduct(101, "Pro X Smartphone", 89999, "Mobiles", "Flagship OLED display phone.", "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 15, "Flash Sale",
        ["12GB RAM | 256GB Storage", "5000mAh Battery with 120W Charging", "6.7-inch AMOLED Display", "Snapdragon 8 Gen 2 Processor", "Face Unlock & In-Display Fingerprint"]),

    createProduct(102, "Ultra Tab S8", 64999, "Mobiles", "Powerful tablet for creators.", "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 12, "Best Seller",
        ["8GB RAM | 128GB Storage", "8000mAh All-Day Battery", "11-inch Liquid Retina Display", "S-Pen Support Included", "Quad Speakers with Dolby Atmos"]),

    createProduct(103, "Note Plus 20", 72999, "Mobiles", "Phone with stylus support.", "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 10, null,
        ["12GB RAM | 512GB Storage", "4800mAh Battery", "6.8-inch Dynamic AMOLED", "Integrated Stylus Pen", "108MP Main Camera"]),

    createProduct(104, "Compact Mini 13", 49999, "Mobiles", "Small form factor flagship.", "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 8, "Trending",
        ["6GB RAM | 128GB Storage", "3500mAh Optimized Battery", "5.4-inch Super Retina XDR", "A15 Bionic Chip", "Ceramic Shield Front"]),

    createProduct(105, "Gaming Phone Z", 55999, "Mobiles", "144Hz display for gaming.", "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 15, "Gamer's Choice",
        ["16GB RAM | 512GB UFS 3.1", "6000mAh Battery", "144Hz Refresh Rate Display", "Dedicated Gaming Triggers", "Liquid Cooling System"]),

    createProduct(106, "Budget Smart 5G", 19999, "Mobiles", "Affordable 5G connectivity.", "https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&cs=tinysrgb&w=800", 4.3, 5, "Budget Buy",
        ["6GB RAM | 128GB Storage", "5000mAh Battery", "6.5-inch IPS LCD Display", "MediaTek Dimensity 700", "18W Fast Charging"]),

    createProduct(107, "Foldable Duo", 119999, "Mobiles", "Revolutionary foldable screen.", "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 20, "Limited Time",
        ["12GB RAM | 512GB Storage", "4400mAh Dual Battery", "7.6-inch Foldable Dynamic AMOLED", "Under-Display Camera", "Flex Mode Multitasking"]),

    createProduct(108, "Selfie Pro Cam", 29999, "Mobiles", "Best in class front camera.", "https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 10, null,
        ["8GB RAM | 256GB Storage", "4500mAh Battery", "6.4-inch AMOLED 90Hz", "32MP Dual Front Camera", "Dual-View Video Recording"]),

    createProduct(109, "Rugged Phone X", 34999, "Mobiles", "Water & dust proof rugged phone.", "https://images.pexels.com/photos/1447254/pexels-photo-1447254.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 12, null,
        ["8GB RAM | 128GB Storage", "10000mAh Massive Battery", "Gorilla Glass Victus", "IP68 & MIL-STD-810H Certified", "Thermal Imaging Camera"]),

    createProduct(110, "Vintage Flip", 8999, "Mobiles", "Classic flip phone design.", "https://images.pexels.com/photos/163007/phone-old-year-built-1984-retro-163007.jpeg?auto=compress&cs=tinysrgb&w=800", 4.4, 25, "Clearance",
        ["4GB RAM | 64GB Storage", "Removable Battery", "2.8-inch Internal Display", "T9 Keypad", "Retro Design with 4G VoLTE"]),

    // --- 2. Laptops (Real laptop images) ---
    createProduct(201, "Zenith Laptop Pro", 124999, "Laptops", "M2 Pro Chip powerhouse.", "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800", 4.9, 12, "Best Seller"),
    createProduct(202, "Creator PC Desktop", 149999, "Laptops", "RTX 4080 Gaming Desktop.", "https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 10, "High Performance"),
    createProduct(203, "Ultrabook Air", 89999, "Laptops", "Thin, light, all-day battery.", "https://images.pexels.com/photos/129208/pexels-photo-129208.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 8, "Student Pick"),
    createProduct(204, "Gaming Beast 15", 109999, "Laptops", "High refresh rate gaming laptop.", "https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 18, "Gamer's Choice"),
    createProduct(205, "Convertible 360", 69999, "Laptops", "2-in-1 laptop and tablet.", "https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800", 4.6, 15, null),
    createProduct(206, "Workstation Z1", 189999, "Laptops", "For 3D rendering and compilation.", "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800", 4.9, 5, "Pro Choice"),
    createProduct(207, "Student Chromebook", 24999, "Laptops", "Perfect for cloud computing.", "https://images.pexels.com/photos/1181243/pexels-photo-1181243.jpeg?auto=compress&cs=tinysrgb&w=800", 4.4, 10, "Back to School"),
    createProduct(208, "Business Elite 14", 95999, "Laptops", "Secure and reliable for enterprise.", "https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 12, null),
    createProduct(209, "Mini PC Box", 39999, "Laptops", "Compact desktop solution.", "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 20, "Space Saver"),
    createProduct(210, "Dual Screen Duo", 159999, "Laptops", "Multitasking redefined.", "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 15, "Futuristic"),

    // --- 3. Audio (Real headphones/speaker images) ---
    createProduct(301, "ANC Headphones", 24999, "Audio", "Premium noise cancellation.", "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 25, "Hot Deal"),
    createProduct(302, "Sound Bar 5.1", 15999, "Audio", "Dolby Atmos home theater.", "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 20, "Cinema Sound"),
    createProduct(303, "True Wireless Buds", 6999, "Audio", "Deep bass TWS earbuds.", "https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 15, null),
    createProduct(304, "Bluetooth Speaker", 4999, "Audio", "Portable outdoor speaker.", "https://images.pexels.com/photos/1706694/pexels-photo-1706694.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 10, "Best Value"),
    createProduct(305, "Studio Monitors", 18999, "Audio", "Flat response for mixing.", "https://images.pexels.com/photos/164938/pexels-photo-164938.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 5, "Pro Gear"),
    createProduct(306, "Vintage Turntable", 22999, "Audio", "Play your vinyl collection.", "https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=800", 4.9, 8, "Classic"),
    createProduct(307, "Podcast Mic USB", 8999, "Audio", "Crystal clear voice recording.", "https://images.pexels.com/photos/3783471/pexels-photo-3783471.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 12, null),
    createProduct(308, "Hi-Res DAC", 12999, "Audio", "Upgrade your audio quality.", "https://images.pexels.com/photos/373638/pexels-photo-373638.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 15, "Audiophile"),
    createProduct(309, "Wireless Boombox", 7499, "Audio", "Party sound on the go.", "https://images.pexels.com/photos/1666315/pexels-photo-1666315.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 20, "Party Ready"),
    createProduct(310, "Gaming Headset", 5999, "Audio", "Surround sound for gamers.", "https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=800", 4.4, 30, "Gamer's Pick"),

    // --- 4. Wearables (Real smartwatch images) ---
    createProduct(401, "Fitness Watch 7", 32999, "Wearables", "Advanced health tracking.", "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 20, "Trending"),
    createProduct(402, "VR Headset Pro", 49999, "Wearables", "Immersive virtual reality.", "https://images.pexels.com/photos/3761263/pexels-photo-3761263.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 15, "New Tech"),
    createProduct(403, "Smart Band 6", 2999, "Wearables", "Basic fitness tracker.", "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 10, "Best Seller"),
    createProduct(404, "Hybrid Smartwatch", 14999, "Wearables", "Analog look, smart features.", "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 25, "Stylish"),
    createProduct(405, "AR Glasses", 79999, "Wearables", "Augmented reality glasses.", "https://images.pexels.com/photos/975668/pexels-photo-975668.jpeg?auto=compress&cs=tinysrgb&w=800", 4.4, 5, "Innovation"),
    createProduct(406, "Sleep Tracker Ring", 19999, "Wearables", "Monitor sleep discreetly.", "https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 12, null),
    createProduct(407, "Action Cam 4K", 24999, "Wearables", "Wearable camera for sports.", "https://images.pexels.com/photos/1051075/pexels-photo-1051075.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 18, "Adventure"),
    createProduct(408, "Heart Rate Strap", 4999, "Wearables", "Accurate cardio tracking.", "https://images.pexels.com/photos/4498362/pexels-photo-4498362.jpeg?auto=compress&cs=tinysrgb&w=800", 4.9, 15, "Pro Sport"),
    createProduct(409, "Kids Smartwatch", 5999, "Wearables", "GPS tracking for safety.", "https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 10, null),
    createProduct(410, "Running Pod", 3999, "Wearables", "Advanced running dynamics.", "https://images.pexels.com/photos/2774546/pexels-photo-2774546.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 20, null),

    // --- 5. Men's Fashion (Real clothing images) ---
    createProduct(501, "Denim Jacket", 4999, "Mens Fashion", "Classic rugged denim.", "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 30, "Clearance"),
    createProduct(502, "Slim Chinos", 2499, "Mens Fashion", "Versatile beige trousers.", "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 15, "Trending"),
    createProduct(503, "Oxford Shirt", 1999, "Mens Fashion", "Formal white cotton shirt.", "https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 10, null),
    createProduct(504, "Leather Jacket", 12999, "Mens Fashion", "Genuine leather biker jacket.", "https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=800", 4.9, 20, "Premium"),
    createProduct(505, "Graphic Hoodie", 3499, "Mens Fashion", "Streetwear style hoodie.", "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 25, "Hot Pick"),
    createProduct(506, "Polo T-Shirt", 1499, "Mens Fashion", "Casual weekend wear.", "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800", 4.4, 15, null),
    createProduct(507, "Wool Coat", 8999, "Mens Fashion", "Winter trench coat.", "https://images.pexels.com/photos/1192601/pexels-photo-1192601.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 10, "Winter Sale"),
    createProduct(508, "Linen Blazer", 6999, "Mens Fashion", "Summer formal wear.", "https://images.pexels.com/photos/1342609/pexels-photo-1342609.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 12, null),
    createProduct(509, "Cargo Shorts", 1999, "Mens Fashion", "Utility pockets design.", "https://images.pexels.com/photos/1300550/pexels-photo-1300550.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 20, null),
    createProduct(510, "Silk Tie", 999, "Mens Fashion", "Elegant formal tie.", "https://images.pexels.com/photos/45055/pexels-photo-45055.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 10, "Classic"),

    // --- 6. Women's Fashion (Real dress/clothing images) ---
    createProduct(601, "Summer Dress", 3499, "Womens Fashion", "Floral rayon midi dress.", "https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 25, "Season Sale"),
    createProduct(602, "Satin Gown", 8999, "Womens Fashion", "Elegant evening wear.", "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800", 4.9, 10, "Premium"),
    createProduct(603, "Crop Top", 1299, "Womens Fashion", "Trendy casual top.", "https://images.pexels.com/photos/972995/pexels-photo-972995.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 15, "Bestseller"),
    createProduct(604, "High Waist Jeans", 2999, "Womens Fashion", "Classic blue denim.", "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 20, "Must Have"),
    createProduct(605, "Leather Skirt", 3999, "Womens Fashion", "Chic mini skirt.", "https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 30, null),
    createProduct(606, "Boho Blouse", 1999, "Womens Fashion", "Relaxed fit blouse.", "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=800", 4.4, 10, null),
    createProduct(607, "Trench Coat", 7999, "Womens Fashion", "Classic beige coat.", "https://images.pexels.com/photos/1381556/pexels-photo-1381556.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 15, "Elegant"),
    createProduct(608, "Yoga Leggings", 2499, "Womens Fashion", "Activewear essentials.", "https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 12, "Active"),
    createProduct(609, "Cocktail Dress", 5999, "Womens Fashion", "Party ready outfit.", "https://images.pexels.com/photos/1755385/pexels-photo-1755385.jpeg?auto=compress&cs=tinysrgb&w=800", 4.9, 20, "Party"),
    createProduct(610, "Silk Scarf", 1499, "Womens Fashion", "Printed silk accessory.", "https://images.pexels.com/photos/1078958/pexels-photo-1078958.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 5, "Accessory"),

    // --- 7. Footwear (Real shoes images) ---
    createProduct(701, "Running Shoes", 6999, "Footwear", "Urban athletic shoes.", "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 20, "Sports Deal"),
    createProduct(702, "Leather Boots", 8499, "Footwear", "Formal handcrafted boots.", "https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 12, "Winter Ready"),
    createProduct(703, "White Sneakers", 3999, "Footwear", "Minimalist casual sneakers.", "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 10, "Best Seller"),
    createProduct(704, "High Heels", 4999, "Footwear", "Classic black pumps.", "https://images.pexels.com/photos/336372/pexels-photo-336372.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 15, "Elegant"),
    createProduct(705, "Hiking Boots", 7999, "Footwear", "Rugged outdoor boots.", "https://images.pexels.com/photos/718981/pexels-photo-718981.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 10, "Outdoor"),
    createProduct(706, "Loafers", 5499, "Footwear", "Casual slip-on shoes.", "https://images.pexels.com/photos/293405/pexels-photo-293405.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 20, null),
    createProduct(707, "Sandals", 1999, "Footwear", "Summer beach sandals.", "https://images.pexels.com/photos/1447416/pexels-photo-1447416.jpeg?auto=compress&cs=tinysrgb&w=800", 4.4, 15, "Summer Pick"),
    createProduct(708, "Chelsea Boots", 6999, "Footwear", "Stylish ankle boots.", "https://images.pexels.com/photos/1159670/pexels-photo-1159670.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 10, null),
    createProduct(709, "Sport Cleats", 5999, "Footwear", "Football studs.", "https://images.pexels.com/photos/3621184/pexels-photo-3621184.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 25, "Clearance"),
    createProduct(710, "Slippers", 999, "Footwear", "Comfy home wear.", "https://images.pexels.com/photos/6046183/pexels-photo-6046183.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 5, "Comfort"),

    // --- 8. Watches (Real watch images) ---
    createProduct(801, "Minimalist Watch", 12499, "Watches", "Leather strap classic.", "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 15, "Minimalist"),
    createProduct(802, "Silver Chrono", 25999, "Watches", "Stainless steel premium.", "https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 10, "Premium"),
    createProduct(803, "Gold Dress Watch", 34999, "Watches", "Luxury gold plating.", "https://images.pexels.com/photos/9978722/pexels-photo-9978722.jpeg?auto=compress&cs=tinysrgb&w=800", 4.9, 12, "Luxury"),
    createProduct(804, "Diver Watch", 18999, "Watches", "200m water resistance.", "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 20, "Diver's Choice"),
    createProduct(805, "Digital Retro", 4999, "Watches", "80s style digital.", "https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 15, "Retro"),
    createProduct(806, "Field Watch", 9999, "Watches", "Rugged military style.", "https://images.pexels.com/photos/236915/pexels-photo-236915.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 10, "Rugged"),
    createProduct(807, "Smart Hybrid", 15999, "Watches", "Analog face, smart core.", "https://images.pexels.com/photos/380782/pexels-photo-380782.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 25, "Hybrid Tech"),
    createProduct(808, "Skeleton Auto", 45999, "Watches", "Visible mechanical movement.", "https://images.pexels.com/photos/2442893/pexels-photo-2442893.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 5, "Collector's Item"),
    createProduct(809, "Rose Gold Lady", 14999, "Watches", "Elegant women's watch.", "https://images.pexels.com/photos/1120275/pexels-photo-1120275.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 10, "Elegant"),
    createProduct(810, "Pocket Watch", 8999, "Watches", "Vintage collector item.", "https://images.pexels.com/photos/859895/pexels-photo-859895.jpeg?auto=compress&cs=tinysrgb&w=800", 4.4, 15, "Vintage"),

    // --- 9. Home Decor (Real decor images) ---
    createProduct(901, "Ceramic Vase", 2499, "Home Decor", "Handcrafted clay vase.", "https://images.pexels.com/photos/1793035/pexels-photo-1793035.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 10, "Artisan"),
    createProduct(902, "Wall Art", 5999, "Home Decor", "Abstract canvas painting.", "https://images.pexels.com/photos/1939485/pexels-photo-1939485.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 15, "Gallery"),
    createProduct(903, "Throw Pillow", 1499, "Home Decor", "Velvet soft cushion.", "https://images.pexels.com/photos/1248583/pexels-photo-1248583.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 5, null),
    createProduct(904, "Table Lamp", 3999, "Home Decor", "Modern bedside light.", "https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 20, "Bright Idea"),
    createProduct(905, "Succulent Pot", 999, "Home Decor", "Indoor plant mimic.", "https://images.pexels.com/photos/1407305/pexels-photo-1407305.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 10, null),
    createProduct(906, "Wall Clock", 2999, "Home Decor", "Minimalist analog clock.", "https://images.pexels.com/photos/707582/pexels-photo-707582.jpeg?auto=compress&cs=tinysrgb&w=800", 4.4, 15, null),
    createProduct(907, "Scented Candle", 1299, "Home Decor", "Lavender aromatherapy.", "https://images.pexels.com/photos/3270223/pexels-photo-3270223.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 5, "Relax"),
    createProduct(908, "Area Rug", 8999, "Home Decor", "Persian style carpet.", "https://images.pexels.com/photos/6585760/pexels-photo-6585760.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 25, "Clearance"),
    createProduct(909, "Mirror", 4499, "Home Decor", "Gold frame wall mirror.", "https://images.pexels.com/photos/1909791/pexels-photo-1909791.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 10, "Elegant"),
    createProduct(910, "Bookshelf Decor", 1999, "Home Decor", "Abstract metal sculpture.", "https://images.pexels.com/photos/2177482/pexels-photo-2177482.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 20, null),

    // --- 10. Furniture (Real furniture images) ---
    createProduct(1001, "Office Chair", 28999, "Furniture", "Ergonomic mesh support.", "https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 15, "Work From Home"),
    createProduct(1002, "Sofa 3-Seater", 45999, "Furniture", "Mid-century grey woven.", "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 10, "Best Seller"),
    createProduct(1003, "Coffee Table", 12999, "Furniture", "Oak wood center table.", "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 20, null),
    createProduct(1004, "Bookshelf", 18999, "Furniture", "Tall wooden bookcase.", "https://images.pexels.com/photos/2177482/pexels-photo-2177482.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 12, null),
    createProduct(1005, "Dining Set", 59999, "Furniture", "Table + 4 chairs.", "https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 8, "Family Size"),
    createProduct(1006, "Bed Frame", 39999, "Furniture", "Queen size solid wood.", "https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800", 4.7, 15, "Comfort"),
    createProduct(1007, "Beanie Bag", 2999, "Furniture", "Comfy lounge seat.", "https://images.pexels.com/photos/6489083/pexels-photo-6489083.jpeg?auto=compress&cs=tinysrgb&w=800", 4.4, 5, "Chill"),
    createProduct(1008, "TV Unit", 15999, "Furniture", "Media console stand.", "https://images.pexels.com/photos/6782567/pexels-photo-6782567.jpeg?auto=compress&cs=tinysrgb&w=800", 4.6, 10, null),
    createProduct(1009, "Nightstand", 5999, "Furniture", "Bedside drawer unit.", "https://images.pexels.com/photos/6585598/pexels-photo-6585598.jpeg?auto=compress&cs=tinysrgb&w=800", 4.5, 12, null),
    createProduct(1010, "Recliner", 22999, "Furniture", "Leather reading chair.", "https://images.pexels.com/photos/6580227/pexels-photo-6580227.jpeg?auto=compress&cs=tinysrgb&w=800", 4.8, 18, "Relax")
];
