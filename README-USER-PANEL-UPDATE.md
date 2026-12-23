# PIANOT — User Panel Update

This update is based on the supplied PIANOT UI/UX Design Brief and preserves the existing static-site structure.

## User panel pages covered
- `dashboard.html` — user dashboard
- `library.html` — purchased sheet-music library
- `orders.html` and `order-details.html` — orders and order details
- `purchase-history.html` — purchase history
- `wishlist.html` — saved sheet music
- `profile.html` — account information
- `change-password.html` — password form

## UI improvements
- Dedicated mobile bottom navigation with active-page state and wishlist count
- Separate mobile account identity strip
- Mobile-first spacing, touch targets, responsive cards and form fields
- Improved desktop cards, navigation states, focus-visible accessibility and reduced-motion support
- Preserved PIANOT forest/sage/champagne/beige/soft-white palette and Persian RTL layout

## Functional scope and limitations
- Wishlist and profile display use the existing browser `localStorage` demo data.
- Password form validates input locally but does not change a real account password.
- Orders, payments, purchase history and purchased downloads require a backend/API and real order records. No sample transactions or fake download links were added.
- This is a front-end implementation; authentication, secure account storage, payment gateway, Jalali date data and real file delivery must be connected by the backend team.

Open `dashboard.html` locally to preview the panel. For mobile testing, use browser device emulation or a phone on the same local network.
