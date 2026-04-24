const fs = require('fs');

const data = {
  menu: [
    { id: "paneer-tikka", name: "Classic Paneer Tikka", category: "snacks", price: 320, description: "Char-grilled paneer marinated in yogurt and secret spices.", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "vada-pav-lux", name: "Artisanal Vada Pav", category: "snacks", price: 120, description: "Street classic with spiced potato dumpling and fiery garlic chutney.", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=900&q=80", popular: false },
    { id: "hara-bhara", name: "Hara Bhara Kebab", category: "snacks", price: 280, description: "Spinach and green pea patties served with mint dip.", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "spring-rolls", name: "Golden Spring Rolls", category: "snacks", price: 240, description: "Crispy rolls stuffed with farm-fresh vegetables.", image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=900&q=80", popular: false },

    { id: "dal-makhani-sig", name: "Signature Dal Makhani", category: "main-course", price: 420, description: "24-hour slow cooked black lentils with churned butter.", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "shahi-paneer", name: "Shahi Paneer", category: "main-course", price: 450, description: "Paneer cubes in a rich, velvety cashew and saffron gravy.", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "veg-handi", name: "Mixed Veg Handi", category: "main-course", price: 380, description: "Seasonal vegetables simmered in an earthen clay pot.", image: "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?auto=format&fit=crop&w=900&q=80", popular: false },
    { id: "dum-biryani", name: "Lucknowi Dum Biryani", category: "main-course", price: 480, description: "Saffron infused basmati rice with marinated vegetables.", image: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "palak-paneer", name: "Garlic Palak Paneer", category: "main-course", price: 410, description: "Fresh spinach puree with roasted garlic and paneer.", image: "https://images.unsplash.com/photo-1618449840665-9ed506d73a34?auto=format&fit=crop&w=900&q=80", popular: false },

    { id: "chili-paneer", name: "Chili Paneer Dry", category: "chinese", price: 350, description: "Indo-Chinese classic with bell peppers and soy glaze.", image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "schezwan-noodles", name: "Schezwan Noodles", category: "chinese", price: 320, description: "Fiery noodles tossed in house-made schezwan sauce.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80", popular: false },
    { id: "manchurian-gravy", name: "Manchurian Gravy", category: "chinese", price: 340, description: "Vegetable balls in a thick ginger-garlic sauce.", image: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?auto=format&fit=crop&w=900&q=80", popular: false },

    { id: "butter-dosa", name: "Benne Butter Dosa", category: "south-indian", price: 220, description: "Crisp dosa topped with locally sourced white butter.", image: "https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "idli-platter", name: "Steamed Idli Platter", category: "south-indian", price: 180, description: "Fluffy rice cakes served with four types of chutney.", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80", popular: false },
    { id: "vada-sambar", name: "Medu Vada Sambar", category: "south-indian", price: 160, description: "Crispy lentil donuts served with tangy lentil soup.", image: "https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=900&q=80", popular: false },

    { id: "kesar-rasmalai", name: "Kesar Rasmalai", category: "desserts", price: 180, description: "Soft cottage cheese dumplings in saffron milk.", image: "https://images.unsplash.com/photo-1590080876351-41c8c6926b12?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "brownie-sizzle", name: "Sizzling Brownie", category: "desserts", price: 250, description: "Hot brownie with vanilla ice cream and chocolate lava.", image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "moong-dal-halwa", name: "Desi Ghee Halwa", category: "desserts", price: 150, description: "Rich lentil pudding roasted in pure desi ghee.", image: "https://images.unsplash.com/photo-1551529834-525807d6b4f3?auto=format&fit=crop&w=900&q=80", popular: false },

    { id: "hazelnut-frappe", name: "Hazelnut Frappe", category: "drinks", price: 210, description: "Iced blended coffee with premium hazelnut syrup.", image: "https://images.unsplash.com/photo-1461023058943-07cb1ce8dbb4?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "mojito-classic", name: "Virgin Mint Mojito", category: "drinks", price: 160, description: "Refreshing blend of mint, lime, and sparkling water.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80", popular: false },
    { id: "masala-chaas", name: "Pudina Masala Chaas", category: "drinks", price: 90, description: "Traditional buttermilk with roasted cumin and mint.", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=80", popular: false },

    { id: "veg-burger", name: "Crispy Veg Burger", category: "fast-food", price: 180, description: "Double-stacked crispy veggie patty with special sauce and fresh slaw.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "cheese-pizza", name: "Classic Margherita Pizza", category: "fast-food", price: 320, description: "Hand-tossed pizza with San Marzano tomatoes and fresh mozzarella.", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "loaded-fries", name: "Peri Peri Loaded Fries", category: "fast-food", price: 160, description: "Golden fries tossed in peri peri seasoning with cheese dip.", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "paneer-wrap", name: "Paneer Tikka Wrap", category: "fast-food", price: 200, description: "Grilled paneer and crunchy veggies wrapped in a soft flour tortilla.", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80", popular: false },
    { id: "veg-momos", name: "Steamed Veg Momos", category: "fast-food", price: 140, description: "Tibetan-style dumplings stuffed with spiced vegetables.", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "aloo-tikki", name: "Aloo Tikki Chaat", category: "fast-food", price: 120, description: "Crispy potato patties topped with chutneys, yogurt and crunchy sev.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80", popular: false },
    { id: "grilled-sandwich", name: "Club Grilled Sandwich", category: "fast-food", price: 170, description: "Triple-layer grilled sandwich with cheese, vegetables and pesto.", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80", popular: false },
    { id: "corn-cob", name: "Masala Corn on Cob", category: "fast-food", price: 80, description: "Roasted corn rubbed with lime, butter and chili seasoning.", image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=900&q=80", popular: false },
    { id: "nachos-platter", name: "Loaded Nachos Platter", category: "fast-food", price: 260, description: "Crispy tortilla chips with salsa, guacamole and jalapenos.", image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=900&q=80", popular: true },
    { id: "mango-lassi", name: "Mango Lassi Smoothie", category: "fast-food", price: 130, description: "Fresh Alphonso mango blended with creamy yogurt and cardamom.", image: "https://images.unsplash.com/photo-1553530979-7ee52a2670c4?auto=format&fit=crop&w=900&q=80", popular: false }
  ],
  serviceRequests: []
};

fs.writeFileSync('./db.json', JSON.stringify(data, null, 2));
console.log("Database seeded successfully with", data.menu.length, "dishes.");
