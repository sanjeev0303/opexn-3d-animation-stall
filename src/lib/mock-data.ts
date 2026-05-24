import { ExhibitorData } from "@/types";

export const MOCK_EXHIBITORS: ExhibitorData[] = [
  {
    ID: 1,
    name: "HydraFlask",
    description: "HydraFlask is dedicated to keeping you hydrated in style. Our premium insulated stainless steel bottles are designed for the modern adventurer, office worker, and athlete. We combine durability with sleek aesthetics to create the perfect vessel for your favorite beverages, keeping them cold for 24 hours or hot for 12.\n\nBorn from a desire to reduce plastic waste and elevate the drinking experience, HydraFlask has grown into a global community of hydration enthusiasts. Whether you are scaling a mountain peak, enduring a marathon meeting, or simply enjoying a quiet morning coffee, our bottles are engineered to perform. We use high-grade 18/8 stainless steel that doesn't transfer flavor and is tough enough to withstand any journey.",
    banner: "https://images.unsplash.com/photo-1553531384-cc64ac80f931?w=1200&h=600&fit=crop",
    logo: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop",
    websiteURL: "https://hydraflask.example.com",
    pitchDeck: "https://example.com/pitchdeck_hydra.pdf",
    dpiitCertNumber: "DIPP_HYDRA_01",
    founderName: "Sarah Jennings",
    location: "Austin, TX",
    stage: "Growth",
    sector: "Consumer Goods",
    platformType: "Manufacturer",
    address: {
      ID: 101,
      city: "Austin",
      pincode: "78701",
      state: "Texas",
      street: "1200 Hydration Blvd",
    },
    director: {
      ID: 201,
      directorName: "Sarah Jennings",
      directorEmail: "sarah@hydraflask.example.com",
    },
    products: [
      {
        ID: 301,
        title: "Classic Matte Black",
        description: "Our signature matte black bottle is the epitome of understated elegance and rugged performance. Featuring 32oz of vacuum-insulated perfection, this bottle is your daily driver. The unique Tempest Coat powder-coated finish ensures a slip-free grip even with sweaty hands, making it your reliable companion for high-intensity workouts or challenging hikes.",
        price: 35,
        category: "Bottles",
        audio: "/audio/voice-gen/ID-1/1-301.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/bottle_1.png" },
          { url: "/item_image/bottle_2.png" },
          { url: "/item_image/bottle_3.png" },
        ]
      },
      {
        ID: 302,
        title: "Summit Series Grey",
        description: "Engineered for the absolute peak of performance, the Summit Series Grey edition is built for those who refuse to compromise. This bottle features a reinforced stainless steel rim for added structural integrity and a specialized 'Flow-Max' lid designed for effortless sipping while on the go.",
        price: 40,
        category: "Bottles",
        audio: "/audio/voice-gen/ID-1/1-302.mp3",
        voiceGender: "male",
        images: [
          { url: "/item_image/bottle_2.png" },
          { url: "/item_image/bottle_3.png" },
          { url: "/item_image/bottle_4.png" },
        ]
      },
      {
        ID: 303,
        title: "Ocean Blue Traveler",
        description: "Inspired by the deep sea, this blue bottle brings a splash of color to your day. Fits in most car cup holders and comes with a flex cap for easy carrying.",
        price: 38,
        category: "Bottles",
        audio: "/audio/voice-gen/ID-1/1-303.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/bottle_3.png" },
          { url: "/item_image/bottle_4.png" },
          { url: "/item_image/bottle_5.png" },
        ]
      },
      {
        ID: 304,
        title: "Urban Slate",
        description: "Sleek and professional. The Urban Slate bottle is perfect for the boardroom or the gym. Its minimalist design is complemented by its high-performance temperature retention.",
        price: 35,
        category: "Bottles",
        audio: "/audio/voice-gen/ID-1/1-304.mp3",
        voiceGender: "male",
        images: [
          { url: "/item_image/bottle_4.png" },
          { url: "/item_image/bottle_5.png" },
          { url: "/item_image/bottle_6.png" },
        ]
      },
      {
        ID: 305,
        title: "Alpine White",
        description: "Pure and simple. The Alpine White bottle resists scratches and dents. A favorite among outdoor enthusiasts for its visibility and clean look.",
        price: 35,
        category: "Bottles",
        audio: "/audio/voice-gen/ID-1/1-305.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/bottle_5.png" },
          { url: "/item_image/bottle_6.png" },
          { url: "/item_image/bottle_1.png" },
        ]
      },
      {
        ID: 306,
        title: "Midnight Runner",
        description: "Designed for the night owls. This dark edition features reflective accents for safety during evening runs. Lightweight yet durable.",
        price: 32,
        category: "Bottles",
        audio: "/audio/voice-gen/ID-1/1-306.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/bottle_6.png" },
          { url: "/item_image/bottle_1.png" },
          { url: "/item_image/bottle_2.png" },
        ]
      },
    ],
    spoc: {
      ID: 401,
      Name: "Mike Ross",
      Email: "mike@hydraflask.example.com",
      Phone: "+1-512-555-0101",
      Position: "Sales Lead",
    },
    revenueInfo: {
      ID: 501,
      revenueBracket: "$5M - $10M",
      userImpact: 150000,
    },
    fundingInfo: {
      ID: 601,
      fundingType: "Series B",
    },
  },
  {
    ID: 2,
    name: "FizzPop Beverages",
    description: "Bringing the sparkle to your life. FizzPop is a global leader in carbonated soft drinks, offering the iconic flavors you know and love. From the classic cola kick to fruity explosions, we bottle happiness and refreshment for every occasion.",
    banner: "https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=1200&h=600&fit=crop",
    logo: "https://images.unsplash.com/photo-1581098365948-6a5a912b7a49?w=400&h=400&fit=crop",
    websiteURL: "https://fizzpop.example.com",
    pitchDeck: "https://example.com/pitchdeck_fizz.pdf",
    dpiitCertNumber: "DIPP_FIZZ_02",
    founderName: "John Pemberton III",
    location: "Atlanta, GA",
    stage: "Growth",
    sector: "Food & Beverage",
    platformType: "Manufacturer",
    address: {
      ID: 102,
      city: "Atlanta",
      pincode: "30313",
      state: "Georgia",
      street: "1 Fizz Way",
    },
    director: {
      ID: 202,
      directorName: "John Pemberton III",
      directorEmail: "john@fizzpop.example.com",
    },
    products: [
      {
        ID: 307,
        title: "Classic Cola",
        description: "The original taste that started it all. Perfect balance of sweetness and carbonation. Best served ice cold for maximum refreshment.",
        price: 2,
        category: "Soda",
        audio: "/audio/voice-gen/ID-2/2-307.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/coca-cola.png" },
          { url: "/item_image/pepsi.png" },
        ]
      },
      {
        ID: 308,
        title: "Orange Blast",
        description: "A burst of sunny orange flavor in every sip. Caffeine-free and full of fun fruitiness. A favorite for parties and picnics.",
        price: 2,
        category: "Soda",
        audio: "/audio/voice-gen/ID-2/2-308.mp3",
        voiceGender: "male",
        images: [
          { url: "/item_image/fanta.png" },
          { url: "/item_image/sprite.png" },
        ]
      },
      {
        ID: 309,
        title: "Cola Blue Edition",
        description: "A smoother, bolder take on the classic cola. Features a hint of vanilla and caramel notes for a unique taste experience.",
        price: 2,
        category: "Soda",
        audio: "/audio/voice-gen/ID-2/2-309.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/pepsi.png" },
          { url: "/item_image/coca-cola.png" },
        ]
      },
      {
        ID: 310,
        title: "Lemon-Lime Sparkle",
        description: "Crisp, clear, and caffeine-free. The ultimate thirst quencher with a clean lemon-lime taste that cuts through the heat.",
        price: 2,
        category: "Soda",
        audio: "/audio/voice-gen/ID-2/2-310.mp3",
        voiceGender: "male",
        images: [
          { url: "/item_image/sprite.png" },
          { url: "/item_image/mountain-deew.png" },
        ]
      },
      {
        ID: 311,
        title: "Mountain Citrus",
        description: "Charge up with the intense citrus flavor of Mountain Citrus. Packed with caffeine to fuel your adventures and gaming sessions.",
        price: 2.50,
        category: "Soda",
        audio: "/audio/voice-gen/ID-2/2-311.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/mountain-deew.png" },
          { url: "/item_image/sprite.png" },
        ]
      },
    ],
    spoc: {
      ID: 402,
      Name: "Alice Soda",
      Email: "alice@fizzpop.example.com",
      Phone: "+1-404-555-0102",
      Position: "Marketing Director",
    },
    revenueInfo: {
      ID: 502,
      revenueBracket: "$50M+",
      userImpact: 1000000,
    },
    fundingInfo: {
      ID: 602,
      fundingType: "Public",
    },
  },
  {
    ID: 3,
    name: "Chef's Pantry",
    description: "Authentic flavors from around the world, delivered to your kitchen. Chef's Pantry specializes in premium noodles and pasta, sourced from the finest ingredients. We believe that a great meal starts with a great base.",
    banner: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=1200&h=600&fit=crop",
    logo: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=400&fit=crop",
    websiteURL: "https://chefspantry.example.com",
    pitchDeck: "https://example.com/pitchdeck_chef.pdf",
    dpiitCertNumber: "DIPP_CHEF_03",
    founderName: "Gordon Ramsey-Li",
    location: "San Francisco, CA",
    stage: "Growth",
    sector: "Food & Beverage",
    platformType: "Manufacturer",
    address: {
      ID: 103,
      city: "San Francisco",
      pincode: "94110",
      state: "California",
      street: "88 Culinary Ave",
    },
    director: {
      ID: 203,
      directorName: "Gordon Ramsey-Li",
      directorEmail: "gordon@chefspantry.example.com",
    },
    products: [
      {
        ID: 312,
        title: "Italian Spaghetti",
        description: "Classic durum wheat semolina spaghetti. Perfect al dente texture every time. The ideal partner for your bolognese or carbonara sauces.",
        price: 4,
        category: "Pasta",
        audio: "/audio/voice-gen/ID-3/3-312.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/noodle_1.png" },
          { url: "/item_image/noodle_1.png" },
        ]
      },
      {
        ID: 313,
        title: "Egg Noodles",
        description: "Rich and savory egg noodles, perfect for stir-fries and soups. Made with free-range eggs for a golden color and authentic taste.",
        price: 5,
        category: "Noodles",
        audio: "/audio/voice-gen/ID-3/3-313.mp3",
        voiceGender: "male",
        images: [
          { url: "/item_image/noodle_1.png" },
          { url: "/item_image/noodle_2.png" },
        ]
      },
      {
        ID: 314,
        title: "Spicy Chicken Ramen",
        description: "Instant comfort in a bowl. Our spicy chicken flavor packs a punch of heat with a savory broth. Ready in just 3 minutes.",
        price: 1.50,
        category: "Instant Noodles",
        audio: "/audio/voice-gen/ID-3/3-314.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/noodle_2.png" },
          { url: "/item_image/noodle_3.png" },
        ]
      },
      {
        ID: 315,
        title: "Rice Vermicelli",
        description: "Delicate gluten-free rice noodles. Excellent for spring rolls, salads, or pho. Soakes up flavors beautifully without getting mushy.",
        price: 4.50,
        category: "Noodles",
        audio: "/audio/voice-gen/ID-3/3-315.mp3",
        voiceGender: "male",
        images: [
          { url: "/item_image/noodle_3.png" },
          { url: "/item_image/noodle_4.png" },
        ]
      },
      {
        ID: 316,
        title: "Fettuccine Nests",
        description: "Broad, flat ribbons of pasta that hold creamy sauces exceptionally well. Try it with Alfredo or a hearty ragu.",
        price: 5,
        category: "Pasta",
        audio: "/audio/voice-gen/ID-3/3-316.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/noodle_4.png" },
          { url: "/item_image/noodle_5.png" },
        ]
      },
      {
        ID: 317,
        title: "Japanese Soba",
        description: "Nutty buckwheat noodles, traditionally served cold with dipping sauce or hot in broth. A healthy and delicious option rich in fiber.",
        price: 6,
        category: "Noodles",
        audio: "/audio/voice-gen/ID-3/3-317.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/noodle_5.png" },
          { url: "/item_image/noodle_6.png" },
        ]
      },
      {
        ID: 318,
        title: "Udon Packs",
        description: "Thick, chewy udon noodles vacuum sealed for freshness. Great for hearty soups and stir-fries.",
        price: 5.50,
        category: "Noodles",
        audio: "/audio/voice-gen/ID-3/3-318.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/noodle_6.png" },
          { url: "/item_image/noodle_1.png" },
        ]
      },
    ],
    spoc: {
      ID: 403,
      Name: "Tina Chang",
      Email: "tina@chefspantry.example.com",
      Phone: "+1-415-555-0103",
      Position: "Product Manager",
    },
    revenueInfo: {
      ID: 503,
      revenueBracket: "$10M - $50M",
      userImpact: 200000,
    },
    fundingInfo: {
      ID: 603,
      fundingType: "Series C",
    },
  },
  {
    ID: 4,
    name: "RedGold Condiments",
    description: "The gold standard in condiments. We source the ripest, sun-drenched tomatoes to create ketchups and sauces that define flavor. No artificial preservatives, just pure, tangy goodness.",
    banner: "https://images.unsplash.com/photo-1592921870583-aeafb0639ffe?w=1200&h=600&fit=crop",
    logo: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=400&fit=crop",
    websiteURL: "https://redgold.example.com",
    pitchDeck: "https://example.com/pitchdeck_redgold.pdf",
    dpiitCertNumber: "DIPP_RED_04",
    founderName: "Heinz Fischer",
    location: "Pittsburgh, PA",
    stage: "Growth",
    sector: "Food & Beverage",
    platformType: "Manufacturer",
    address: {
      ID: 104,
      city: "Pittsburgh",
      pincode: "15212",
      state: "Pennsylvania",
      street: "57 Tomato Lane",
    },
    director: {
      ID: 204,
      directorName: "Heinz Fischer",
      directorEmail: "heinz@redgold.example.com",
    },
    products: [
      {
        ID: 319,
        title: "Classic Tomato Ketchup",
        description: "Thick, rich, and full of flavor. Our classic ketchup is America's favorite condiment. Perfect for burgers, fries, and everything in between.",
        price: 3,
        category: "Condiments",
        audio: "/audio/voice-gen/ID-4/4-319.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/ketchup.png" },
          { url: "/item_image/ketchup_1.png" },
        ]
      },
      {
        ID: 320,
        title: "Squeeze Bottle Ketchup",
        description: "The same great taste in a convenient easy-squeeze bottle. No mess, no waiting. Designed to fit perfectly in your fridge door.",
        price: 3.50,
        category: "Condiments",
        audio: "/audio/voice-gen/ID-4/4-320.mp3",
        voiceGender: "male",
        images: [
          { url: "/item_image/ketchup_1.png" },
          { url: "/item_image/ketchup_2.png" },
        ]
      },
      {
        ID: 321,
        title: "Family Size Ketchup",
        description: "For the true ketchup lovers. This bulk size ensures you never run out during a barbecue. Great value for families.",
        price: 5,
        category: "Condiments",
        audio: "/audio/voice-gen/ID-4/4-321.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/ketchup_2.png" },
          { url: "/item_image/ketchup_3.png" },
        ]
      },
      {
        ID: 322,
        title: "Organic Ketchup",
        description: "Made from 100% certified organic tomatoes and sugar. A simpler recipe with a cleaner taste for the health-conscious consumer.",
        price: 4.50,
        category: "Condiments",
        audio: "/audio/voice-gen/ID-4/4-322.mp3",
        voiceGender: "male",
        images: [
          { url: "/item_image/ketchup_3.png" },
          { url: "/item_image/ketchup_4.png" },
        ]
      },
      {
        ID: 323,
        title: "Spicy Ketchup",
        description: "Ketchup with a kick! Infused with jalapeño peppers for a spicy twist. Adds zing to eggs and sandwiches.",
        price: 4,
        category: "Condiments",
        audio: "/audio/voice-gen/ID-4/4-323.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/ketchup_4.png" },
          { url: "/item_image/katchup_6.png" },
        ]
      },
      {
        ID: 324,
        title: "No Sugar Added Ketchup",
        description: "All the taste without the guilt. Sweetened naturally with stevia, reducing calories by 75%. Keto-friendly.",
        price: 4.50,
        category: "Condiments",
        audio: "/audio/voice-gen/ID-4/4-324.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/katchup_6.png" },
          { url: "/item_image/ketchupp_5.png" },
        ]
      },
      {
        ID: 325,
        title: "Chef's Reserve Ketchup",
        description: "Premium batch ketchup made with heirloom tomatoes and balsamic vinegar. A gourmet upgrade for your table.",
        price: 6,
        category: "Condiments",
        audio: "/audio/voice-gen/ID-4/4-325.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/ketchupp_5.png" },
          { url: "/item_image/ketchup.png" },
        ]
      },
    ],
    spoc: {
      ID: 404,
      Name: "Mary Tomato",
      Email: "mary@redgold.example.com",
      Phone: "+1-412-555-0104",
      Position: "Operations Head",
    },
    revenueInfo: {
      ID: 504,
      revenueBracket: "$10M - $50M",
      userImpact: 300000,
    },
    fundingInfo: {
      ID: 604,
      fundingType: "Private",
    },
  },
  {
    ID: 5,
    name: "WonderToys",
    description: "Inspiring imagination through play. WonderToys creates safe, durable, and educational toys that children love. From classic building blocks to action figures, we spark creativity in the next generation.",
    banner: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=1200&h=600&fit=crop",
    logo: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=400&fit=crop",
    websiteURL: "https://wondertoys.example.com",
    pitchDeck: "https://example.com/pitchdeck_wonder.pdf",
    dpiitCertNumber: "DIPP_TOY_05",
    founderName: "Walt Disney-ish",
    location: "Orlando, FL",
    stage: "Growth",
    sector: "Consumer Goods",
    platformType: "Manufacturer",
    address: {
      ID: 105,
      city: "Orlando",
      pincode: "32801",
      state: "Florida",
      street: "500 Fun St",
    },
    director: {
      ID: 205,
      directorName: "Walt Disney-ish",
      directorEmail: "walt@wondertoys.example.com",
    },
    products: [
      {
        ID: 326,
        title: "Rainbow Stacking Rings",
        description: "A classic developmental toy for toddlers. Develops hand-eye coordination and color recognition. Made from safe, BPA-free plastic.",
        price: 15,
        category: "Toys",
        audio: "/audio/voice-gen/ID-5/5-326.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/toy_1.png" },
          { url: "/item_image/toy_2.png" },
        ]
      },
      {
        ID: 327,
        title: "Mecha-Bot Action Figure",
        description: "The ultimate defender of the galaxy. Fully articulated limbs and cool accessories make this robot ready for any battle.",
        price: 25,
        category: "Toys",
        audio: "/audio/voice-gen/ID-5/5-327.mp3",
        voiceGender: "male",
        images: [
          { url: "/item_image/toy_2.png" },
          { url: "/item_image/toy_3.png" },
        ]
      },
      {
        ID: 328,
        title: "Cuddly Teddy Bear",
        description: "Soft, huggable, and adorable. This classic teddy bear features a satin bow and premium plush fur. The perfect gift for any child.",
        price: 20,
        category: "Toys",
        audio: "/audio/voice-gen/ID-5/5-328.mp3",
        voiceGender: "female",
        images: [
          { url: "/item_image/toy_3.png" },
          { url: "/item_image/toy_1.png" },
        ]
      },
    ],
    spoc: {
      ID: 405,
      Name: "Tom Builder",
      Email: "tom@wondertoys.example.com",
      Phone: "+1-407-555-0105",
      Position: "Creative Director",
    },
    revenueInfo: {
      ID: 505,
      revenueBracket: "$1M - $5M",
      userImpact: 50000,
    },
    fundingInfo: {
      ID: 605,
      fundingType: "Series A",
    },
  },
  {
    ID: 6,
    name: "NextGen Gadgets",
    description: "Innovating your daily life with cutting-edge technology. NextGen Gadgets brings you the latest in wearable tech, smart home devices, and audio accessories. Our mission is to seamlessly integrate technology into your lifestyle.",
    banner: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1200&h=600&fit=crop",
    logo: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=400&fit=crop",
    websiteURL: "https://nextgengadgets.example.com",
    pitchDeck: "https://example.com/pitchdeck_nextgen.pdf",
    dpiitCertNumber: "DIPP_NEXT_06",
    founderName: "Tech Innovator",
    location: "San Jose, CA",
    stage: "Growth",
    sector: "Technology",
    platformType: "Manufacturer",
    address: {
      ID: 106,
      city: "San Jose",
      pincode: "95110",
      state: "California",
      street: "101 Silicon Way",
    },
    director: {
      ID: 206,
      directorName: "Tech Innovator",
      directorEmail: "ceo@nextgengadgets.example.com",
    },
    products: [
      {
        ID: 329,
        title: "Smart Watch Pro",
        description: "Stay connected and track your health with our premium Smart Watch Pro. Features heart rate monitoring, GPS, and a 3-day battery life.",
        price: 199,
        category: "Electronics",
        images: [
          { url: "/item_image/gadget_1.png" },
          { url: "/item_image/gadget_2.png" },
        ]
      },
      {
        ID: 330,
        title: "Wireless Earbuds Elite",
        description: "Immerse yourself in high-quality sound with active noise cancellation. Ergonomic fit for all-day comfort.",
        price: 129,
        category: "Audio",
        images: [
          { url: "/item_image/gadget_2.png" },
          { url: "/item_image/gadget_3.png" },
        ]
      },
      {
        ID: 331,
        title: "Portable Power Bank",
        description: "Never run out of battery again. 20000mAh capacity with fast charging support for all your devices.",
        price: 49,
        category: "Accessories",
        images: [
          { url: "/item_image/gadget_3.png" },
          { url: "/item_image/gadget_4.png" },
        ]
      },
      {
        ID: 332,
        title: "VR Headset X",
        description: "Experience virtual reality like never before. Ultra-low latency and 4K resolution per eye.",
        price: 299,
        category: "Electronics",
        images: [
          { url: "/item_image/gadget_4.png" },
          { url: "/item_image/gadget_5.png" },
        ]
      },
      {
        ID: 333,
        title: "Smart Speaker Mini",
        description: "Compact smart speaker with powerful sound. Control your smart home with voice commands.",
        price: 39,
        category: "Audio",
        images: [
          { url: "/item_image/gadget_5.png" },
          { url: "/item_image/gadget_6.png" },
        ]
      },
      {
        ID: 334,
        title: "Fitness Tracker Band",
        description: "Track your steps, sleep, and workouts with this lightweight and durable fitness band.",
        price: 29,
        category: "Wearables",
        images: [
          { url: "/item_image/gadget_6.png" },
          { url: "/item_image/gadget_1.png" },
        ]
      },
    ],
    spoc: {
      ID: 406,
      Name: "Sarah Tech",
      Email: "sarah@nextgengadgets.example.com",
      Phone: "+1-408-555-0106",
      Position: "Product Manager",
    },
    revenueInfo: {
      ID: 506,
      revenueBracket: "$10M - $50M",
      userImpact: 500000,
    },
    fundingInfo: {
      ID: 606,
      fundingType: "Series B",
    },
  },
  {
    ID: 7,
    name: "UrbanWear Apparel",
    description: "Fashion-forward streetwear for the modern urban lifestyle. UrbanWear combines comfort with cutting-edge design, creating apparel that transitions seamlessly from day to night. Our collections feature premium fabrics, bold patterns, and sustainable manufacturing practices.",
    banner: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop",
    logo: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    websiteURL: "https://urbanwear.example.com",
    pitchDeck: "https://example.com/pitchdeck_urban.pdf",
    dpiitCertNumber: "DIPP_URBAN_07",
    founderName: "Marcus Chen",
    location: "Los Angeles, CA",
    stage: "Growth",
    sector: "Fashion & Apparel",
    platformType: "Manufacturer",
    address: {
      ID: 107,
      city: "Los Angeles",
      pincode: "90015",
      state: "California",
      street: "550 Fashion District Blvd",
    },
    director: {
      ID: 207,
      directorName: "Marcus Chen",
      directorEmail: "marcus@urbanwear.example.com",
    },
    products: [
      {
        ID: 335,
        title: "Classic Hoodie Black",
        description: "Our signature oversized hoodie crafted from premium French terry cotton. Features a kangaroo pocket and adjustable drawstring hood.",
        price: 89,
        category: "Hoodies",
        images: [
          { url: "/item_image/bottle_1.png" },
          { url: "/item_image/bottle_2.png" },
        ]
      },
      {
        ID: 336,
        title: "Retro Track Jacket",
        description: "Vintage-inspired track jacket with modern tailoring. Breathable mesh lining and contrast piping details.",
        price: 120,
        category: "Jackets",
        images: [
          { url: "/item_image/bottle_2.png" },
          { url: "/item_image/bottle_3.png" },
        ]
      },
      {
        ID: 337,
        title: "Cargo Joggers Olive",
        description: "Utility-style joggers with multiple pockets and tapered fit. Elastic waistband with internal drawstring.",
        price: 75,
        category: "Pants",
        images: [
          { url: "/item_image/bottle_3.png" },
          { url: "/item_image/bottle_4.png" },
        ]
      },
      {
        ID: 338,
        title: "Graphic Tee Collection",
        description: "Limited edition graphic tees featuring original artwork. 100% organic cotton, pre-shrunk.",
        price: 45,
        category: "T-Shirts",
        images: [
          { url: "/item_image/bottle_4.png" },
          { url: "/item_image/bottle_5.png" },
        ]
      },
    ],
    spoc: {
      ID: 407,
      Name: "Jordan Lee",
      Email: "jordan@urbanwear.example.com",
      Phone: "+1-213-555-0107",
      Position: "Brand Director",
    },
    revenueInfo: {
      ID: 507,
      revenueBracket: "$5M - $10M",
      userImpact: 75000,
    },
    fundingInfo: {
      ID: 607,
      fundingType: "Series A",
    },
  },
  {
    ID: 8,
    name: "GreenLife Organics",
    description: "Pure, organic, and sustainable. GreenLife Organics brings farm-to-table freshness to your kitchen with certified organic products. We partner with local farmers who share our commitment to environmental stewardship and healthy living.",
    banner: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=600&fit=crop",
    logo: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=400&fit=crop",
    websiteURL: "https://greenlife.example.com",
    pitchDeck: "https://example.com/pitchdeck_green.pdf",
    dpiitCertNumber: "DIPP_GREEN_08",
    founderName: "Emma Thompson",
    location: "Portland, OR",
    stage: "Growth",
    sector: "Organic Foods",
    platformType: "Manufacturer",
    address: {
      ID: 108,
      city: "Portland",
      pincode: "97201",
      state: "Oregon",
      street: "123 Organic Way",
    },
    director: {
      ID: 208,
      directorName: "Emma Thompson",
      directorEmail: "emma@greenlife.example.com",
    },
    products: [
      {
        ID: 339,
        title: "Raw Honey Pure",
        description: "Unfiltered, unpasteurized raw honey from local beekeepers. Rich in natural enzymes and antioxidants.",
        price: 18,
        category: "Honey",
        images: [
          { url: "/item_image/noodle_1.png" },
          { url: "/item_image/noodle_2.png" },
        ]
      },
      {
        ID: 340,
        title: "Organic Quinoa",
        description: "Premium organic quinoa sourced from sustainable farms. High in protein and fiber, perfect for healthy meals.",
        price: 12,
        category: "Grains",
        images: [
          { url: "/item_image/noodle_2.png" },
          { url: "/item_image/noodle_3.png" },
        ]
      },
      {
        ID: 341,
        title: "Cold-Pressed Olive Oil",
        description: "Extra virgin olive oil, cold-pressed from hand-picked olives. Perfect for cooking and dressings.",
        price: 24,
        category: "Oils",
        images: [
          { url: "/item_image/noodle_3.png" },
          { url: "/item_image/noodle_4.png" },
        ]
      },
      {
        ID: 342,
        title: "Organic Almond Butter",
        description: "Creamy almond butter made from roasted California almonds. No added sugar or preservatives.",
        price: 16,
        category: "Spreads",
        images: [
          { url: "/item_image/noodle_4.png" },
          { url: "/item_image/noodle_5.png" },
        ]
      },
      {
        ID: 343,
        title: "Green Tea Matcha",
        description: "Ceremonial grade matcha powder from Kyoto, Japan. Smooth, rich flavor with natural energy boost.",
        price: 32,
        category: "Tea",
        images: [
          { url: "/item_image/noodle_5.png" },
          { url: "/item_image/noodle_6.png" },
        ]
      },
    ],
    spoc: {
      ID: 408,
      Name: "David Green",
      Email: "david@greenlife.example.com",
      Phone: "+1-503-555-0108",
      Position: "Supply Chain Manager",
    },
    revenueInfo: {
      ID: 508,
      revenueBracket: "$10M - $50M",
      userImpact: 120000,
    },
    fundingInfo: {
      ID: 608,
      fundingType: "Series B",
    },
  },
  {
    ID: 9,
    name: "SparkHome Decor",
    description: "Transform your living space with SparkHome's curated collection of modern home decor. From minimalist Scandinavian designs to bold statement pieces, we help you create spaces that inspire and delight.",
    banner: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&h=600&fit=crop",
    logo: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400&h=400&fit=crop",
    websiteURL: "https://sparkhome.example.com",
    pitchDeck: "https://example.com/pitchdeck_spark.pdf",
    dpiitCertNumber: "DIPP_SPARK_09",
    founderName: "Isabella Martinez",
    location: "Miami, FL",
    stage: "MVP",
    sector: "Home & Living",
    platformType: "Trader",
    address: {
      ID: 109,
      city: "Miami",
      pincode: "33101",
      state: "Florida",
      street: "888 Design District Ave",
    },
    director: {
      ID: 209,
      directorName: "Isabella Martinez",
      directorEmail: "isabella@sparkhome.example.com",
    },
    products: [
      {
        ID: 344,
        title: "Ceramic Vase Set",
        description: "Handcrafted ceramic vases in neutral tones. Set of 3 varying sizes for versatile styling.",
        price: 65,
        category: "Vases",
        images: [
          { url: "/item_image/toy_1.png" },
          { url: "/item_image/toy_2.png" },
        ]
      },
      {
        ID: 345,
        title: "Woven Area Rug",
        description: "Hand-woven area rug with geometric patterns. Made from sustainable jute fibers. 5x7 feet.",
        price: 189,
        category: "Rugs",
        images: [
          { url: "/item_image/toy_2.png" },
          { url: "/item_image/toy_3.png" },
        ]
      },
      {
        ID: 346,
        title: "LED Table Lamp",
        description: "Minimalist LED table lamp with touch dimmer. Warm ambient lighting for any room.",
        price: 85,
        category: "Lighting",
        images: [
          { url: "/item_image/toy_3.png" },
          { url: "/item_image/toy_1.png" },
        ]
      },
      {
        ID: 347,
        title: "Throw Pillow Collection",
        description: "Set of 4 decorative throw pillows with removable covers. Premium velvet fabric.",
        price: 95,
        category: "Textiles",
        images: [
          { url: "/item_image/gadget_1.png" },
          { url: "/item_image/gadget_2.png" },
        ]
      },
    ],
    spoc: {
      ID: 409,
      Name: "Sofia Rodriguez",
      Email: "sofia@sparkhome.example.com",
      Phone: "+1-305-555-0109",
      Position: "Creative Director",
    },
    revenueInfo: {
      ID: 509,
      revenueBracket: "$1M - $5M",
      userImpact: 25000,
    },
    fundingInfo: {
      ID: 609,
      fundingType: "Seed",
    },
  },
  {
    ID: 10,
    name: "PeakFit Athletics",
    description: "Engineered for performance. PeakFit Athletics develops cutting-edge sports equipment and athletic wear designed for serious athletes. Our products are tested by professionals and built to withstand the most demanding training regimens.",
    banner: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&h=600&fit=crop",
    logo: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop",
    websiteURL: "https://peakfit.example.com",
    pitchDeck: "https://example.com/pitchdeck_peak.pdf",
    dpiitCertNumber: "DIPP_PEAK_10",
    founderName: "Ryan Brooks",
    location: "Denver, CO",
    stage: "Growth",
    sector: "Sports & Fitness",
    platformType: "Manufacturer",
    address: {
      ID: 110,
      city: "Denver",
      pincode: "80202",
      state: "Colorado",
      street: "1500 Athletic Drive",
    },
    director: {
      ID: 210,
      directorName: "Ryan Brooks",
      directorEmail: "ryan@peakfit.example.com",
    },
    products: [
      {
        ID: 348,
        title: "Pro Training Shoes",
        description: "Lightweight training shoes with responsive cushioning. Breathable mesh upper and non-slip sole.",
        price: 145,
        category: "Footwear",
        images: [
          { url: "/item_image/gadget_2.png" },
          { url: "/item_image/gadget_3.png" },
        ]
      },
      {
        ID: 349,
        title: "Resistance Band Set",
        description: "Complete set of 5 resistance bands with varying tension levels. Includes door anchor and carrying bag.",
        price: 35,
        category: "Equipment",
        images: [
          { url: "/item_image/gadget_3.png" },
          { url: "/item_image/gadget_4.png" },
        ]
      },
      {
        ID: 350,
        title: "Compression Leggings",
        description: "High-performance compression leggings with moisture-wicking fabric. Four-way stretch for unrestricted movement.",
        price: 68,
        category: "Apparel",
        images: [
          { url: "/item_image/gadget_4.png" },
          { url: "/item_image/gadget_5.png" },
        ]
      },
      {
        ID: 351,
        title: "Foam Roller Pro",
        description: "High-density foam roller for muscle recovery. Textured surface for deep tissue massage.",
        price: 42,
        category: "Recovery",
        images: [
          { url: "/item_image/gadget_5.png" },
          { url: "/item_image/gadget_6.png" },
        ]
      },
      {
        ID: 352,
        title: "Gym Duffel Bag",
        description: "Large capacity gym bag with separate shoe compartment. Water-resistant material with padded straps.",
        price: 75,
        category: "Accessories",
        images: [
          { url: "/item_image/gadget_6.png" },
          { url: "/item_image/gadget_1.png" },
        ]
      },
    ],
    spoc: {
      ID: 410,
      Name: "Mike Strong",
      Email: "mike@peakfit.example.com",
      Phone: "+1-720-555-0110",
      Position: "Head of Sales",
    },
    revenueInfo: {
      ID: 510,
      revenueBracket: "$5M - $10M",
      userImpact: 85000,
    },
    fundingInfo: {
      ID: 610,
      fundingType: "Series A",
    },
  },
  {
    ID: 11,
    name: "GlowUp Beauty",
    description: "Clean beauty that works. GlowUp Beauty creates high-performance skincare and cosmetics using natural, cruelty-free ingredients. Our products are dermatologist-tested and suitable for all skin types.",
    banner: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200&h=600&fit=crop",
    logo: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
    websiteURL: "https://glowup.example.com",
    pitchDeck: "https://example.com/pitchdeck_glow.pdf",
    dpiitCertNumber: "DIPP_GLOW_11",
    founderName: "Olivia Kim",
    location: "New York, NY",
    stage: "Growth",
    sector: "Beauty & Cosmetics",
    platformType: "Manufacturer",
    address: {
      ID: 111,
      city: "New York",
      pincode: "10001",
      state: "New York",
      street: "200 Beauty Lane",
    },
    director: {
      ID: 211,
      directorName: "Olivia Kim",
      directorEmail: "olivia@glowup.example.com",
    },
    products: [
      {
        ID: 353,
        title: "Vitamin C Serum",
        description: "Brightening vitamin C serum with hyaluronic acid. Reduces dark spots and evens skin tone.",
        price: 48,
        category: "Skincare",
        images: [
          { url: "/item_image/ketchup.png" },
          { url: "/item_image/ketchup_1.png" },
        ]
      },
      {
        ID: 354,
        title: "Hydrating Face Cream",
        description: "Rich moisturizing cream with ceramides and niacinamide. 24-hour hydration for dry skin.",
        price: 42,
        category: "Skincare",
        images: [
          { url: "/item_image/ketchup_1.png" },
          { url: "/item_image/ketchup_2.png" },
        ]
      },
      {
        ID: 355,
        title: "Matte Lipstick Set",
        description: "Collection of 6 long-lasting matte lipsticks in versatile shades. Vegan formula.",
        price: 56,
        category: "Makeup",
        images: [
          { url: "/item_image/ketchup_2.png" },
          { url: "/item_image/ketchup_3.png" },
        ]
      },
      {
        ID: 356,
        title: "Gentle Cleanser",
        description: "pH-balanced gel cleanser for daily use. Removes makeup without stripping natural oils.",
        price: 28,
        category: "Skincare",
        images: [
          { url: "/item_image/ketchup_3.png" },
          { url: "/item_image/ketchup_4.png" },
        ]
      },
      {
        ID: 357,
        title: "Eye Cream Anti-Aging",
        description: "Targeted eye cream with peptides and caffeine. Reduces puffiness and fine lines.",
        price: 52,
        category: "Skincare",
        images: [
          { url: "/item_image/ketchup_4.png" },
          { url: "/item_image/katchup_6.png" },
        ]
      },
    ],
    spoc: {
      ID: 411,
      Name: "Lily Chen",
      Email: "lily@glowup.example.com",
      Phone: "+1-212-555-0111",
      Position: "Marketing Manager",
    },
    revenueInfo: {
      ID: 511,
      revenueBracket: "$10M - $50M",
      userImpact: 200000,
    },
    fundingInfo: {
      ID: 611,
      fundingType: "Series B",
    },
  },
  {
    ID: 12,
    name: "CloudSpace Software",
    description: "Empowering businesses with innovative cloud solutions. CloudSpace develops enterprise-grade software tools for project management, team collaboration, and workflow automation. Our platforms are trusted by Fortune 500 companies worldwide.",
    banner: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop",
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop",
    websiteURL: "https://cloudspace.example.com",
    pitchDeck: "https://example.com/pitchdeck_cloud.pdf",
    dpiitCertNumber: "DIPP_CLOUD_12",
    founderName: "Alex Kumar",
    location: "Seattle, WA",
    stage: "Growth",
    sector: "Enterprise Software",
    platformType: "Service Provider",
    address: {
      ID: 112,
      city: "Seattle",
      pincode: "98101",
      state: "Washington",
      street: "999 Cloud Tower",
    },
    director: {
      ID: 212,
      directorName: "Alex Kumar",
      directorEmail: "alex@cloudspace.example.com",
    },
    products: [
      {
        ID: 358,
        title: "ProjectHub Pro",
        description: "Comprehensive project management platform with Gantt charts, time tracking, and resource allocation.",
        price: 299,
        category: "Software",
        images: [
          { url: "/item_image/coca-cola.png" },
          { url: "/item_image/pepsi.png" },
        ]
      },
      {
        ID: 359,
        title: "TeamSync Collaboration",
        description: "Real-time team collaboration tool with video conferencing, file sharing, and integrated chat.",
        price: 199,
        category: "Software",
        images: [
          { url: "/item_image/pepsi.png" },
          { url: "/item_image/fanta.png" },
        ]
      },
      {
        ID: 360,
        title: "AutoFlow Automation",
        description: "No-code workflow automation platform. Connect apps and automate repetitive tasks effortlessly.",
        price: 249,
        category: "Software",
        images: [
          { url: "/item_image/fanta.png" },
          { url: "/item_image/sprite.png" },
        ]
      },
      {
        ID: 361,
        title: "DataVault Backup",
        description: "Enterprise backup solution with military-grade encryption. Automated daily backups with instant recovery.",
        price: 149,
        category: "Software",
        images: [
          { url: "/item_image/sprite.png" },
          { url: "/item_image/mountain-deew.png" },
        ]
      },
    ],
    spoc: {
      ID: 412,
      Name: "Priya Sharma",
      Email: "priya@cloudspace.example.com",
      Phone: "+1-206-555-0112",
      Position: "Enterprise Sales Lead",
    },
    revenueInfo: {
      ID: 512,
      revenueBracket: "$50M+",
      userImpact: 500000,
    },
    fundingInfo: {
      ID: 612,
      fundingType: "Series C",
    },
  }
];
