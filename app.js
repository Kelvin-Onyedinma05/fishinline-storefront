/* ============================================================
   FISHIN' LINE — storefront
   Hash-routed pages, photo catalogue, cart, demo checkout
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const money = (n) => "$" + (Number.isInteger(n) ? n : n.toFixed(2));

  /* ------------------------------------------------------------
     Catalogue
     ------------------------------------------------------------ */
  const CLOTHING_SIZES = ["S", "M", "L", "XL", "XXL"];

  const PRODUCTS = [
    {
      slug: "bluefin-pocket-tee",
      cat: "tees",
      name: "Bluefin Pocket Tee",
      price: 35,
      tag: "Best seller",
      tagRed: true,
      note: "240 GSM heavyweight cotton",
      blurb:
        "The one that started it. A boxy body, a boxed chest pocket and the fisherman patch stitched down at every corner so it survives the wash.",
      details: [
        "240 GSM combed cotton, pre-shrunk",
        "Boxy unisex fit — size down for a closer cut",
        "Reinforced chest pocket with embroidered patch",
        "Ribbed collar and twin-needle hems",
      ],
      care: [
        "Machine wash cold, inside out",
        "Tumble dry low or hang dry",
        "Do not iron directly on the patch",
        "Wash with like colours",
      ],
      colors: [
        { name: "Storm Grey", hex: "#b7bcc4", img: "assets/img/tee-grey.jpg" },
        { name: "Vintage Blue", hex: "#2f5ad0", img: "assets/img/tee-blue.jpg" },
        { name: "Jet Black", hex: "#1a1b1f", img: "assets/img/tee-black.jpg" },
      ],
      sizes: CLOTHING_SIZES,
      shots: ["assets/img/client-window-set.webp", "assets/img/lifestyle-blue.jpg"],
    },
    {
      slug: "deckhand-long-sleeve",
      cat: "tees",
      name: "Deckhand Long Sleeve",
      price: 45,
      tag: "New",
      note: "Heavyweight jersey · ribbed cuffs",
      blurb:
        "Built for cold mornings on the water. A heavier jersey than the tee, cut long in the body, with cuffs that stay put under a jacket.",
      details: [
        "260 GSM ringspun jersey",
        "Straight fit with a longer body",
        "Ribbed cuffs and collar",
        "Embroidered chest patch",
      ],
      care: ["Machine wash cold", "Hang dry to keep the length", "Warm iron on reverse"],
      colors: [{ name: "Jet Black", hex: "#1a1b1f", img: "assets/img/longsleeve-black.jpg" }],
      sizes: CLOTHING_SIZES,
      shots: ["assets/img/client-chair-bundle.webp", "assets/img/hero-night.jpg"],
    },
    {
      slug: "bluefin-hoodie",
      cat: "hoodies",
      name: "Bluefin Hoodie",
      price: 60,
      tag: "Core",
      note: "Brushed fleece · boxy fit",
      blurb:
        "Heavy brushed fleece, a double-layer hood and a body cut wide enough to layer over a tee. The patch sits on the chest, not the sleeve — quieter that way.",
      details: [
        "420 GSM brushed cotton fleece",
        "Double-layer hood with flat drawcords",
        "Kangaroo pocket with bar-tacked corners",
        "Ribbed cuffs and hem",
      ],
      care: ["Machine wash cold, inside out", "Tumble dry low", "Do not iron the patch"],
      colors: [
        { name: "Storm Grey", hex: "#b7bcc4", img: "assets/img/hoodie-grey.jpg" },
        { name: "Deep Teal", hex: "#1f4a4c", img: "assets/img/hoodie-teal.jpg" },
        { name: "Jet Black", hex: "#1a1b1f", img: "assets/img/hoodie-black.jpg" },
      ],
      sizes: CLOTHING_SIZES,
      shots: ["assets/img/client-night-hoodie.webp", "assets/img/hero-night.jpg"],
    },
    {
      slug: "harbor-crewneck",
      cat: "hoodies",
      name: "Harbor Crewneck",
      price: 58,
      tag: "Restocked",
      note: "Loopback cotton · garment dyed",
      blurb:
        "The hoodie's quieter cousin. Loopback cotton, garment dyed so the colour settles soft, with the same patch on the chest.",
      details: [
        "400 GSM loopback cotton",
        "Garment dyed for a lived-in tone",
        "Ribbed collar, cuffs and hem",
        "Embroidered chest patch",
      ],
      care: ["Machine wash cold", "Dry flat", "Colour may soften with wear"],
      colors: [{ name: "Heather Grey", hex: "#b7bcc4", img: "assets/img/crewneck-grey.jpg" }],
      sizes: CLOTHING_SIZES,
      shots: ["assets/img/client-window-set.webp"],
    },
    {
      slug: "bluefin-trucker",
      cat: "hats",
      name: "Bluefin Trucker",
      price: 30,
      tag: "Icon",
      tagRed: true,
      note: "Structured 5-panel · snapback",
      blurb:
        "The hat the whole thing started with. Structured foam front, breathable mesh back, adjustable snapback — and the patch front and centre.",
      details: [
        "Structured 5-panel with foam front",
        "Breathable mesh back panels",
        "Adjustable plastic snapback",
        "Embroidered patch, stitched not pressed",
      ],
      care: ["Spot clean with cold water", "Air dry away from direct heat", "Do not machine wash"],
      colors: [
        { name: "Cream / Tan", hex: "#efe7d8", img: "assets/img/hat-cream.jpg" },
        { name: "Forest / White", hex: "#1f6b45", img: "assets/img/hat-forest.jpg" },
        { name: "Navy / White", hex: "#22335c", img: "assets/img/hat-navy.jpg" },
        { name: "Jet Black", hex: "#1a1b1f", img: "assets/img/hat-black.jpg" },
      ],
      sizes: ["One Size"],
      shots: ["assets/img/client-caps-trio.webp", "assets/img/flatlay-caps.jpg"],
    },
    {
      slug: "bluefin-two-tone-trucker",
      cat: "hats",
      name: "Bluefin Two-Tone Trucker",
      price: 30,
      tag: "Two-tone",
      note: "Foam front · mesh back",
      blurb:
        "White front, slate brim, ocean-blue mesh. The colourway that reads cleanest with a grey tee and denim.",
      details: [
        "Structured 5-panel with foam front",
        "Slate brim with matching mesh back",
        "Adjustable plastic snapback",
        "Embroidered patch, stitched not pressed",
      ],
      care: ["Spot clean with cold water", "Air dry away from direct heat", "Do not machine wash"],
      colors: [{ name: "White / Slate", hex: "#c9d2de", img: "assets/img/cap-slate.jpg" }],
      sizes: ["One Size"],
      shots: ["assets/img/client-black-set.webp", "assets/img/client-caps-trio.webp"],
    },
  ];

  const CATS = [
    {
      id: "tees",
      name: "Tees",
      img: "assets/img/lifestyle-blue.jpg",
      banner: "assets/img/client-chair-bundle.webp",
      short: "Heavyweight cotton",
      blurb: "240 GSM pocket tees and long sleeves, cut boxy and finished with the patch.",
    },
    {
      id: "hoodies",
      name: "Hoodies",
      img: "assets/img/hero-night.jpg",
      banner: "assets/img/hero-street.jpg",
      short: "Brushed fleece",
      blurb: "Heavy fleece hoodies and loopback crews for the cold end of the season.",
    },
    {
      id: "hats",
      name: "Hats",
      img: "assets/img/flatlay-caps.jpg",
      banner: "assets/img/client-caps-trio.webp",
      short: "Structured truckers",
      blurb: "Structured trucker caps with breathable mesh and an adjustable snapback.",
    },
  ];

  const catById = (id) => CATS.find((c) => c.id === id);
  const bySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);
  const hatProduct = bySlug("bluefin-trucker");
  const teeProduct = bySlug("bluefin-pocket-tee");
  const hoodieProduct = bySlug("bluefin-hoodie");

  const BUNDLES = [
    {
      id: "pair",
      kind: "tee",
      name: "Shirt & Hat Pair",
      sub: "Bluefin pocket tee + structured trucker",
      price: 60,
      compare: 70,
      save: 10,
      blurb:
        "Our two most-worn pieces, priced as one. The 240 GSM pocket tee and the structured trucker — same patch, same small run, ten dollars less than buying them apart.",
      includes: [
        "Bluefin Pocket Tee — 240 GSM heavyweight cotton",
        "Bluefin Trucker — structured 5-panel, adjustable snapback",
        "Fisherman patch embroidered on both pieces",
        "Packed together in one recycled mailer",
      ],
      colors: teeProduct.colors,
      sizes: CLOTHING_SIZES,
      hats: hatProduct.colors,
      cta: "Add pair",
    },
    {
      id: "set",
      kind: "hoodie",
      name: "Hoodie & Hat Set",
      sub: "Bluefin hoodie + structured trucker",
      price: 85,
      compare: 100,
      save: 15,
      blurb:
        "The full cold-water kit. Our 420 GSM hoodie and the trucker it was built to be worn with — fifteen dollars off the pair, no code needed.",
      includes: [
        "Bluefin Hoodie — 420 GSM brushed fleece",
        "Bluefin Trucker — structured 5-panel, adjustable snapback",
        "Fisherman patch embroidered on both pieces",
        "Packed together in one recycled mailer",
      ],
      colors: hoodieProduct.colors,
      sizes: CLOTHING_SIZES,
      hats: hatProduct.colors,
      cta: "Add set",
    },
  ];

  /* ------------------------------------------------------------
     State
     ------------------------------------------------------------ */
  const CART_KEY = "fishinline.cart.v3";
  const FREE_SHIP = 75;
  const FLAT_SHIP = 6;

  const state = {
    cart: loadCart(),
    card: {},
    bund: {},
  };

  let pdp = null;

  PRODUCTS.forEach((p) => {
    state.card[p.slug] = { color: 0, size: p.sizes.length === 1 ? p.sizes[0] : null };
  });
  BUNDLES.forEach((b) => {
    state.bund[b.id] = { color: b.colors[0].name, size: null, hat: b.hats[0].name };
  });

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((i) => i && i.key && i.qty > 0) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    } catch (e) {
      /* storage unavailable — cart still works for this session */
    }
  }

  const totals = () => {
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIP ? 0 : FLAT_SHIP;
    return { subtotal, count, shipping, total: subtotal + shipping };
  };

  /* ------------------------------------------------------------
     Shared bits
     ------------------------------------------------------------ */
  const mark = (size) => `<svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="50" fill="#121316"/>
    <rect x="20" y="20" width="60" height="60" rx="8" fill="#F2EBDE"/>
    <path d="M28 68q9-10 18 0t18 0" fill="none" stroke="#1D4ED8" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M33 61 50 32l17 29z" fill="#D93829"/>
    <circle cx="50" cy="41" r="5.5" fill="#F2EBDE"/>
    <path d="M26 61h48" stroke="#D9CFBC" stroke-width="1.6"/>
  </svg>`;

  const cartIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>`;

  function productCard(p) {
    const sel = state.card[p.slug];
    const color = p.colors[sel.color] || p.colors[0];

    return `<article class="pcard" data-card="${p.slug}">
      <a class="pcard-media" href="#/product/${p.slug}" aria-label="View ${p.name}">
        <img data-card-img src="${color.img}" alt="${p.name} in ${color.name}" loading="lazy" width="800" height="1000" />
        ${p.tag ? `<span class="pcard-tag ${p.tagRed ? "pcard-tag--red" : ""}">${p.tag}</span>` : ""}
        <span class="pcard-quick" aria-hidden="true">↗</span>
      </a>

      <div class="pcard-body">
        <div class="pcard-row">
          <h3 class="pcard-name"><a href="#/product/${p.slug}">${p.name}</a></h3>
          <span class="pcard-price">${money(p.price)}</span>
        </div>
        <p class="pcard-note">${p.note}</p>

        <div class="swatches" role="group" aria-label="Colour">
          ${p.colors
            .map(
              (c, i) => `<button type="button" class="swatch ${i === sel.color ? "is-on" : ""}"
                data-action="card-color" data-slug="${p.slug}" data-index="${i}"
                aria-label="${c.name}" aria-pressed="${i === sel.color}" title="${c.name}">
                <span class="dot" style="background:${c.hex}"></span>
                <span class="swatch-name">${c.name}</span>
              </button>`
            )
            .join("")}
        </div>

        <div class="sizes" role="group" aria-label="Size" data-sizes>
          ${p.sizes
            .map(
              (s) => `<button type="button" class="size ${s === sel.size ? "is-on" : ""}"
                data-action="card-size" data-slug="${p.slug}" data-value="${s}"
                aria-pressed="${s === sel.size}">${s}</button>`
            )
            .join("")}
        </div>

        <button type="button" class="add-btn" data-action="card-add" data-slug="${p.slug}">
          ${cartIcon} Add to bag
        </button>
      </div>
    </article>`;
  }

  function productGrid(list, extraClass) {
    return `<div class="product-grid ${extraClass || ""}">${list.map(productCard).join("")}</div>`;
  }

  /* ------------------------------------------------------------
     Bundle cards
     ------------------------------------------------------------ */
  function bundleCard(b) {
    const sel = state.bund[b.id];
    const color = b.colors.find((c) => c.name === sel.color) || b.colors[0];
    const hat = b.hats.find((c) => c.name === sel.hat) || b.hats[0];

    return `<article class="bundle-card" data-bundle-card="${b.id}">
      <div class="bundle-media">
        <img data-bundle-main src="${color.img}" alt="${b.name} — ${color.name}" loading="lazy" width="900" height="620" />
        <div class="bundle-hat"><img data-bundle-hat src="${hat.img}" alt="Trucker in ${hat.name}" loading="lazy" width="170" height="170" /></div>
        <span class="save-chip">Save ${money(b.save)}</span>
      </div>

      <div class="bundle-body">
        <div class="bundle-head">
          <div>
            <h3 class="bundle-title">${b.name}</h3>
            <p class="bundle-sub">${b.sub}</p>
          </div>
          <div class="bundle-price">
            <strong>${money(b.price)}</strong>
            <s>${money(b.compare)}</s>
          </div>
        </div>

        <div class="opt">
          <div class="opt-label">${b.kind === "tee" ? "Tee" : "Hoodie"} colour<span data-color-name>${color.name}</span></div>
          <div class="swatches">
            ${b.colors
              .map(
                (c) => `<button type="button" class="swatch ${c.name === sel.color ? "is-on" : ""}"
                  data-action="bundle-color" data-bundle="${b.id}" data-value="${c.name}"
                  aria-pressed="${c.name === sel.color}" aria-label="${c.name}" title="${c.name}">
                  <span class="dot" style="background:${c.hex}"></span><span class="swatch-name">${c.name}</span>
                </button>`
              )
              .join("")}
          </div>
        </div>

        <div class="opt">
          <div class="opt-label">Size<span data-size-name>${sel.size || "Select a size"}</span></div>
          <div class="sizes" data-size-group>
            ${b.sizes
              .map(
                (s) => `<button type="button" class="size ${s === sel.size ? "is-on" : ""}"
                  data-action="bundle-size" data-bundle="${b.id}" data-value="${s}"
                  aria-pressed="${s === sel.size}">${s}</button>`
              )
              .join("")}
          </div>
        </div>

        <div class="opt">
          <div class="opt-label">Hat colourway<span data-hat-name>${hat.name}</span></div>
          <div class="swatches">
            ${b.hats
              .map(
                (c) => `<button type="button" class="swatch ${c.name === sel.hat ? "is-on" : ""}"
                  data-action="bundle-hat" data-bundle="${b.id}" data-value="${c.name}"
                  aria-pressed="${c.name === sel.hat}" aria-label="${c.name}" title="${c.name}">
                  <span class="dot" style="background:${c.hex}"></span><span class="swatch-name">${c.name}</span>
                </button>`
              )
              .join("")}
          </div>
        </div>

        <button type="button" class="btn btn--dark btn--block" data-action="add-bundle" data-bundle="${b.id}">
          ${b.cta} — ${money(b.price)}
        </button>
      </div>
    </article>`;
  }

  function refreshBundle(id) {
    const card = document.querySelector(`[data-bundle-card="${id}"]`);
    if (!card) return;
    const b = BUNDLES.find((x) => x.id === id);
    const sel = state.bund[id];
    const color = b.colors.find((c) => c.name === sel.color) || b.colors[0];
    const hat = b.hats.find((c) => c.name === sel.hat) || b.hats[0];

    card.querySelector("[data-bundle-main]").src = color.img;
    card.querySelector("[data-bundle-hat]").src = hat.img;
    card.querySelector("[data-color-name]").textContent = color.name;
    card.querySelector("[data-size-name]").textContent = sel.size || "Select a size";
    card.querySelector("[data-hat-name]").textContent = hat.name;

    card.querySelectorAll('[data-action="bundle-color"]').forEach((btn) => {
      const on = btn.dataset.value === sel.color;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    card.querySelectorAll('[data-action="bundle-size"]').forEach((btn) => {
      const on = btn.dataset.value === sel.size;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    card.querySelectorAll('[data-action="bundle-hat"]').forEach((btn) => {
      const on = btn.dataset.value === sel.hat;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  }

  function bundleTile(b) {
    const sel = state.bund[b.id];
    const color = b.colors.find((c) => c.name === sel.color) || b.colors[0];
    const hat = b.hats.find((c) => c.name === sel.hat) || b.hats[0];

    return `<article class="btile">
      <a class="pcard-media btile-media" href="#/bundle/${b.id}" aria-label="View ${b.name}">
        <img src="${color.img}" alt="${b.name} — ${color.name}" loading="lazy" width="900" height="1125" />
        <span class="pcard-tag pcard-tag--red">Save ${money(b.save)}</span>
        <span class="btile-hat"><img src="${hat.img}" alt="" loading="lazy" width="120" height="120" /></span>
        <span class="pcard-quick" aria-hidden="true">↗</span>
      </a>

      <div class="pcard-body">
        <div class="pcard-row">
          <h3 class="pcard-name"><a href="#/bundle/${b.id}">${b.name}</a></h3>
          <span class="pcard-price">${money(b.price)}<s>${money(b.compare)}</s></span>
        </div>
        <p class="pcard-note">${b.sub}</p>
      </div>
    </article>`;
  }

  function bundleView(id) {
    const b = BUNDLES.find((x) => x.id === id);
    if (!b) return notFoundView();

    const sel = state.bund[id];
    const color = b.colors.find((c) => c.name === sel.color) || b.colors[0];
    const hat = b.hats.find((c) => c.name === sel.hat) || b.hats[0];
    const itemName = b.kind === "tee" ? "Tee" : "Hoodie";

    const thumbs = [
      { src: color.img, alt: `${color.name} ${b.kind}` },
      { src: hat.img, alt: `Trucker in ${hat.name}`, hat: true },
      { src: "assets/img/client-chair-bundle.webp", alt: "The set together" },
    ];
    const related = PRODUCTS.filter((p) => p.cat !== "hats").slice(0, 4);

    return `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">Home</a><i>/</i>
          <a href="#/bundles">Bundles</a><i>/</i>
          <span aria-current="page">${b.name}</span>
        </nav>
      </div>

      <section class="container pdp">
        <div class="pdp-grid" data-bundle-card="${b.id}">
          <div class="pdp-gallery">
            <div class="gallery-main">
              <img data-gal-main data-bundle-main src="${color.img}" alt="${b.name} in ${color.name}" width="900" height="1125" />
              <span class="gallery-tag">Save ${money(b.save)}</span>
            </div>
            <div class="gallery-thumbs">
              ${thumbs
                .map(
                  (t, i) => `<button type="button" class="${i === 0 ? "is-on" : ""}" data-action="pdp-thumb"
                    data-src="${t.src}" aria-label="View image ${i + 1}">
                    <img ${t.hat ? "data-bundle-hat" : ""} src="${t.src}" alt="" loading="lazy" width="160" height="160" />
                  </button>`
                )
                .join("")}
            </div>
          </div>

          <div class="pdp-info">
            <p class="pdp-cat">Bundle · ${itemName} + Trucker</p>
            <h1 class="pdp-title">${b.name}</h1>

            <div class="pdp-price-row">
              <span class="pdp-price">${money(b.price)}<s>${money(b.compare)}</s></span>
              <span class="pdp-save">Save ${money(b.save)}</span>
            </div>

            <p class="pdp-blurb">${b.blurb}</p>

            <ul class="set-list">
              ${b.includes
                .map(
                  (line) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>${line}</li>`
                )
                .join("")}
            </ul>

            <div class="pdp-rule"></div>

            <div class="opt">
              <div class="opt-label">${itemName} colour<span data-color-name>${color.name}</span></div>
              <div class="pdp-swatches" role="group" aria-label="Colour">
                ${b.colors
                  .map(
                    (c) => `<button type="button" class="swatch ${c.name === sel.color ? "is-on" : ""}"
                      data-action="bundle-color" data-bundle="${b.id}" data-value="${c.name}"
                      aria-pressed="${c.name === sel.color}" aria-label="${c.name}" title="${c.name}">
                      <span class="dot" style="background:${c.hex}"></span><span class="swatch-name">${c.name}</span>
                    </button>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="opt">
              <div class="opt-label">Size<span data-size-name>${sel.size || "Select a size"}</span></div>
              <div class="pdp-sizes" data-size-group role="group" aria-label="Size">
                ${b.sizes
                  .map(
                    (s) => `<button type="button" class="size ${s === sel.size ? "is-on" : ""}"
                      data-action="bundle-size" data-bundle="${b.id}" data-value="${s}"
                      aria-pressed="${s === sel.size}">${s}</button>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="opt">
              <div class="opt-label">Hat colourway<span data-hat-name>${hat.name}</span></div>
              <div class="pdp-swatches" role="group" aria-label="Hat colourway">
                ${b.hats
                  .map(
                    (c) => `<button type="button" class="swatch ${c.name === sel.hat ? "is-on" : ""}"
                      data-action="bundle-hat" data-bundle="${b.id}" data-value="${c.name}"
                      aria-pressed="${c.name === sel.hat}" aria-label="${c.name}" title="${c.name}">
                      <span class="dot" style="background:${c.hex}"></span><span class="swatch-name">${c.name}</span>
                    </button>`
                  )
                  .join("")}
              </div>
            </div>

            <button type="button" class="btn btn--dark btn--block" data-action="add-bundle" data-bundle="${b.id}">
              ${b.cta} — ${money(b.price)}
            </button>

            <ul class="pdp-perks">
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 7h13v10H3zM16 10h3l2 3v4h-5" stroke-linejoin="round"/><circle cx="7.5" cy="18.5" r="1.8"/><circle cx="17.5" cy="18.5" r="1.8"/></svg> Dispatched within 24 hours</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12a8 8 0 1 1 3 6.2" stroke-linecap="round"/><path d="M4 18v-5h5" stroke-linecap="round" stroke-linejoin="round"/></svg> 30-day returns, no questions</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3l7 3v6c0 4.2-2.9 7.5-7 9-4.1-1.5-7-4.8-7-9V6l7-3Z" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke-linecap="round" stroke-linejoin="round"/></svg> Small batch, hand-finished patch</li>
            </ul>

            <div class="acc">
              <details open>
                <summary>What's in the set</summary>
                <div class="acc-body">
                  <ul>${b.includes.map((d) => `<li>${d}</li>`).join("")}</ul>
                </div>
              </details>
              <details>
                <summary>Sizing</summary>
                <div class="acc-body">
                  The ${b.kind} runs true to size with a boxy cut — size down for a closer fit.
                  The trucker is one size with an adjustable snapback. Mixing sizes? Add a note
                  at checkout and we will pack it that way.
                </div>
              </details>
              <details>
                <summary>Shipping &amp; returns</summary>
                <div class="acc-body">
                  Orders leave the studio within 24 hours, tracked door to door. Free shipping on
                  orders over $75, flat $6 below that. Unworn pieces can come back within 30 days
                  for a full refund.
                </div>
              </details>
            </div>
          </div>
        </div>

        <section class="related">
          <div class="related-head">
            <h2>Wear it with</h2>
            <a class="link-arrow" href="#/shop">Shop all
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </a>
          </div>
          ${productGrid(related)}
        </section>
      </section>`;
  }

  /* ------------------------------------------------------------
     Views
     ------------------------------------------------------------ */
  function heroView() {
    return `<section class="hero">
      <picture class="hero-media">
        <source media="(min-width: 760px)" srcset="assets/img/hero-dock.jpg" />
        <img src="assets/img/hero-pier.jpg" alt="A man in the Bluefin hoodie and a black trucker cap on the pier at dusk" fetchpriority="high" width="880" height="1184" />
      </picture>

      <div class="container hero-inner">
        <div class="hero-top">
          <span class="hero-badge"><i class="pulse" aria-hidden="true"></i> Drop 01 — Live now</span>
          <span class="hero-drop">Fall / Winter 2026</span>
        </div>

        <h1 class="hero-title">
          <span class="line">The Bluefin</span>
          <span class="line"><em>Collection</em></span>
        </h1>

        <div class="hero-bottom">
          <p class="hero-sub">
            Heavyweight pocket tees, hoodies and structured trucker caps — finished with our
            signature embroidered fisherman patch.
          </p>
          <div class="hero-cta">
            <a class="btn btn--light" href="#/bundles">Shop Bundle Deals</a>
            <a class="btn btn--ghost-light" href="#/shop">Shop the Collection</a>
          </div>
          <ul class="hero-meta">
            <li><strong>240 GSM</strong><span>Heavyweight cotton</span></li>
            <li><strong>Hand-finished</strong><span>Stitched patch</span></li>
            <li><strong>24 HRS</strong><span>Order dispatch</span></li>
          </ul>
        </div>
      </div>

      <a class="hero-look" href="#/product/bluefin-trucker">
        <img src="assets/img/hat-cream.jpg" alt="Bluefin trucker in cream" width="132" height="156" loading="lazy" />
        <span class="hero-look-copy">
          <small>Shop the look</small>
          <strong>Bluefin Trucker</strong>
          <span>$30 · 4 colourways</span>
        </span>
        <span class="hero-look-arrow" aria-hidden="true">→</span>
      </a>
    </section>`;
  }

  function catStrip() {
    return `<section class="section section--tight">
      <div class="container">
        <div class="section-head reveal">
          <div>
            <p class="eyebrow">01 / Shop by category</p>
            <h2 class="section-title">Pick your lane.</h2>
          </div>
          <a class="link-arrow" href="#/shop">Shop all
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
        </div>

        <div class="cat-grid reveal">
          ${CATS.map(
            (c) => `<a class="cat-tile" href="#/${c.id}">
              <img src="${c.img}" alt="${c.name} collection" loading="lazy" width="600" height="800" />
              <span class="cat-tile-copy">
                <span><strong>${c.name}</strong><small>${c.short}</small></span>
                <span class="cat-tile-arrow" aria-hidden="true">↗</span>
              </span>
            </a>`
          ).join("")}
        </div>
      </div>
    </section>`;
  }

  function featuredSection() {
    const featured = ["bluefin-pocket-tee", "bluefin-hoodie", "bluefin-trucker", "harbor-crewneck"].map(bySlug);
    return `<section class="section">
      <div class="container">
        <div class="section-head reveal">
          <div>
            <p class="eyebrow">02 / The collection</p>
            <h2 class="section-title">Worn in, not worn out.</h2>
          </div>
          <p class="section-note">Six styles, thirteen colourways. Each piece cut in small runs and finished by hand with the fisherman patch.</p>
        </div>
        <div class="reveal">${productGrid(featured)}</div>
        <div style="margin-top:28px">
          <a class="link-arrow" href="#/shop">View all styles
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
        </div>
      </div>
    </section>`;
  }

  function bundlesSection() {
    return `<section class="bundles-band section" id="bundles">
      <div class="container">
        <div class="section-head reveal">
          <div>
            <p class="eyebrow">03 / Bundle &amp; save</p>
            <h2 class="section-title">Build your pair.</h2>
          </div>
          <a class="link-arrow" href="#/bundles">All bundles
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
        </div>

        <div class="btile-grid reveal">${BUNDLES.map(bundleTile).join("")}</div>
      </div>
    </section>`;
  }

  function editorialSection() {
    return `<section class="section">
      <div class="container editorial">
        <div class="editorial-media reveal">
          <img src="assets/img/dock-duo.jpg" alt="Two friends on a wooden dock at golden hour wearing FISHIN' LINE hoodies" loading="lazy" width="1248" height="832" />
          <span class="editorial-badge">Shot on the coast · 04:19 PM</span>
        </div>
        <div class="editorial-copy reveal">
          <p class="eyebrow">04 / The brand</p>
          <h2>Built on the water.<br />Finished by hand.</h2>
          <p>
            FISHIN' LINE started the way most good things do — a mate who fished every weekend
            and could never find a hat that survived a season. So we made one. Then a tee to
            match. Then the whole kit.
          </p>
          <p>
            Everything is cut in small batches and finished with the fisherman patch: a red
            beanie, a sail, and a line of blue water. No seasonal noise. Just heavyweight
            basics that get better the more you wear them.
          </p>
          <div class="editorial-stats">
            <div><strong>240</strong><span>GSM cotton</span></div>
            <div><strong>13</strong><span>Colourways</span></div>
            <div><strong>100%</strong><span>Small batch</span></div>
          </div>
          <a class="link-arrow" href="#/about">Read our story
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
        </div>
      </div>
    </section>`;
  }

  function craftSection() {
    return `<section class="craft section">
      <div class="container">
        <div class="craft-head reveal">
          <p class="eyebrow">05 / Our craft</p>
          <h2>Small batch. Heavyweight.<br />Hand-finished.</h2>
        </div>
        <div class="craft-grid">
          <div class="craft-item reveal">
            <i>01</i>
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="16" cy="16" r="11" stroke-dasharray="3 3"/><path d="M11 14.5 16 10l5 4.5-1 8.5h-8l-1-8.5Z" stroke-linejoin="round"/><path d="M13 23v4M19 23v4" stroke-linecap="round"/></svg>
            <h3>Authentic patchwork &amp; embroidery</h3>
            <p>Every patch is cut, layered and stitched in small runs — never printed, never heat-pressed.</p>
          </div>
          <div class="craft-item reveal">
            <i>02</i>
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M9 7h14l2 5-3 3v11H10V15l-3-3 2-5Z" stroke-linejoin="round"/><path d="M13 7c0 2 1.4 3 3 3s3-1 3-3" stroke-linecap="round"/></svg>
            <h3>Heavyweight everyday fit</h3>
            <p>240 GSM combed cotton, boxy through the body and pre-shrunk so it keeps its shape.</p>
          </div>
          <div class="craft-item reveal">
            <i>03</i>
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M3 11h13v10H3zM16 15h5l4 4v2h-9z" stroke-linejoin="round"/><circle cx="8" cy="23" r="2.4"/><circle cx="22" cy="23" r="2.4"/><path d="M3 16h13" stroke-linecap="round"/></svg>
            <h3>Fast nationwide shipping</h3>
            <p>Dispatched within 24 hours, tracked door to door, free on every order over $75.</p>
          </div>
        </div>
      </div>
    </section>`;
  }

  function homeView() {
    return `
      ${heroView()}
      ${catStrip()}
      ${featuredSection()}
      ${bundlesSection()}
      ${editorialSection()}
      ${craftSection()}
    `;
  }

  function banner(title, eyebrow, copy, img, count) {
    return `<section class="banner">
      <div class="banner-media"><img src="${img}" alt="" width="1400" height="700" /></div>
      <div class="container banner-inner">
        <p class="eyebrow">${eyebrow}</p>
        <h1>${title}</h1>
        <p>${copy}</p>
        ${count ? `<p class="banner-count">${count}</p>` : ""}
      </div>
    </section>`;
  }

  function categoryChips(active) {
    const items = [{ id: "shop", name: "All" }].concat(CATS);
    return `<div class="chips" role="tablist" aria-label="Categories">
      ${items
        .map(
          (c) => `<a class="chip ${c.id === active ? "is-on" : ""}" href="#/${c.id}"
            role="tab" aria-selected="${c.id === active}">${c.name}</a>`
        )
        .join("")}
    </div>`;
  }

  function categoryView(id) {
    const list = id === "shop" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === id);
    const cat = catById(id);
    const title = cat ? cat.name : "Shop all";
    const copy = cat ? cat.blurb : "Every piece in the Bluefin Collection — six styles, thirteen colourways, one patch.";
    const img = cat ? cat.banner || cat.img : "assets/img/dock-duo.jpg";

    return `
      ${banner(title, cat ? "The Bluefin Collection" : "Drop 01", copy, img, `${list.length} ${list.length === 1 ? "style" : "styles"}`)}
      <section class="section section--tight">
        <div class="container">
          <div class="shop-bar">
            ${categoryChips(id)}
            <p class="shop-count">${list.length} ${list.length === 1 ? "item" : "items"}</p>
          </div>
          ${list.length ? productGrid(list, "product-grid--wide") : `<p class="section-note">Nothing here yet.</p>`}
        </div>
      </section>
      ${bundlesTeaser()}
    `;
  }

  function bundlesTeaser() {
    return `<section class="section section--tight bundles-band">
      <div class="container">
        <div class="editorial">
          <div class="editorial-copy reveal">
            <p class="eyebrow">Bundle &amp; save</p>
            <h2>Two pieces. One patch.<br />Less money.</h2>
            <p>Pair a tee or hoodie with a trucker and save up to $15 — the saving is built into the set price at checkout.</p>
            <a class="btn btn--dark" href="#/bundles">Shop bundle deals</a>
          </div>
          <div class="editorial-media reveal" style="aspect-ratio:4/3">
            <img src="assets/img/client-chair-bundle.webp" alt="A blue tee, teal hoodie, black tee and black cap bundled together on a leather chair" loading="lazy" width="1242" height="921" />
            <span class="editorial-badge">Tee + cap · $60</span>
          </div>
        </div>
      </div>
    </section>`;
  }

  function productView(slug) {
    const p = bySlug(slug);
    if (!p) return notFoundView();

    const gallery = p.colors.map((c) => c.img).concat(p.shots);
    const cat = catById(p.cat);
    const related = PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 4);

    pdp = {
      slug: p.slug,
      color: 0,
      size: p.sizes.length === 1 ? p.sizes[0] : null,
      qty: 1,
    };

    return `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">Home</a><i>/</i>
          <a href="#/${p.cat}">${cat.name}</a><i>/</i>
          <span aria-current="page">${p.name}</span>
        </nav>
      </div>

      <section class="container pdp">
        <div class="pdp-grid">
          <div class="pdp-gallery">
            <div class="gallery-main">
              <img data-gal-main src="${gallery[0]}" alt="${p.name} in ${p.colors[0].name}" width="900" height="1125" />
              ${p.tag ? `<span class="gallery-tag">${p.tag}</span>` : ""}
            </div>
            <div class="gallery-thumbs">
              ${gallery
                .map(
                  (src, i) => `<button type="button" class="${i === 0 ? "is-on" : ""}" data-action="pdp-thumb"
                    data-src="${src}" aria-label="View image ${i + 1}">
                    <img src="${src}" alt="" loading="lazy" width="160" height="160" />
                  </button>`
                )
                .join("")}
            </div>
          </div>

          <div class="pdp-info">
            <p class="pdp-cat">${cat.name} · ${p.note}</p>
            <h1 class="pdp-title">${p.name}</h1>

            <div class="pdp-price-row">
              <span class="pdp-price">${money(p.price)}</span>
              <span class="pdp-badge">Free shipping over $75</span>
            </div>

            <p class="pdp-blurb">${p.blurb}</p>
            <div class="pdp-rule"></div>

            <div class="opt">
              <div class="opt-label">Colour<span data-pdp-color-name>${p.colors[0].name}</span></div>
              <div class="pdp-swatches" role="group" aria-label="Colour">
                ${p.colors
                  .map(
                    (c, i) => `<button type="button" class="swatch ${i === 0 ? "is-on" : ""}"
                      data-action="pdp-color" data-index="${i}"
                      aria-pressed="${i === 0}" aria-label="${c.name}">
                      <span class="dot" style="background:${c.hex}"></span>
                      <span class="swatch-name">${c.name}</span>
                    </button>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="opt">
              <div class="size-row">
                <div class="opt-label">Size<span data-pdp-size-name>${pdp.size || "Select a size"}</span></div>
                <button type="button" class="size-guide" data-action="size-guide">Size guide</button>
              </div>
              <div class="pdp-sizes" data-pdp-sizes role="group" aria-label="Size">
                ${p.sizes
                  .map(
                    (s) => `<button type="button" class="size ${s === pdp.size ? "is-on" : ""}"
                      data-action="pdp-size" data-value="${s}"
                      aria-pressed="${s === pdp.size}">${s}</button>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="buy-row">
              <div class="qty">
                <button type="button" data-action="pdp-qty" data-delta="-1" aria-label="Decrease quantity">−</button>
                <span data-pdp-qty>1</span>
                <button type="button" data-action="pdp-qty" data-delta="1" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="btn btn--dark" data-action="pdp-add">Add to bag — ${money(p.price)}</button>
            </div>

            <ul class="pdp-perks">
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 7h13v10H3zM16 10h3l2 3v4h-5" stroke-linejoin="round"/><circle cx="7.5" cy="18.5" r="1.8"/><circle cx="17.5" cy="18.5" r="1.8"/></svg> Dispatched within 24 hours</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12a8 8 0 1 1 3 6.2" stroke-linecap="round"/><path d="M4 18v-5h5" stroke-linecap="round" stroke-linejoin="round"/></svg> 30-day returns, no questions</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3l7 3v6c0 4.2-2.9 7.5-7 9-4.1-1.5-7-4.8-7-9V6l7-3Z" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke-linecap="round" stroke-linejoin="round"/></svg> Small batch, hand-finished patch</li>
            </ul>

            <div class="acc">
              <details open>
                <summary>Details &amp; fabric</summary>
                <div class="acc-body">
                  ${p.note}.
                  <ul>${p.details.map((d) => `<li>${d}</li>`).join("")}</ul>
                </div>
              </details>
              <details>
                <summary>Care</summary>
                <div class="acc-body">
                  <ul>${p.care.map((d) => `<li>${d}</li>`).join("")}</ul>
                </div>
              </details>
              <details>
                <summary>Shipping &amp; returns</summary>
                <div class="acc-body">
                  Orders leave the studio within 24 hours, tracked door to door. Free shipping on
                  orders over $75, flat $6 below that. Unworn pieces can come back within 30 days
                  for a full refund.
                </div>
              </details>
            </div>
          </div>
        </div>

        <section class="related">
          <div class="related-head">
            <h2>Complete the fit</h2>
            <a class="link-arrow" href="#/shop">Shop all
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </a>
          </div>
          ${productGrid(related)}
        </section>
      </section>`;
  }

  function bundlesView() {
    return `
      ${banner("Bundle deals", "Two pieces, one price", "Pair a tee or a hoodie with a structured trucker and take the set for less. Choose the colourways — we do the rest.", "assets/img/client-caps-trio.webp", "Save up to $15")}
      <section class="section">
        <div class="container">
          <div class="bundle-grid">${BUNDLES.map(bundleCard).join("")}</div>
          <div class="bundle-foot">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 7h18v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" stroke-linejoin="round"/><path d="M3 7l2-3h14l2 3M12 11v5M9.5 13.5h5" stroke-linecap="round"/></svg>
            <p><strong>Sizing:</strong> sets follow the tee and hoodie sizing above — hats are one size with an adjustable snapback. Mixing sizes? Add a note at checkout.</p>
          </div>
        </div>
      </section>
      ${craftSection()}`;
  }

  function aboutView() {
    return `
      <section class="section">
        <div class="container about-lead">
          <div class="about-lead-media reveal">
            <img src="assets/img/dock-duo.jpg" alt="Two friends in FISHIN' LINE hoodies on a dock at golden hour" width="1248" height="832" />
          </div>
          <div class="about-copy reveal">
            <p class="eyebrow">Our story</p>
            <h1>Built on the water.<br />Finished by hand.</h1>
            <p>
              FISHIN' LINE started the way most good things do — a mate who fished every weekend
              and could never find a hat that survived a season. So we made one. Then a tee to
              match. Then the whole kit.
            </p>
            <p>
              Everything is cut in small batches and finished with the fisherman patch: a red
              beanie, a sail, a line of blue water. It is the same patch on every piece, stitched
              by the same hands.
            </p>
            <p>
              We do not chase seasons. We make heavyweight basics for people who would rather be
              outside, and we keep making them until they get it right.
            </p>
            <div class="about-sign">
              <span class="about-sign-mark" aria-hidden="true">C</span>
              <div>
                <strong>Chuck</strong>
                <span>Founder &amp; the bloke in the red beanie</span>
              </div>
            </div>
          </div>
        </div>

        <div class="container about-gallery reveal">
          <figure><img src="assets/img/flatlay-caps.jpg" alt="Trucker caps and a grey pocket tee laid out on a wooden table" loading="lazy" width="1184" height="880" /></figure>
          <figure><img src="assets/img/client-black-set.webp" alt="Black trucker cap and two-tone cap on a black pocket tee" loading="lazy" width="1034" height="1280" /></figure>
          <figure><img src="assets/img/client-chair-bundle.webp" alt="The full kit: blue tee, teal hoodie, black tee and a black cap" loading="lazy" width="1242" height="921" /></figure>
        </div>

        <div class="container about-notes">
          <div class="about-note reveal"><h3>Cut in small runs</h3><p>We make a few hundred of each colourway, not a few thousand. When it is gone, it is gone until the next run.</p></div>
          <div class="about-note reveal"><h3>Stitched, not pressed</h3><p>Every patch is layered and embroidered, then bar-tacked at the corners so it stays put through the wash.</p></div>
          <div class="about-note reveal"><h3>Shipped by us</h3><p>Orders are packed in the studio and dispatched within 24 hours, with tracking sent straight to your inbox.</p></div>
        </div>
      </section>
      ${craftSection()}`;
  }

  function notFoundView() {
    return `<section class="section">
      <div class="container" style="text-align:center;max-width:520px">
        <p class="eyebrow">404</p>
        <h1 class="section-title">This page drifted off.</h1>
        <p class="section-note" style="margin:12px auto 22px">The piece you were after is not here. Try the collection instead.</p>
        <a class="btn btn--dark" href="#/shop">Shop the collection</a>
      </div>
    </section>`;
  }

  /* ------------------------------------------------------------
     Cart
     ------------------------------------------------------------ */
  function cartItemHTML(item) {
    const meta = [item.color, item.size && item.size !== "One Size" ? "Size " + item.size : null, item.hat ? "Hat: " + item.hat : null]
      .filter(Boolean)
      .join(" · ");

    return `<article class="cart-item">
      <div class="ci-media">
        <img src="${item.img}" alt="" width="150" height="184" />
        ${item.hatImg ? `<span class="ci-hat"><img src="${item.hatImg}" alt="" width="76" height="76" /></span>` : ""}
      </div>
      <div class="ci-body">
        <div class="ci-top">
          <p class="ci-name">${item.name}</p>
          <button type="button" class="ci-remove" data-action="remove" data-key="${item.key}" aria-label="Remove ${item.name}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke-linecap="round"/></svg>
          </button>
        </div>
        <p class="ci-meta">${meta}</p>
        <div class="ci-bottom">
          <div class="qty qty--sm">
            <button type="button" data-action="qty" data-key="${item.key}" data-delta="-1" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button type="button" data-action="qty" data-key="${item.key}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
          <p class="ci-price">${money(item.price * item.qty)}${
            item.compare ? `<span class="ci-compare">${money(item.compare * item.qty)}</span>` : ""
          }</p>
        </div>
      </div>
    </article>`;
  }

  const emptyCartHTML = `<div class="cart-empty">
      <div class="cart-empty-mark">${mark(62)}</div>
      <h3>Your bag is empty</h3>
      <p>The Bluefin drop is small-batch. Take a look before your size goes.</p>
      <button type="button" class="btn btn--dark" data-action="shop-now">Shop the collection</button>
    </div>`;

  function renderCart() {
    const t = totals();
    const list = $("[data-cart-items]");
    list.innerHTML = state.cart.length ? state.cart.map(cartItemHTML).join("") : emptyCartHTML;

    $$("[data-cart-count]").forEach((el) => {
      el.textContent = t.count;
      el.classList.toggle("is-empty", t.count === 0);
    });
    const titleCount = $("[data-cart-title-count]");
    if (titleCount) titleCount.textContent = `(${t.count})`;

    $("[data-cart-subtotal]").textContent = money(t.subtotal);
    $("[data-cart-shipping]").textContent = state.cart.length
      ? t.shipping === 0
        ? "Free"
        : money(t.shipping)
      : "Calculated at checkout";

    const bar = $("[data-ship-bar]");
    const fill = $("[data-ship-fill]");
    const text = $("[data-ship-text]");
    const remainder = Math.max(0, FREE_SHIP - t.subtotal);
    fill.style.width = Math.min(100, (t.subtotal / FREE_SHIP) * 100) + "%";
    bar.classList.toggle("is-free", t.subtotal >= FREE_SHIP && t.subtotal > 0);
    if (t.subtotal >= FREE_SHIP) text.innerHTML = "Free shipping unlocked";
    else if (t.subtotal === 0) text.innerHTML = `Free shipping on orders over ${money(FREE_SHIP)}`;
    else text.innerHTML = `You're <strong>${money(remainder)}</strong> away from free shipping`;

    const checkoutBtn = $('[data-action="checkout"]');
    if (checkoutBtn) checkoutBtn.disabled = state.cart.length === 0;
  }

  function bumpBadge() {
    $$("[data-cart-count]").forEach((el) => {
      el.classList.remove("is-bump");
      void el.offsetWidth;
      el.classList.add("is-bump");
    });
  }

  function addItem(item) {
    const existing = state.cart.find((i) => i.key === item.key);
    if (existing) existing.qty += item.qty || 1;
    else state.cart.push(Object.assign({ qty: 1 }, item));
    saveCart();
    renderCart();
    bumpBadge();
    toast(`${item.name} added to bag`);
  }

  function addProductFromCard(slug) {
    const p = bySlug(slug);
    const sel = state.card[slug];

    if (!sel.size) {
      flashSizes(document.querySelector(`[data-card="${slug}"] [data-sizes]`));
      toast("Pick a size first");
      return;
    }

    addItem({
      key: `p:${slug}:${p.colors[sel.color].name}:${sel.size}`,
      kind: "product",
      slug,
      name: p.name,
      price: p.price,
      compare: null,
      color: p.colors[sel.color].name,
      size: sel.size,
      hat: null,
      img: p.colors[sel.color].img,
    });
  }

  function addBundle(id) {
    const b = BUNDLES.find((x) => x.id === id);
    const sel = state.bund[id];

    if (!sel.size) {
      flashSizes(document.querySelector(`[data-bundle-card="${id}"] [data-size-group]`));
      toast(`Pick a ${b.kind} size first`);
      return;
    }

    const color = b.colors.find((c) => c.name === sel.color) || b.colors[0];
    const hat = b.hats.find((c) => c.name === sel.hat) || b.hats[0];

    addItem({
      key: `b:${id}:${color.name}:${sel.size}:${hat.name}`,
      kind: "bundle",
      id,
      name: `${b.name} (Bundle)`,
      price: b.price,
      compare: b.compare,
      color: color.name,
      size: sel.size,
      hat: hat.name,
      img: color.img,
      hatImg: hat.img,
    });
  }

  function flashSizes(group) {
    if (!group) return;
    group.classList.remove("is-flash");
    void group.offsetWidth;
    group.classList.add("is-flash");
  }

  function changeQty(key, delta) {
    const item = state.cart.find((i) => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart = state.cart.filter((i) => i.key !== key);
    saveCart();
    renderCart();
  }

  function removeItem(key) {
    const item = state.cart.find((i) => i.key === key);
    state.cart = state.cart.filter((i) => i.key !== key);
    saveCart();
    renderCart();
    if (item) toast(`${item.name} removed`);
  }

  /* ------------------------------------------------------------
     Drawer + modal
     ------------------------------------------------------------ */
  function openDrawer() {
    const drawer = $("[data-cart-drawer]");
    renderCart();
    drawer.hidden = false;
    document.body.classList.add("is-locked");
    setTimeout(() => $('[data-action="close-cart"]', drawer).focus(), 60);
  }

  function closeDrawer() {
    const drawer = $("[data-cart-drawer]");
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    if (!document.querySelector("[data-checkout]:not([hidden])")) {
      document.body.classList.remove("is-locked");
    }
  }

  function openCheckout() {
    if (!state.cart.length) {
      toast("Your bag is empty");
      return;
    }
    closeDrawer();
    renderCheckout();
    const modal = $("[data-checkout]");
    modal.hidden = false;
    $("[data-checkout-form-view]").hidden = false;
    $("[data-confirm-view]").hidden = true;
    $(".modal-panel").scrollTop = 0;
    document.body.classList.add("is-locked");
    setTimeout(() => {
      const email = $('input[name="email"]', modal);
      if (email && window.innerWidth > 760) email.focus();
    }, 180);
  }

  function closeCheckout() {
    const modal = $("[data-checkout]");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("is-locked");
    const form = $("#checkout-form");
    if (form) form.reset();
  }

  /* ------------------------------------------------------------
     Checkout
     ------------------------------------------------------------ */
  function renderCheckout() {
    const t = totals();
    const summary = $("[data-checkout-summary]");
    const shippingLine = t.shipping === 0 ? "<em style=\"color:#121316;font-style:normal\">Free</em>" : money(t.shipping);

    summary.innerHTML =
      state.cart
        .map(
          (i) => `<div class="fs-item">
            <span>${i.qty} × ${i.name}${i.color ? " / " + i.color : ""}${i.size && i.size !== "One Size" ? " / " + i.size : ""}${i.hat ? " / " + i.hat : ""}</span>
            <strong>${money(i.price * i.qty)}</strong>
          </div>`
        )
        .join("") +
      `<div class="fs-item" style="border-top:1px solid #e3e5ea;margin-top:6px;padding-top:10px">
        <span>Shipping</span><strong>${shippingLine}</strong>
      </div>`;

    $("[data-checkout-total]").textContent = money(t.total);
  }

  function placeOrder(form) {
    const data = new FormData(form);
    const t = totals();

    const orderNo =
      "FL-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + Math.floor(100 + Math.random() * 900);
    const eta = new Date(Date.now() + 5 * 86400000).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });

    $("[data-confirm-name]").textContent = (data.get("first") || "friend").toString();
    $("[data-confirm-no]").textContent = orderNo;
    $("[data-confirm-email]").textContent = (data.get("email") || "").toString();
    $("[data-confirm-eta]").textContent = eta;
    $("[data-confirm-total]").textContent = money(t.total);

    $("[data-confirm-items]").innerHTML = state.cart
      .map(
        (i) => `<div class="confirm-item">
          <span>${i.name}<br />${[i.color, i.size !== "One Size" ? "Size " + i.size : null, i.hat ? "Hat: " + i.hat : null, "Qty " + i.qty]
            .filter(Boolean)
            .join(" · ")}</span>
          <strong>${money(i.price * i.qty)}</strong>
        </div>`
      )
      .join("");

    state.cart = [];
    saveCart();
    renderCart();

    $("[data-checkout-form-view]").hidden = true;
    $("[data-confirm-view]").hidden = false;
    $(".modal-panel").scrollTop = 0;
    toast("Order confirmed — thanks!");
  }

  /* ------------------------------------------------------------
     Toast
     ------------------------------------------------------------ */
  function toast(message) {
    const wrap = $("[data-toasts]");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span class="toast-dot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12.5l4.5 4.5L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>${message}</span>`;
    wrap.appendChild(el);

    setTimeout(() => {
      el.classList.add("is-out");
      setTimeout(() => el.remove(), 320);
    }, 2400);

    while (wrap.children.length > 2) wrap.firstElementChild.remove();
  }

  /* ------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------ */
  function openMenu() {
    const mnav = $("[data-mnav]");
    mnav.hidden = false;
    document.body.classList.add("is-locked");
    $("[data-menu-open]").setAttribute("aria-expanded", "true");
    setTimeout(() => $("[data-menu-close]", mnav).focus(), 40);
  }

  function closeMenu() {
    const mnav = $("[data-mnav]");
    if (!mnav || mnav.hidden) return;
    mnav.hidden = true;
    if (!document.querySelector("[data-checkout]:not([hidden])") && $("[data-cart-drawer]").hidden) {
      document.body.classList.remove("is-locked");
    }
    $("[data-menu-open]").setAttribute("aria-expanded", "false");
    $("[data-menu-open]").focus();
  }

  /* ------------------------------------------------------------
     Routing
     ------------------------------------------------------------ */
  const TITLES = {
    shop: "Shop All — FISHIN' LINE",
    tees: "Tees — FISHIN' LINE",
    hoodies: "Hoodies — FISHIN' LINE",
    hats: "Hats — FISHIN' LINE",
    bundles: "Bundle Deals — FISHIN' LINE",
    about: "About — FISHIN' LINE",
  };

  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, "").replace(/\/+$/, "");
    const parts = raw ? raw.split("/") : [];
    if (parts[0] === "product" && parts[1]) return { name: "product", slug: decodeURIComponent(parts[1]) };
    if (parts[0] === "bundle" && parts[1]) return { name: "bundle", id: decodeURIComponent(parts[1]) };
    if (["shop", "tees", "hoodies", "hats", "bundles", "about"].indexOf(parts[0]) !== -1) {
      return { name: parts[0] };
    }
    return { name: "home" };
  }

  function setNav(route) {
    let active = route.name;
    if (route.name === "product") {
      const p = bySlug(route.slug);
      active = p ? p.cat : "";
    }
    if (route.name === "bundle") active = "bundles";
    $$("[data-nav]").forEach((a) => {
      if (a.dataset.nav === active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  let revealObserver = null;

  function initReveals() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.03 }
    );
    els.forEach((el) => revealObserver.observe(el));
  }

  function render() {
    const route = parseRoute();
    const view = $("#view");
    let html = "";
    let title = "FISHIN' LINE — The Bluefin Collection";

    switch (route.name) {
      case "product": {
        html = productView(route.slug);
        const p = bySlug(route.slug);
        title = p ? `${p.name} — FISHIN' LINE` : "Not found — FISHIN' LINE";
        break;
      }
      case "shop":
      case "tees":
      case "hoodies":
      case "hats":
        html = categoryView(route.name);
        title = TITLES[route.name];
        break;
      case "bundle": {
        const b = BUNDLES.find((x) => x.id === route.id);
        html = bundleView(route.id);
        title = b ? `${b.name} — FISHIN' LINE` : "Not found — FISHIN' LINE";
        break;
      }
      case "bundles":
        html = bundlesView();
        title = TITLES.bundles;
        break;
      case "about":
        html = aboutView();
        title = TITLES.about;
        break;
      default:
        html = homeView();
    }

    view.innerHTML = html;
    document.title = title;
    setNav(route);
    initReveals();
    window.scrollTo(0, 0);
  }

  function onRouteChange() {
    if (location.hash === "#view") return;
    closeMenu();
    closeDrawer();
    closeCheckout();
    render();
  }

  /* ------------------------------------------------------------
     Events
     ------------------------------------------------------------ */
  document.addEventListener("click", (e) => {
    const menuTrigger = e.target.closest("[data-menu-open], [data-menu-close]");
    if (menuTrigger) {
      e.preventDefault();
      if (menuTrigger.hasAttribute("data-menu-open")) openMenu();
      else closeMenu();
      return;
    }

    const trigger = e.target.closest("[data-action]");
    if (!trigger) return;
    const action = trigger.dataset.action;

    switch (action) {
      case "open-cart":
        openDrawer();
        break;
      case "close-cart":
        closeDrawer();
        break;
      case "shop-now":
        closeDrawer();
        location.hash = "#/shop";
        break;
      case "checkout":
        openCheckout();
        break;
      case "close-checkout":
        closeCheckout();
        break;

      case "card-color": {
        const slug = trigger.dataset.slug;
        const index = Number(trigger.dataset.index);
        const p = bySlug(slug);
        state.card[slug].color = index;
        const card = trigger.closest("[data-card]");
        const img = card.querySelector("[data-card-img]");
        img.src = p.colors[index].img;
        img.alt = `${p.name} in ${p.colors[index].name}`;
        card.querySelectorAll('[data-action="card-color"]').forEach((btn) => {
          const on = Number(btn.dataset.index) === index;
          btn.classList.toggle("is-on", on);
          btn.setAttribute("aria-pressed", String(on));
        });
        break;
      }

      case "card-size": {
        const slug = trigger.dataset.slug;
        state.card[slug].size = trigger.dataset.value;
        const card = trigger.closest("[data-card]");
        card.querySelectorAll('[data-action="card-size"]').forEach((btn) => {
          const on = btn.dataset.value === trigger.dataset.value;
          btn.classList.toggle("is-on", on);
          btn.setAttribute("aria-pressed", String(on));
        });
        break;
      }

      case "card-add":
        addProductFromCard(trigger.dataset.slug);
        break;

      case "bundle-color":
        state.bund[trigger.dataset.bundle].color = trigger.dataset.value;
        refreshBundle(trigger.dataset.bundle);
        break;
      case "bundle-size":
        state.bund[trigger.dataset.bundle].size = trigger.dataset.value;
        refreshBundle(trigger.dataset.bundle);
        break;
      case "bundle-hat":
        state.bund[trigger.dataset.bundle].hat = trigger.dataset.value;
        refreshBundle(trigger.dataset.bundle);
        break;
      case "add-bundle":
        addBundle(trigger.dataset.bundle);
        break;

      case "pdp-color": {
        if (!pdp) break;
        const p = bySlug(pdp.slug);
        const index = Number(trigger.dataset.index);
        pdp.color = index;
        const main = $("[data-gal-main]");
        main.src = p.colors[index].img;
        main.alt = `${p.name} in ${p.colors[index].name}`;
        $("[data-pdp-color-name]").textContent = p.colors[index].name;
        $$('[data-action="pdp-color"]').forEach((btn) => {
          const on = Number(btn.dataset.index) === index;
          btn.classList.toggle("is-on", on);
          btn.setAttribute("aria-pressed", String(on));
        });
        $$('[data-action="pdp-thumb"]').forEach((btn, i) => btn.classList.toggle("is-on", i === index));
        break;
      }

      case "pdp-thumb": {
        if (!pdp) break;
        const main = $("[data-gal-main]");
        main.src = trigger.dataset.src;
        $$('[data-action="pdp-thumb"]').forEach((btn) => btn.classList.toggle("is-on", btn === trigger));
        break;
      }

      case "pdp-size": {
        if (!pdp) break;
        pdp.size = trigger.dataset.value;
        $("[data-pdp-size-name]").textContent = pdp.size;
        $$('[data-action="pdp-size"]').forEach((btn) => {
          const on = btn.dataset.value === pdp.size;
          btn.classList.toggle("is-on", on);
          btn.setAttribute("aria-pressed", String(on));
        });
        break;
      }

      case "pdp-qty": {
        if (!pdp) break;
        pdp.qty = Math.max(1, Math.min(9, pdp.qty + Number(trigger.dataset.delta)));
        $("[data-pdp-qty]").textContent = pdp.qty;
        break;
      }

      case "pdp-add": {
        if (!pdp) break;
        const p = bySlug(pdp.slug);
        if (!pdp.size) {
          flashSizes($("[data-pdp-sizes]"));
          toast("Pick a size first");
          break;
        }
        const color = p.colors[pdp.color];
        addItem({
          key: `p:${p.slug}:${color.name}:${pdp.size}`,
          kind: "product",
          slug: p.slug,
          name: p.name,
          price: p.price,
          compare: null,
          color: color.name,
          size: pdp.size,
          hat: null,
          img: color.img,
          qty: pdp.qty,
        });
        break;
      }

      case "size-guide":
        toast("Sizes run true — size down for a boxier fit.");
        break;

      case "qty":
        changeQty(trigger.dataset.key, Number(trigger.dataset.delta));
        break;
      case "remove":
        removeItem(trigger.dataset.key);
        break;

      default:
        break;
    }
  });

  /* checkout form */
  const checkoutForm = $("#checkout-form");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!checkoutForm.checkValidity()) {
        checkoutForm.reportValidity();
        return;
      }
      placeOrder(checkoutForm);
    });
  }

  /* escape closes the topmost layer */
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const modal = $("[data-checkout]");
    const drawer = $("[data-cart-drawer]");
    const mnav = $("[data-mnav]");
    if (modal && !modal.hidden) closeCheckout();
    else if (drawer && !drawer.hidden) closeDrawer();
    else if (mnav && !mnav.hidden) closeMenu();
  });

  /* close the mobile menu when a link inside it is used */
  document.addEventListener("click", (e) => {
    const mnav = $("[data-mnav]");
    if (!mnav || mnav.hidden) return;
    if (e.target.closest(".mnav-panel a")) closeMenu();
  });

  /* sticky header shadow */
  const header = $("[data-header]");
  const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  window.addEventListener("hashchange", onRouteChange);

  /* ------------------------------------------------------------
     Init
     ------------------------------------------------------------ */
  function init() {
    $$("[data-mark]").forEach((el) => {
      el.innerHTML = mark(Number(el.dataset.mark) || 42);
    });

    const year = $("[data-year]");
    if (year) year.textContent = new Date().getFullYear();

    renderCart();
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
