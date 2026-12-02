FISHIN' LINE — The Bluefin Collection
Custom storefront demo (static HTML / CSS / JS, no build step)

HOW TO RUN
1. Fastest: double-click index.html. It opens in your browser and works.
2. Recommended (so the hash routes and images behave exactly like the live demo):
   - macOS / Linux:  open a terminal in this folder and run
       python3 -m http.server 8000
     then visit http://localhost:8000
   - Windows: open a terminal in this folder and run
       py -m http.server 8000
     then visit http://localhost:8000
   - Or with Node installed:  npx serve .

FILES
  index.html   page shell, fonts, cart drawer + mobile menu markup
  styles.css   all styling (design tokens at the top)
  app.js       product catalogue, routes, cart, demo checkout
  assets/img/  all photography used on the site

NOTES
  - Navigation is hash-based: #/ , #/shop , #/tees , #/hoodies , #/hats ,
    #/bundles , #/bundle/pair , #/bundle/set , #/product/<slug> , #/about
  - Cart is saved in localStorage (key fishinline.cart.v3).
  - Checkout and payment are a front-end demo only: no order is sent anywhere.
  - Free shipping over $75; flat $6 under that.
  - Prices and copy live in the PRODUCTS / BUNDLES arrays in app.js.
