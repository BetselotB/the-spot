export const categories = [
  { id: 'burgers', name: 'Burgers', icon: 'CupSoda' },
  { id: 'wraps-local', name: 'Wraps & Local Favorites', icon: 'Utensils' },
  { id: 'fasting', name: 'Fasting Options', icon: 'Leaf' },
  { id: 'hot-drinks', name: 'Hot Drinks', icon: 'Coffee' },
  { id: 'iced-drinks', name: 'Iced Drinks', icon: 'IceCream' },
  { id: 'mojitos', name: 'Mojitos', icon: 'GlassWater' },
  { id: 'juices-shakes', name: 'Juices & Milkshakes', icon: 'Milk' },
  { id: 'soft-drinks', name: 'Soft Drinks', icon: 'Beer' },
  { id: 'water', name: 'Water', icon: 'Droplet' }
];

export const menuItems = [
  // --- BURGERS ---
  {
    id: 'b1',
    categoryId: 'burgers',
    name: 'Cheese Burger',
    price: 600,
    description: 'Juicy beef patty topped with melted cheddar cheese, fresh lettuce, sliced tomatoes, caramelized onions, and our signature burger sauce on a toasted brioche bun.',
    image: '/images/cheese_burger.webp',
    tags: ['Popular', 'Classic'],
    calories: '620 kcal'
  },
  {
    id: 'b2',
    categoryId: 'burgers',
    name: 'Double Cheese Burger',
    price: 700,
    description: 'Two flame-grilled beef patties with double melted cheddar cheese, crisp pickles, mustard, and ketchup, served on a toasted sesame bun.',
    image: '/images/double_cheese_burger.webp',
    tags: ['Best Seller', 'Double Patty'],
    calories: '890 kcal'
  },
  {
    id: 'b3',
    categoryId: 'burgers',
    name: 'Special Burger',
    price: 800,
    description: 'Our premium burger loaded with a juicy beef patty, cheddar cheese, crispy bacon, a fried egg, sautéed mushrooms, onion rings, and a rich BBQ aioli.',
    image: '/images/food-1550547660-d9450f859349.webp',
    tags: ['Chef Special', 'Loaded'],
    calories: '950 kcal'
  },

  // --- WRAPS & LOCAL FAVORITES ---
  {
    id: 'w1',
    categoryId: 'wraps-local',
    name: 'Chicken Burrito',
    price: 750,
    description: 'Flour tortilla packed with grilled shredded chicken breast, seasoned Mexican rice, black beans, sweet corn, melted Monterey Jack cheese, and fresh pico de gallo.',
    image: '/images/burrito_1.webp',
    images: ['/images/burrito_1.webp', '/images/burrito_2.webp'],
    tags: ['Savory', 'Spicy Opt.'],
    calories: '540 kcal'
  },
  {
    id: 'w2',
    categoryId: 'wraps-local',
    name: 'Beef Burrito',
    price: 700,
    description: 'Warm tortilla stuffed with seasoned minced beef, kidney beans, zesty cilantro-lime rice, sour cream, guacamole, and a blend of Mexican cheeses.',
    image: '/images/burrito_2.webp',
    images: ['/images/burrito_2.webp', '/images/burrito_1.webp'],
    tags: ['Hearty'],
    calories: '590 kcal'
  },
  {
    id: 'w3',
    categoryId: 'wraps-local',
    name: 'Chicken Wrap / Shawarma',
    price: 600,
    description: 'Thinly sliced spiced chicken marinated in Middle Eastern herbs, wrapped in flatbread with garlic toum sauce, crisp lettuce, cucumbers, and pickled turnips.',
    image: '/images/food-opt-w3_wrap.webp',
    tags: ['Middle Eastern', 'Best Seller'],
    calories: '480 kcal'
  },
  {
    id: 'w4',
    categoryId: 'wraps-local',
    name: 'Beef Wrap / Shawarma',
    price: 600,
    description: 'Tender shaved beef shawarma wrapped in shrak bread with sliced onions, fresh sumac, parsley, grilled tomatoes, and a rich tahini drizzle.',
    image: '/images/beef_wrap_1.webp',
    images: ['/images/beef_wrap_1.webp', '/images/beef_wrap_2.webp'],
    tags: ['Flavorful'],
    calories: '510 kcal'
  },
  {
    id: 'w5',
    categoryId: 'wraps-local',
    name: 'Tuna Wrap',
    price: 600,
    description: 'Premium flaked tuna tossed in light lemon mayonnaise, wrapped with sweet corn, shredded iceberg lettuce, and cucumber slices in a spinach tortilla.',
    image: '/images/food-1528735602780-2552fd46c7af.webp',
    tags: ['Light & Fresh'],
    calories: '390 kcal'
  },
  {
    id: 'w6',
    categoryId: 'wraps-local',
    name: 'Egg Wrap',
    price: 350,
    description: 'Fluffy scrambled eggs, fresh chives, and diced bell peppers wrapped in a warm, toasted tortilla. Perfect morning fuel.',
    image: '/images/egg_wrap_1.webp',
    images: ['/images/egg_wrap_1.webp', '/images/egg_wrap_2.webp'],
    tags: ['Breakfast'],
    calories: '320 kcal'
  },
  {
    id: 'w7',
    categoryId: 'wraps-local',
    name: 'Egg Cheese Wrap',
    price: 400,
    description: 'A classic breakfast favorite! Soft scrambled eggs combined with a generous layer of melted mozzarella and cheddar cheese inside a grilled wrap.',
    image: '/images/egg_wrap_2.webp',
    images: ['/images/egg_wrap_2.webp', '/images/egg_wrap_1.webp'],
    tags: ['Cheesy', 'Breakfast'],
    calories: '430 kcal'
  },
  {
    id: 'w8',
    categoryId: 'wraps-local',
    name: 'Special Fetira',
    price: 300,
    description: 'Traditional thin, flaky layered pastry folded with honey, eggs, and a light spread of local soft cheese, pan-fried to crispy golden perfection.',
    image: '/images/Special Fetira.jpg',
    tags: ['Traditional', 'Sweet & Savory'],
    calories: '450 kcal'
  },
  {
    id: 'w9',
    categoryId: 'wraps-local',
    name: 'Special Chechebsa',
    price: 350,
    description: 'A beloved local specialty of torn flatbread lightly pan-fried in seasoned clarified butter (kibe) and Berbere spice, generously sweetened with organic honey and served with yogurt.',
    image: '/images/Chechebsa.jpg',
    tags: ['Traditional', 'Local Favorite'],
    calories: '550 kcal'
  },

  // --- FASTING OPTIONS ---
  {
    id: 'f1',
    categoryId: 'fasting',
    name: 'Vegetable Wrap',
    price: 450,
    description: 'A nutritious mix of roasted bell peppers, zucchini, eggplant, tomatoes, and hummus wrapped in a whole-wheat tortilla and lightly pressed.',
    image: '/images/food-opt-f1_wrap.webp',
    tags: ['Fasting', 'Vegan', 'Healthy'],
    calories: '310 kcal'
  },
  {
    id: 'f2',
    categoryId: 'fasting',
    name: 'Soya Wrap',
    price: 500,
    description: 'Savory textured soya chunks marinated in light spices, sautéed with onions, bell peppers, and garlic, wrapped snugly in a crisp flatbread.',
    image: '/images/food-opt-f2_wrap.webp',
    tags: ['Fasting', 'Vegan', 'High Protein'],
    calories: '380 kcal'
  },
  {
    id: 'f3',
    categoryId: 'fasting',
    name: 'Normal Fetira with Honey',
    price: 250,
    description: 'Layered flaky traditional flatbread, griddled with vegetable oil and served warm with a side of pure, rich highland honey.',
    image: '/images/food-1509440159596-0249088772ff.webp',
    tags: ['Fasting', 'Vegan', 'Sweet'],
    calories: '360 kcal'
  },
  {
    id: 'f4',
    categoryId: 'fasting',
    name: 'Chechebsa',
    price: 300,
    description: 'Authentic local flatbread torn and sautéed in local vegetable oil blended with spicy berbere, sweetened with pure organic honey.',
    image: '/images/food-1546069901-ba9599a7e63c.webp',
    tags: ['Fasting', 'Vegan', 'Traditional'],
    calories: '490 kcal'
  },

  // --- HOT DRINKS ---
  {
    id: 'h1',
    categoryId: 'hot-drinks',
    name: 'Coffee',
    price: 100,
    description: 'Rich and aromatic single-shot espresso brewed from premium local organic Arabica beans.',
    image: '/images/hot1.png',
    tags: ['Espresso', 'Local Blend'],
    calories: '5 kcal'
  },
  {
    id: 'h2',
    categoryId: 'hot-drinks',
    name: 'Double Coffee',
    price: 200,
    description: 'Double shot of our rich espresso, providing a deep, robust coffee punch to kickstart your day.',
    image: '/images/hot1.png',
    tags: ['Double Shot'],
    calories: '10 kcal'
  },
  {
    id: 'h3',
    categoryId: 'hot-drinks',
    name: 'Tea',
    price: 60,
    description: 'Freshly brewed black tea infused with local aromatic spices like cardamom, cinnamon, and cloves.',
    image: '/images/hot1.png',
    tags: ['Spiced'],
    calories: '2 kcal'
  },
  {
    id: 'h4',
    categoryId: 'hot-drinks',
    name: 'Machiato',
    price: 120,
    description: 'A shot of espresso "stained" with a dollop of warm, velvety steamed milk foam.',
    image: '/images/hot1.png',
    tags: ['Classic'],
    calories: '35 kcal'
  },
  {
    id: 'h5',
    categoryId: 'hot-drinks',
    name: 'Double Machiato',
    price: 200,
    description: 'Two shots of espresso stained with warm milk foam, balancing intensity with a creamy texture.',
    image: '/images/hot1.png',
    tags: ['Strong & Creamy'],
    calories: '55 kcal'
  },
  {
    id: 'h6',
    categoryId: 'hot-drinks',
    name: 'Cafe Latte',
    price: 200,
    description: 'A smooth blend of espresso and a generous amount of steamed milk, topped with a delicate layer of foam.',
    image: '/images/hot1.png',
    tags: ['Smooth'],
    calories: '120 kcal'
  },
  {
    id: 'h7',
    categoryId: 'hot-drinks',
    name: 'Milk',
    price: 150,
    description: 'Warm, steamed whole milk with a creamy froth. Comforting and simple.',
    image: '/images/hot1.png',
    tags: ['Pure'],
    calories: '150 kcal'
  },
  {
    id: 'h8',
    categoryId: 'hot-drinks',
    name: 'Coffee + Tea',
    price: 100,
    description: 'A unique and popular local combo of rich black tea mixed with a shot of strong espresso. Known locally as "Spry".',
    image: '/images/hot1.png',
    tags: ['Local Classic', 'Unique'],
    calories: '20 kcal'
  },
  {
    id: 'h9',
    categoryId: 'hot-drinks',
    name: 'Lemon Tea',
    price: 80,
    description: 'Warm, soothing black tea with fresh squeezed lemon juice and a hint of honey.',
    image: '/images/hot1.png',
    tags: ['Refreshing'],
    calories: '15 kcal'
  },
  {
    id: 'h10',
    categoryId: 'hot-drinks',
    name: 'Ginger Tea',
    price: 80,
    description: 'Hot water infused with fresh, spicy crushed ginger roots. Perfect for digestion and warmth.',
    image: '/images/hot1.png',
    tags: ['Herbal', 'Spicy'],
    calories: '2 kcal'
  },
  {
    id: 'h11',
    categoryId: 'hot-drinks',
    name: 'Ginger with Honey',
    price: 90,
    description: 'Traditional hot ginger tea sweetened with a spoonful of pure organic honey.',
    image: '/images/hot1.png',
    tags: ['Herbal', 'Soothing'],
    calories: '60 kcal'
  },
  {
    id: 'h12',
    categoryId: 'hot-drinks',
    name: 'Special Tea',
    price: 200,
    description: 'A premium blend of spiced tea leaves, organic honey, fresh ginger, lemon, and a hint of mint.',
    image: '/images/hot1.png',
    tags: ['Signature'],
    calories: '75 kcal'
  },
  {
    id: 'h13',
    categoryId: 'hot-drinks',
    name: 'Capuccino',
    price: 200,
    description: 'Equal parts espresso, steamed milk, and heavy foam, dusted with high-quality cocoa powder.',
    image: '/images/hot1.png',
    tags: ['Creamy'],
    calories: '110 kcal'
  },
  {
    id: 'h14',
    categoryId: 'hot-drinks',
    name: 'Hot Chocolate',
    price: 200,
    description: 'Rich, melted premium dark chocolate whisked with hot creamy milk, topped with a dusting of cocoa.',
    image: '/images/hot1.png',
    tags: ['Sweet', 'Decadent'],
    calories: '290 kcal'
  },
  {
    id: 'h15',
    categoryId: 'hot-drinks',
    name: 'Matcha Latte',
    price: 200,
    description: 'Authentic stone-ground green tea matcha whisked with silky steamed milk. Earthy, creamy, and antioxidant-rich.',
    image: '/images/hot1.png',
    tags: ['Healthy', 'Japanese Matcha'],
    calories: '130 kcal'
  },

  // --- ICED DRINKS ---
  {
    id: 'i1',
    categoryId: 'iced-drinks',
    name: 'Iced Latte',
    price: 250,
    description: 'Chilled espresso poured over fresh whole milk and ice, with optional simple syrup.',
    image: '/images/ice1.png',
    tags: ['Cold Brewed', 'Refreshing'],
    calories: '100 kcal'
  },
  {
    id: 'i2',
    categoryId: 'iced-drinks',
    name: 'Iced Tea',
    price: 200,
    description: 'Chilled black tea with fresh lemon slices, mint leaves, and ice cubes. A perfect thirst quencher.',
    image: '/images/ice2.png',
    tags: ['Citrusy'],
    calories: '45 kcal'
  },
  {
    id: 'i3',
    categoryId: 'iced-drinks',
    name: 'Iced Coffee',
    price: 200,
    description: 'Bold cold brew coffee served over ice blocks, offering a smooth, less acidic, full-bodied kick.',
    image: '/images/ice3.png',
    tags: ['Bold', 'Zero Sugar'],
    calories: '5 kcal'
  },
  {
    id: 'i4',
    categoryId: 'iced-drinks',
    name: 'Iced Matcha Latte',
    price: 250,
    description: 'Vibrant green tea matcha shaken with milk and sweet vanilla syrup, served cold over ice.',
    image: '/images/ice4.png',
    tags: ['Antioxidant', 'Sweet'],
    calories: '140 kcal'
  },

  // --- MOJITOS ---
  {
    id: 'm1',
    categoryId: 'mojitos',
    name: 'Classic Mojito',
    price: 250,
    description: 'Muddled fresh mint leaves, lime wedges, and raw cane sugar, topped with sparkling club soda and crushed ice. 100% non-alcoholic.',
    image: '/images/classic_mojito_1.webp',
    images: ['/images/classic_mojito_1.webp', '/images/classic_mojito_2.webp'],
    tags: ['Minty', 'Mocktail'],
    calories: '90 kcal'
  },
  {
    id: 'm2',
    categoryId: 'mojitos',
    name: 'Strawberry Mojito',
    price: 250,
    description: 'Muddled fresh ripe strawberries, mint leaves, lime juice, and sweet syrup, finished with sparkling soda and ice.',
    image: '/images/strawberry_mojito_1.webp',
    images: ['/images/strawberry_mojito_1.webp', '/images/strawberry_mojito_2.webp'],
    tags: ['Fruity', 'Mocktail'],
    calories: '110 kcal'
  },

  // --- JUICES & MILKSHAKES ---
  {
    id: 'j1',
    categoryId: 'juices-shakes',
    name: 'Avocado Juice',
    price: 200,
    description: 'Thick, creamy purée of fresh local avocados, lightly layered with fresh lime and honey. Rich in healthy fats.',
    image: '/images/Av.jpg',
    tags: ['Creamy', 'Fresh'],
    calories: '280 kcal'
  },
  {
    id: 'j2',
    categoryId: 'juices-shakes',
    name: 'Mango Juice',
    price: 200,
    description: 'Sweet and smooth puréed seasonal mangoes, served chilled. Tastes like liquid sunshine.',
    image: '/images/food-opt-j2_mango.webp',
    tags: ['Tropical', 'Fresh'],
    calories: '160 kcal'
  },
  {
    id: 'j3',
    categoryId: 'juices-shakes',
    name: 'Avocado Milkshake',
    price: 250,
    description: 'Creamy avocado blended with cold whole milk, vanilla ice cream, and sweetened with organic honey.',
    image: '/images/food-1572490122747-3968b75cc699.webp',
    tags: ['Indulgent'],
    calories: '340 kcal'
  },
  {
    id: 'j4',
    categoryId: 'juices-shakes',
    name: 'Mango Milkshake',
    price: 250,
    description: 'Sweet mango pulp blended with rich vanilla ice cream, cold milk, and a pinch of cardamom.',
    image: '/images/food-1572490122747-3968b75cc699.webp',
    tags: ['Fruity & Creamy'],
    calories: '310 kcal'
  },
  {
    id: 'j5',
    categoryId: 'juices-shakes',
    name: 'Special Juice',
    price: 300,
    description: 'A beautiful layered juice featuring avocado, mango, and papaya, topped with fresh fruit slices and a drizzle of honey.',
    image: '/images/food-1505253716362-afaea1d3d1af.webp',
    tags: ['Layered', 'Signature'],
    calories: '320 kcal'
  },

  // --- SOFT DRINKS ---
  {
    id: 's1',
    categoryId: 'soft-drinks',
    name: 'Coca-Cola soft drink',
    price: 100,
    description: 'Refreshing 500ml ice-cold bottled Coca-Cola.',
    image: '/images/co.jpg',
    tags: ['500ml Bottled'],
    calories: '140 kcal'
  },
  {
    id: 's2',
    categoryId: 'soft-drinks',
    name: 'Sprite soft drink',
    price: 100,
    description: 'Refreshing 500ml ice-cold bottled Sprite.',
    image: '/images/sp.jpg',
    tags: ['500ml Bottled'],
    calories: '140 kcal'
  },
  {
    id: 's3',
    categoryId: 'soft-drinks',
    name: 'Fanta soft drink',
    price: 100,
    description: 'Refreshing 500ml ice-cold bottled Fanta.',
    image: '/images/fa.webp',
    tags: ['500ml Bottled'],
    calories: '140 kcal'
  },
  {
    id: 's4',
    categoryId: 'soft-drinks',
    name: 'Merinda soft drink',
    price: 100,
    description: 'Refreshing 500ml ice-cold bottled Merinda.',
    image: '/images/Mr.jpg',
    tags: ['500ml Bottled'],
    calories: '140 kcal'
  },

  // --- WATER ---
  {
    id: 'wt1',
    categoryId: 'water',
    name: 'Water 1/2 Litre',
    price: 40,
    description: 'Chilled or room-temperature 500ml bottle of purified mineral water.',
    image: '/images/food-1548839140-29a749e1cf4d.webp',
    tags: ['Mineral Water'],
    calories: '0 kcal'
  },
  {
    id: 'wt2',
    categoryId: 'water',
    name: 'Water 1 Litre',
    price: 70,
    description: '1000ml bottle of purified mineral water. Perfect for sharing.',
    image: '/images/food-1548839140-29a749e1cf4d.webp',
    tags: ['Mineral Water'],
    calories: '0 kcal'
  }
];
