/* Changes: shared localStorage cart and dark-mode preference. No order or payment data is sent to a server. */
(() => {
  const CART_KEY = 'gilanis-cart-v1';
  const THEME_KEY = 'gilanis-dark-mode';
  const read = () => { try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch { return []; } };
  const write = items => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent('gilanis-cart-updated'));
  };
  window.GilanisCart = {
    items: read,
    save: write,
    add(id, quantity = 1) {
      const product = GilanisPricing.getProduct(id);
      if (!product) return;
      const items = read();
      const current = items.find(item => item.id === id);
      const amount = Math.max(1, Math.floor(Number(quantity) || 1));
      if (current) current.quantity += amount;
      else items.push({ id, quantity: amount });
      write(items);
    },
    setQuantity(id, quantity) {
      const items = read();
      const item = items.find(entry => entry.id === id);
      if (item) item.quantity = Math.max(1, Math.floor(Number(quantity) || 1));
      write(items);
    },
    remove(id) { write(read().filter(item => item.id !== id)); },
    clear() { write([]); },
    count() { return read().reduce((sum, item) => sum + item.quantity, 0); },
    subtotal() {
      return read().reduce((sum, item) => {
        const product = GilanisPricing.getProduct(item.id);
        return sum + (product ? GilanisPricing.unitPrice(product, item.quantity) * item.quantity : 0);
      }, 0);
    },
    deliveryFee(location = 'other') {
      return location === 'nairobi-kikuyu' && this.subtotal() > 50000 ? 0 : 1500;
    },
    themeKey: THEME_KEY
  };
  window.siteState = () => ({
    darkMode: localStorage.getItem(THEME_KEY) === 'true',
    mobileMenu: false,
    _cartVersion: 0,
    get cartCount() { return this._cartVersion, GilanisCart.count(); },
    init() {
      this.$watch('darkMode', value => localStorage.setItem(THEME_KEY, String(value)));
      window.addEventListener('gilanis-cart-updated', () => this._cartVersion++);
      window.addEventListener('storage', event => {
        if (event.key === CART_KEY) this._cartVersion++;
        if (event.key === THEME_KEY) this.darkMode = event.newValue === 'true';
      });
    }
  });
})();
