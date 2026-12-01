/* Changes: centralized catalog data and quantity-based tier pricing for all listed products.
   Prices and tier quantities below are carried over from the supplied site listings;
   verify them before publishing. SKU, stock and photos remain TODO because no verified values were supplied. */
window.GILANIS_PRODUCTS = [
  { id:'rina-oil-20l', name:'Rina Cooking Oil - 20L', category:'cooking-oils', brand:'Rina', sku:'', unit:'20L container', price:4200, tiers:[{min:12,price:4000},{min:24,price:3850},{min:48,price:3700}], image:'/images/products/rina-oil-20l.jpg', stockStatus:'check', description:'Rina cooking oil in a 20 litre container for wholesale buyers.' },
  { id:'salit-oil-20l', name:'Salit Cooking Oil - 20L', category:'cooking-oils', brand:'Salit', sku:'', unit:'20L container', price:2340, tiers:[{min:20,price:2200}], image:'/images/products/salit-oil-20l.jpg', stockStatus:'check', description:'Salit cooking oil for bulk purchase.' },
  { id:'pika-oil-20l', name:'Pika Cooking Oil - 20L', category:'cooking-oils', brand:'Pika', sku:'', unit:'20L container', price:1150, tiers:[], image:'/images/products/pika-oil-20l.jpg', stockStatus:'check', description:'Pika cooking oil for wholesale buyers.' },
  { id:'sunflower-oil-20l', name:'Sunflower Oil - 20L', category:'cooking-oils', brand:'Sunflower', sku:'', unit:'20L container', price:2460, tiers:[], image:'/images/products/sunflower-oil-20l.jpg', stockStatus:'check', description:'Sunflower cooking oil for bulk purchase.' },
  { id:'fry-mate-oil-20l', name:'Fry Mate Oil - 20L', category:'cooking-oils', brand:'Fry Mate', sku:'', unit:'20L container', price:3900, tiers:[], image:'/images/products/fry-mate-oil-20l.jpg', stockStatus:'check', description:'Fry Mate cooking oil for wholesale buyers.' },
  { id:'basmati-rice-25kg', name:'Basmati Rice - 25kg', category:'rice', brand:'Basmati', sku:'', unit:'25kg bag', price:3800, tiers:[{min:20,price:3600}], image:'/images/products/basmati-rice-25kg.jpg', stockStatus:'check', description:'Basmati rice in a 25 kilogram bag.' },
  { id:'pishori-rice-25kg', name:'Pishori Rice - 25kg', category:'rice', brand:'Pishori', sku:'', unit:'25kg bag', price:4500, tiers:[{min:15,price:4300}], image:'/images/products/pishori-rice-25kg.jpg', stockStatus:'check', description:'Pishori rice for wholesale buyers.' },
  { id:'maize-flour-bale', name:'Maize Flour - Bale', category:'flour', brand:'Maize Flour', sku:'', unit:'bale', price:6300, tiers:[{min:10,price:6000}], image:'/images/products/maize-flour-bale.jpg', stockStatus:'check', description:'Maize flour sold by the bale.' },
  { id:'wheat-flour-bale', name:'Wheat Flour - Bale', category:'flour', brand:'Wheat Flour', sku:'', unit:'bale', price:5200, tiers:[{min:10,price:4900}], image:'/images/products/wheat-flour-bale.jpg', stockStatus:'check', description:'Wheat flour sold by the bale.' },
  { id:'red-bull-24-pack', name:'Red Bull Energy - 24 Pack', category:'energy-drinks', brand:'Red Bull', sku:'', unit:'24 pack', price:2550, tiers:[{min:10,price:2400}], image:'/images/products/red-bull-24-pack.jpg', stockStatus:'check', description:'Red Bull energy drink in a 24 pack.' },
  { id:'predator-24-pack', name:'Predator Energy - 24 Pack', category:'energy-drinks', brand:'Predator', sku:'', unit:'24 pack', price:1920, tiers:[{min:15,price:1800}], image:'/images/products/predator-24-pack.jpg', stockStatus:'check', description:'Predator energy drink in a 24 pack.' },
  { id:'sunlight-detergent-2kg', name:'Sunlight Detergent - 2kg', category:'detergents', brand:'Sunlight', sku:'', unit:'2kg pack', price:650, tiers:[{min:24,price:600}], image:'/images/products/sunlight-detergent-2kg.jpg', stockStatus:'check', description:'Sunlight detergent in a 2 kilogram pack.' },
  { id:'jik-bleach-1l', name:'Jik Bleach - 1L', category:'detergents', brand:'Jik', sku:'', unit:'1L bottle', price:180, tiers:[{min:48,price:165}], image:'/images/products/jik-bleach-1l.jpg', stockStatus:'check', description:'Jik bleach in a 1 litre bottle.' },
  { id:'menengai-soap', name:'Menengai Soap', category:'soaps', brand:'Menengai', sku:'', unit:'bar', price:280, tiers:[{min:30,price:260}], image:'/images/products/menengai-soap.jpg', stockStatus:'check', description:'Menengai soap sold by the bar.' },
  { id:'msafi-soap', name:'Msafi Soap', category:'soaps', brand:'Msafi', sku:'', unit:'bar', price:150, tiers:[{min:50,price:135}], image:'/images/products/msafi-soap.jpg', stockStatus:'check', description:'Msafi soap sold by the bar.' }
];

window.GilanisPricing = {
  getProduct(id) { return window.GILANIS_PRODUCTS.find(p => p.id === id); },
  unitPrice(product, quantity) {
    quantity = Math.max(1, Math.floor(Number(quantity) || 1));
    return [...(product?.tiers || [])].sort((a,b) => a.min-b.min).reduce((price,tier) => quantity >= tier.min ? tier.price : price, product?.price || 0);
  },
  categoryName(category) {
    return ({'cooking-oils':'Cooking Oils',rice:'Rice & Grains',flour:'Flour','energy-drinks':'Energy Drinks',detergents:'Detergents',soaps:'Soaps'})[category] || category;
  }
};
