# Thendral Organics - JRBA Section 2

Responsive product page using plain HTML, CSS and JavaScript.

## Required seven-file repository
`index.html`, `css/style.css`, `js/app.js`, `js/cart.js`, `data/products.json`, `README.md`, `BUGS.md`.

## Run locally
Open this folder in VS Code, install Live Server, right-click `index.html` and choose **Open with Live Server**. Do not open using `file://`; `fetch()` requires a web server.

## Cart
Use the **+** and **-** buttons in the cart to adjust each product's quantity. Decreasing the last unit removes that product from the cart. The cart total updates as quantities change.

## Task 2 checks
- Oils: 3 products.
- All + search `millet`: 4 products.
- Snacks + search `MILLET`: 1 product (Millet Laddu).
- Search `paneer`: `No products match your search.`
- Kodo Millet and Coconut Oil: Out of stock label and disabled button.

## Task 4 checks
Add Foxtail Millet twice, Groundnut Oil once and Turmeric Powder once: `Cart: 4 items | ₹650.00`.
Run `removeFromCart("P04")`: `Cart: 3 items | ₹330.00`.
Run `removeFromCart("P99")`: no change, `Cart: 3 items | ₹330.00`.

## GitHub Pages
Create a public repository named exactly `jrba-frontend-<RegisterNumber>`. In Settings → Pages choose Deploy from a branch, `main`, `/(root)`, Save. Live URL: `https://<your-username>.github.io/jrba-frontend-<RegisterNumber>/`.

## Assessment reminders
Commit the exact freelancer starter cart first as `Add starter cart.js (with bugs)`, then fix one defect per commit using six messages beginning `Fix:`. Fill BUGS.md with your own debugging observations. Record actual responsive screenshots, Lighthouse score, AI prompts and verification. Report, AI log and demo video belong in the separate Drive folder, not this seven-file repository.
