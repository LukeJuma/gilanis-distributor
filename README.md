# Gilanis Distributor's - Wholesale Website

Responsive static wholesale catalog built with HTML, Tailwind CSS via CDN, Alpine.js and Font Awesome.

## Pages and shared files

- index.html - Homepage, ordering information and WhatsApp quote form
- shop.html - Catalog search, category/brand/price filters, stock and tier filters, sorting
- product.html - Product details loaded by ?id=...
- calculator.html - Quantity-based tier calculator
- cart.html - LocalStorage cart and quantity controls
- checkout.html - Customer details and WhatsApp order summary
- products.js - Shared catalog and tier prices
- cart.js - Shared cart and dark-mode persistence
- app.js - Alpine page helpers
- site.css - Shared softer controls, focus styles, smooth scrolling and page transitions
- images/products/product-placeholder.svg - Product image fallback

## Business details shown on the site

Gilanis Distributor's is based at Sigona, behind Golf Club, Kikuyu, Kenya. The site shows the supplied phone number, email, opening hours, minimum order, payment methods and delivery rules.

## Before publishing

- Confirm the product base prices and bulk tiers in products.js.
- Add real product and warehouse photos at the paths marked in the code.
- Fill in the confirmed SKU and stock details in products.js.
- Add the M-Pesa Paybill number, account instructions and bank payment details to checkout.
- Confirm whether the delivery fee rule is exactly as shown.

This is a static site. It does not process payments or store submitted orders; checkout prepares a WhatsApp message for the customer to send.

## Tech stack

- HTML5
- Tailwind CSS via CDN
- Alpine.js via CDN
- Font Awesome
- Plain JavaScript
