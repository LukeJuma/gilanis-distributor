/* Changes: shared Alpine helpers for catalog, product, cart, checkout, quote and calculator interactions. */
window.homePage = () => ({
  products: ['rina-oil-20l','basmati-rice-25kg','red-bull-24-pack','sunlight-detergent-2kg'].map(id => GilanisPricing.getProduct(id)).filter(Boolean),
  categories: [
    {id:'cooking-oils',name:'Cooking Oils',description:'Cooking oil in wholesale sizes',icon:'fa-oil-can'},
    {id:'rice',name:'Rice & Grains',description:'Rice bags for bulk orders',icon:'fa-seedling'},
    {id:'flour',name:'Flour',description:'Maize and wheat flour bales',icon:'fa-wheat-awn'},
    {id:'energy-drinks',name:'Energy Drinks',description:'Energy drinks by the pack',icon:'fa-bolt'},
    {id:'detergents',name:'Detergents',description:'Detergents and bleach',icon:'fa-spray-can'},
    {id:'soaps',name:'Soaps',description:'Soap bars for wholesale',icon:'fa-soap'}
  ],
  categoryCount(id) { return GILANIS_PRODUCTS.filter(product => product.category === id).length; },
  add(product) { GilanisCart.add(product.id); }
});
window.shopPage = () => ({
  products: GILANIS_PRODUCTS,
  search: '', category: new URLSearchParams(location.search).get('category') || 'all',
  brand: 'all', maxPrice: 10000, inStockOnly: false, onSaleOnly: false, sort: 'name',
  get brands() { return [...new Set(this.products.map(p => p.brand))].sort(); },
  get filteredProducts() {
    let list = this.products.filter(p => {
      const match = `${p.name} ${p.brand} ${GilanisPricing.categoryName(p.category)}`.toLowerCase().includes(this.search.toLowerCase());
      return match && (this.category === 'all' || p.category === this.category) &&
        (this.brand === 'all' || p.brand === this.brand) && p.price <= this.maxPrice &&
        (!this.inStockOnly || p.stockStatus === 'in-stock') && (!this.onSaleOnly || p.tiers.length > 0);
    });
    return list.sort((a,b) => this.sort === 'price-low' ? a.price-b.price : this.sort === 'price-high' ? b.price-a.price : this.sort === 'brand' ? a.brand.localeCompare(b.brand) : a.name.localeCompare(b.name));
  },
  add(product) { GilanisCart.add(product.id); }
});

window.productPage = () => ({
  product: GilanisPricing.getProduct(new URLSearchParams(location.search).get('id')) || GILANIS_PRODUCTS[0],
  quantity: 1,
  get safeQuantity() { return Math.max(1,Math.floor(Number(this.quantity)||1)); },
  get unitPrice() { return GilanisPricing.unitPrice(this.product, this.safeQuantity); },
  get total() { return this.unitPrice * this.safeQuantity; },
  get related() { return GILANIS_PRODUCTS.filter(p => p.category === this.product.category && p.id !== this.product.id).slice(0,4); },
  add() { GilanisCart.add(this.product.id, this.safeQuantity); }
});

window.calculatorPage = () => ({
  productId: GILANIS_PRODUCTS[0].id, quantity: 1, area:'other', products: GILANIS_PRODUCTS,
  get product() { return GilanisPricing.getProduct(this.productId); },
  get safeQuantity() { return Math.max(1,Math.floor(Number(this.quantity)||1)); },
  get unitPrice() { return GilanisPricing.unitPrice(this.product, this.safeQuantity); },
  get subtotal() { return this.unitPrice * this.safeQuantity; },
  get savings() { return (this.product.price - this.unitPrice) * this.safeQuantity; },
  get deliveryFee() { return this.area === 'nairobi-kikuyu' && this.subtotal > 50000 ? 0 : 1500; },
  add() { GilanisCart.add(this.productId, this.quantity); }
});

window.cartPage = () => ({
  area: 'other', _version: 0,
  init() { window.addEventListener('gilanis-cart-updated', () => this._version++); },
  get rows() { this._version; return GilanisCart.items().map(item => ({...item, product:GilanisPricing.getProduct(item.id)})).filter(row => row.product); },
  price(product, quantity) { return GilanisPricing.unitPrice(product, quantity); },
  get subtotal() { return this.rows.reduce((sum,row) => sum + this.price(row.product,row.quantity)*row.quantity,0); },
  get deliveryFee() { return this.area === 'nairobi-kikuyu' && this.subtotal > 50000 ? 0 : 1500; },
  get total() { return this.subtotal + (this.rows.length ? this.deliveryFee : 0); },
  get count() { return GilanisCart.count(); },
  update(row, value) { GilanisCart.setQuantity(row.id,value); },
  remove(row) { GilanisCart.remove(row.id); }
});

window.checkoutPage = () => ({
  area:'other', _version:0, name:'', phone:'', location:'', notes:'',
  init() { window.addEventListener('gilanis-cart-updated', () => this._version++); },
  get rows() { this._version; return GilanisCart.items().map(item => ({...item, product:GilanisPricing.getProduct(item.id)})).filter(row => row.product); },
  price(product, quantity) { return GilanisPricing.unitPrice(product, quantity); },
  get subtotal() { return this.rows.reduce((sum,row) => sum+this.price(row.product,row.quantity)*row.quantity,0); },
  get deliveryFee() { return this.area === 'nairobi-kikuyu' && this.subtotal > 50000 ? 0 : 1500; },
  get total() { return this.subtotal + (this.rows.length ? this.deliveryFee : 0); },
  get orderMessage() {
    const lines = this.rows.map(row => `${row.product.name} x ${row.quantity} @ KSh ${this.price(row.product,row.quantity).toLocaleString()} = KSh ${(this.price(row.product,row.quantity)*row.quantity).toLocaleString()}`);
    return `Hello Gilanis, I would like to place this wholesale order.\nName: ${this.name}\nPhone: ${this.phone}\nDelivery location: ${this.location}\nItems:\n${lines.join('\n')}\nSubtotal: KSh ${this.subtotal.toLocaleString()}\nDelivery: KSh ${this.deliveryFee.toLocaleString()}\nEstimated total: KSh ${this.total.toLocaleString()}\nNotes: ${this.notes || 'None'}\nPlease confirm stock, delivery and payment details.`;
  },
  submit() { if (!this.rows.length || this.subtotal < 5000) return; window.open(`https://wa.me/254752023457?text=${encodeURIComponent(this.orderMessage)}`,'_blank','noopener'); }
});

window.quotePage = () => ({
  name:'', business:'', phone:'', items:'', location:'',
  submit() {
    const message = `Hello Gilanis, I would like a wholesale quote.\nName: ${this.name}\nBusiness: ${this.business}\nPhone: ${this.phone}\nProducts and quantities: ${this.items}\nDelivery location: ${this.location}`;
    window.open(`https://wa.me/254752023457?text=${encodeURIComponent(message)}`,'_blank','noopener');
  }
});
