# VELORA — Obsidian Luxury

This bundle contains the VELORA restaurant storefront source files.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive dark luxury styling
- `app.js` — menu catalogue, category filters, search and client-side cart
- `README.md` — setup and launch notes

## Upload to GitHub (Android)
1. Download and extract this ZIP on your phone.
2. Open the repository `https://github.com/abdulwahabbusiness211-dev/velora-restaurant`.
3. Choose **Add file → Upload files**.
4. Select the extracted `index.html`, `styles.css`, `app.js`, and `README.md` files (not the ZIP).
5. Commit directly to `main`.

## Important production requirements
This is a deployable storefront frontend, not the complete production ordering system. The cart currently runs in the browser. Reservation and checkout controls explicitly do not transmit real requests. Before accepting customers, connect:
- a server-side API and PostgreSQL database for menu, orders and reservations;
- authentication and authorization for the admin dashboard;
- a payment provider account and verified merchant credentials if online payments are required;
- verified restaurant address, phone, opening hours, menu and prices.

Do not publish real customer or payment data through client-side JavaScript. Store secrets only in server-side environment variables.


## Restaurant OS connection
The storefront reads its live menu from the VELORA workspace in Restaurant OS. Same-origin Vercel functions under `api/velora/` proxy requests server-side using encrypted environment variables. The integration secret is never exposed in browser code. Reservation requests are recorded in Restaurant OS for staff confirmation. Online order submission remains disabled until the owner confirms the menu and PKR prices.
