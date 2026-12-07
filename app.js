/* Store data — edit prices, names and options here. */
const STORE = {
  "key": "abaya",
  "brand": "دار سَديم",
  "currency": "ر.س",
  "freeShipping": 250
};
const PRODUCTS = [
  {
    "id": 1,
    "name": "عباية كلوش بحرير مطرّز",
    "price": 449,
    "old": 599,
    "badge": "الأكثر مبيعًا",
    "img": "p1.svg",
    "rating": "٤٫٩",
    "reviews": "١٢٤",
    "colors": [
      {
        "name": "أسود",
        "hex": "#171717"
      },
      {
        "name": "كحلي",
        "hex": "#1E2A44"
      },
      {
        "name": "بيج",
        "hex": "#D8C6AE"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "short": "كلوش واسع من الحرير المتدفّق مع تطريز ذهبي على الأكمام، حركة ناعمة وانطباع راقٍ في المناسبة والدوام.",
    "desc": [
      "عباية بقَصّة كلوش تبدأ ضيقة عند الكتف وتتسع بهدوء حتى الأسفل، من قماش حرير مبطّن لا يشف ولا يثقل على الجسم.",
      "التطريز الذهبي على الأكمام والحاشية مُنفّذ بخيط حراري ثابت في الغسيل، ويأتي معها شيلة مطابقة داخل علبة التغليف."
    ],
    "specs": [
      [
        "القماش",
        "حرير مبطّن (خارجي ١٠٠٪ بوليستر حريري)"
      ],
      [
        "القَصّة",
        "كلوش واسع مع أكمام طويلة"
      ],
      [
        "الطول",
        "١٤٠ سم لجميع المقاسات"
      ],
      [
        "العناية",
        "غسيل جاف أو برنامج لطيف ٣٠°"
      ]
    ],
    "featured": true
  },
  {
    "id": 2,
    "name": "عباية بيج بتطريز يدوي",
    "price": 389,
    "old": 479,
    "badge": null,
    "img": "p2.svg",
    "rating": "٤٫٨",
    "reviews": "٨٧",
    "colors": [
      {
        "name": "بيج",
        "hex": "#D8C6AE"
      },
      {
        "name": "كريمي",
        "hex": "#EFE3D2"
      },
      {
        "name": "رمادي",
        "hex": "#9C9A95"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "short": "تطريز يدوي بخيوط الحرير على الصدر والأكمام، بلون بيج هادئ يناسب الدوام والخروجات النهارية.",
    "desc": [
      "قطعة تُخاط على دفعات صغيرة، والتطريز اليدوي يجعل كل عباية مختلفة قليلًا عن الأخرى.",
      "القماش كريب خفيف لا يحتاج كيًّا كثيرًا، ومبطّن بالكامل حتى لا تحتاجي طبقة إضافية."
    ],
    "specs": [
      [
        "القماش",
        "كريب مبطّن"
      ],
      [
        "القَصّة",
        "مستقيمة واسعة"
      ],
      [
        "التطريز",
        "يدوي بخيط حرير"
      ],
      [
        "العناية",
        "غسيل يدوي بماء بارد"
      ]
    ],
    "featured": true
  },
  {
    "id": 3,
    "name": "عباية بليسيه كحلي",
    "price": 329,
    "old": 399,
    "badge": null,
    "img": "p3.svg",
    "rating": "٤٫٧",
    "reviews": "٦٣",
    "colors": [
      {
        "name": "كحلي",
        "hex": "#1E2A44"
      },
      {
        "name": "أسود",
        "hex": "#171717"
      },
      {
        "name": "بني",
        "hex": "#6B4B3A"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "short": "بليسيه ناعم ينزل بخطوط رأسية تُطيل القوام، وخفيف يناسب الجو الحار.",
    "desc": [
      "البليسيه يُلفّ ويُخزّن بسهولة، ويعود لشكله بعد الغسيل دون كي.",
      "أكمام واسعة قليلًا مع فتحة معصم ضيقة تحافظ على شكل العباية عند الحركة."
    ],
    "specs": [
      [
        "القماش",
        "بليسيه بوليستر"
      ],
      [
        "القَصّة",
        "واسعة مع أكمام منسدلة"
      ],
      [
        "الطول",
        "١٣٨ سم"
      ],
      [
        "العناية",
        "غسيل لطيف، لا يحتاج كي"
      ]
    ],
    "featured": true
  },
  {
    "id": 4,
    "name": "عباية مفتوحة زيتوني",
    "price": 359,
    "old": null,
    "badge": "جديد",
    "img": "p4.svg",
    "rating": "٤٫٨",
    "reviews": "٤١",
    "colors": [
      {
        "name": "زيتوني",
        "hex": "#5A6B4A"
      },
      {
        "name": "بيج",
        "hex": "#D8C6AE"
      },
      {
        "name": "أسود",
        "hex": "#171717"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "short": "عباية مفتوحة من الأمام تُلبس فوق فستان أو طقم داخلي، بحزام رفيع يُهدى معها.",
    "desc": [
      "تصميم عملي لمن تحب تغيير الإطلالة: تُلبس مفتوحة على طقم فاتح أو مغلقة بالحزام.",
      "القماش سادة بلمسة مطفية، بدون تطريز، لتناسب الاستخدام اليومي المتكرر."
    ],
    "specs": [
      [
        "القماش",
        "كريب مطفي"
      ],
      [
        "القَصّة",
        "مفتوحة من الأمام مع حزام"
      ],
      [
        "الإضافات",
        "حزام قماشي مطابق"
      ],
      [
        "العناية",
        "غسيل آلي لطيف ٣٠°"
      ]
    ],
    "featured": false
  },
  {
    "id": 5,
    "name": "عباية ساتان وردي بحزام",
    "price": 415,
    "old": 499,
    "badge": null,
    "img": "p5.svg",
    "rating": "٤٫٦",
    "reviews": "٥٨",
    "colors": [
      {
        "name": "وردي",
        "hex": "#C9A0A0"
      },
      {
        "name": "موف",
        "hex": "#8A6E88"
      },
      {
        "name": "كريمي",
        "hex": "#EFE3D2"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "short": "ساتان بلمعة خفيفة ولون وردي هادئ، مع حزام يحدد الوسط دون أن يضيّق الحركة.",
    "desc": [
      "ساتان ثقيل قليلًا يعطي انسدالًا جميلًا في المناسبات المسائية.",
      "الحزام منفصل، ويمكن لبسها بدونه لقَصّة أكثر استرخاءً."
    ],
    "specs": [
      [
        "القماش",
        "ساتان مبطّن"
      ],
      [
        "القَصّة",
        "واسعة بحزام منفصل"
      ],
      [
        "الطول",
        "١٤٢ سم"
      ],
      [
        "العناية",
        "غسيل جاف فقط"
      ]
    ],
    "featured": false
  },
  {
    "id": 6,
    "name": "طقم شيل حرير (٣ قطع)",
    "price": 189,
    "old": 239,
    "badge": null,
    "img": "p6.svg",
    "rating": "٤٫٩",
    "reviews": "٢١٠",
    "colors": [
      {
        "name": "طقم كريمي",
        "hex": "#EFE3D2"
      },
      {
        "name": "طقم موف",
        "hex": "#8A6E88"
      },
      {
        "name": "طقم زيتوني",
        "hex": "#5A6B4A"
      }
    ],
    "sizes": [
      "مقاس واحد"
    ],
    "short": "ثلاث شيلات حرير بمقاس ١٨٠×٧٠ سم، بألوان محايدة تناسب كل عباياتك، مع دبوس مطابق.",
    "desc": [
      "حرير صناعي ناعم بلمعة خفيفة، لا ينزلق بسهولة على الشعر.",
      "الطقم يأتي في علبة كرتونية أنيقة، ويصلح هدية جاهزة."
    ],
    "specs": [
      [
        "المقاس",
        "١٨٠ × ٧٠ سم لكل شيلة"
      ],
      [
        "العدد",
        "٣ شيلات + دبوس"
      ],
      [
        "القماش",
        "حرير صناعي"
      ],
      [
        "العناية",
        "غسيل يدوي بارد"
      ]
    ],
    "featured": false
  }
];
/* ============================================================
   Shared storefront behaviour: cart, drawers, accordions,
   gallery, tabs, search. Vanilla JS, no dependencies.
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const money = (n) => n.toLocaleString("en-US") + " " + STORE.currency;
  const offPct = (p) => (p.old ? Math.round((1 - p.price / p.old) * 100) : 0);

  /* ---------------- cart (localStorage) ---------------- */
  const CART_KEY = "demo-cart-" + STORE.key;
  const readCart = () => {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch (e) { return []; }
  };
  const writeCart = (items) => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    renderCart();
  };

  function addToCart(id, qty, opts) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    const items = readCart();
    const key = id + "|" + (opts.color || "") + "|" + (opts.size || "");
    const found = items.find((i) => i.key === key);
    if (found) found.qty += qty;
    else items.push({
      key, id, qty,
      color: opts.color || "", size: opts.size || "",
      name: p.name, price: p.price, img: p.img
    });
    writeCart(items);
    toast("أضيف إلى السلة: " + p.name);
    openCart();
  }

  function changeQty(key, delta) {
    const items = readCart();
    const it = items.find((i) => i.key === key);
    if (!it) return;
    it.qty += delta;
    const next = items.filter((i) => i.qty > 0);
    writeCart(next);
  }

  function removeItem(key) {
    writeCart(readCart().filter((i) => i.key !== key));
  }

  const cartCount = () => readCart().reduce((s, i) => s + i.qty, 0);
  const cartTotal = () => readCart().reduce((s, i) => s + i.qty * i.price, 0);

  function renderCart() {
    $$("[data-cart-count]").forEach((el) => {
      const n = cartCount();
      el.textContent = n;
      el.hidden = n === 0;
    });
    const body = $("[data-cart-body]");
    if (!body) return;
    const items = readCart();
    if (!items.length) {
      body.innerHTML =
        '<div class="cart-empty">سلتك فارغة حاليًا.<br>اختَر قطعة وابدأ التسوّق.</div>';
    } else {
      body.innerHTML = items.map((i) => `
        <div class="cart-item">
          <img src="${i.img}" alt="" loading="lazy">
          <div class="ci-main">
            <b>${i.name}</b>
            <small>${[i.color, i.size].filter(Boolean).join(" · ") || "&nbsp;"}</small>
            <div class="ci-row">
              <span class="qty">
                <button type="button" data-qty="-1" data-key="${i.key}" aria-label="تقليل">−</button>
                <span>${i.qty}</span>
                <button type="button" data-qty="1" data-key="${i.key}" aria-label="زيادة">+</button>
              </span>
              <b>${money(i.price * i.qty)}</b>
            </div>
            <button type="button" class="ci-del" data-del="${i.key}">إزالة</button>
          </div>
        </div>`).join("");
    }
    const totalEl = $("[data-cart-total]");
    if (totalEl) totalEl.textContent = money(cartTotal());
    const shipEl = $("[data-cart-ship]");
    if (shipEl) {
      const left = Math.max(0, STORE.freeShipping - cartTotal());
      shipEl.textContent = left > 0
        ? "أضِف " + money(left) + " للحصول على شحن مجاني"
        : "شحن مجاني على هذا الطلب 🎉";
    }
    $$("[data-cart-body] [data-qty]").forEach((b) =>
      b.addEventListener("click", () => changeQty(b.dataset.key, Number(b.dataset.qty))));
    $$("[data-cart-body] [data-del]").forEach((b) =>
      b.addEventListener("click", () => removeItem(b.dataset.del)));
  }

  /* ---------------- drawers ---------------- */
  const overlay = () => $("[data-overlay]");
  function openCart() {
    $("[data-cart-panel]")?.classList.add("on");
    overlay()?.classList.add("on");
    document.body.style.overflow = "hidden";
  }
  function closeAll() {
    $("[data-cart-panel]")?.classList.remove("on");
    $("[data-menu]")?.classList.remove("on");
    overlay()?.classList.remove("on");
    document.body.style.overflow = "";
  }
  function openMenu() {
    $("[data-menu]")?.classList.add("on");
    overlay()?.classList.add("on");
    document.body.style.overflow = "hidden";
  }

  /* ---------------- toast ---------------- */
  let toastTimer;
  function toast(msg) {
    let el = $("[data-toast]");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("data-toast", "");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("on"), 2400);
  }

  /* ---------------- product card markup ---------------- */
  function cardHTML(p) {
    const off = offPct(p);
    const badge = p.badge
      ? `<span class="badge ${p.badge === "خصم" ? "sale" : ""}">${p.badge}</span>`
      : off ? `<span class="badge sale">−${off}%</span>` : "";
    return `
      <article class="card" data-name="${p.name}">
        <div class="card-media">
          ${badge}
          <button class="card-fav" type="button" aria-label="أضف إلى المفضلة" aria-pressed="false">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>
          </button>
          <a href="product.html?p=${p.id}" aria-label="${p.name}">
            <img src="${p.img}" alt="${p.name}" loading="lazy" width="600" height="600">
          </a>
        </div>
        <div class="card-body">
          <h3><a href="product.html?p=${p.id}">${p.name}</a></h3>
          <div class="rate"><span class="stars">★★★★★</span> <span>${p.rating} (${p.reviews})</span></div>
          <div class="price">
            <b>${money(p.price)}</b>
            ${p.old ? `<s>${money(p.old)}</s><span class="off">−${off}%</span>` : ""}
          </div>
          <button class="btn-add" type="button" data-add="${p.id}">أضِف إلى السلة</button>
        </div>
      </article>`;
  }

  function bindAddButtons(root = document) {
    $$("[data-add]", root).forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const id = Number(btn.dataset.add);
        const p = PRODUCTS.find((x) => x.id === id);
        addToCart(id, 1, { color: p?.colors?.[0]?.name, size: p?.sizes?.[0] });
      });
    });
  }

  /* ---------------- home page ---------------- */
  function initHome() {
    const featured = $("[data-featured]");
    if (featured) featured.innerHTML = PRODUCTS.filter((p) => p.featured).map(cardHTML).join("");
    const grid = $("[data-grid]");
    if (grid) grid.innerHTML = PRODUCTS.map(cardHTML).join("");
    bindAddButtons();

    $$(".card-fav").forEach((b) =>
      b.addEventListener("click", () => {
        const on = b.getAttribute("aria-pressed") === "true";
        b.setAttribute("aria-pressed", String(!on));
        toast(on ? "أُزيل من المفضلة" : "أُضيف إلى المفضلة");
      }));

    // search: filters the grid live
    const input = $("[data-search]");
    if (input && grid) {
      const q0 = new URLSearchParams(location.search).get("q");
      if (q0) { input.value = q0; input.dispatchEvent(new Event("input")); }
      input.addEventListener("input", () => {
        const q = input.value.trim();
        let shown = 0;
        $$(".card", grid).forEach((c) => {
          const hit = !q || c.dataset.name.includes(q);
          c.style.display = hit ? "" : "none";
          if (hit) shown++;
        });
        const note = $("[data-search-note]");
        if (note) note.textContent = q ? (shown ? shown + " نتيجة لـ «" + q + "»" : "لا نتائج مطابقة") : "";
        if (q) grid.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  /* ---------------- product page ---------------- */
  function initProduct() {
    const params = new URLSearchParams(location.search);
    const id = Number(params.get("p")) || PRODUCTS[0].id;
    const p = PRODUCTS.find((x) => x.id === id) || PRODUCTS[0];
    document.title = p.name + " | " + STORE.brand;

    const set = (sel, val) => { const el = $(sel); if (el) el.innerHTML = val; };
    set("[data-p-name]", p.name);
    set("[data-p-crumb]", p.name);
    set("[data-p-lead]", p.short);
    set("[data-p-desc]", p.desc.map((d) => "<p>" + d + "</p>").join(""));
    set("[data-p-rating]", `<span class="stars">★★★★★</span> <b>${p.rating}</b> <a href="#reviews">(${p.reviews} تقييمًا)</a>`);

    const off = offPct(p);
    set("[data-p-price]", `
      <b>${money(p.price)}</b>
      ${p.old ? `<s>${money(p.old)}</s><span class="off">وفّر ${off}%</span>` : ""}
      <small>السعر شامل ضريبة القيمة المضافة</small>`);

    set("[data-p-price-mini]", money(p.price));
    const badge = $("[data-p-badge]");
    if (badge) { if (p.badge) badge.textContent = p.badge; else badge.remove(); }

    // gallery: three framings of the same shot (demo)
    const main = $("[data-g-main]");
    if (main) {
      main.src = p.img;
      main.alt = p.name;
      const views = ["full", "zoom", "detail"];
      $$("[data-g-thumb]").forEach((t, i) => {
        t.innerHTML = `<img src="${p.img}" alt="">`;
        t.setAttribute("aria-selected", String(i === 0));
        t.onclick = () => {
          $$("[data-g-thumb]").forEach((x) => x.setAttribute("aria-selected", "false"));
          t.setAttribute("aria-selected", "true");
          main.style.transform = views[i] === "zoom" ? "scale(1.7)" : views[i] === "detail" ? "scale(2.5)" : "none";
          main.style.objectPosition = views[i] === "detail" ? "center 70%" : views[i] === "zoom" ? "center 40%" : "center";
        };
      });
    }

    // options
    let color = p.colors?.[0]?.name || "";
    let size = p.sizes?.[0] || "";
    set("[data-p-color-label]", color || "—");
    set("[data-p-size-label]", size || "—");
    const colorsEl = $("[data-p-colors]");
    if (colorsEl) {
      colorsEl.innerHTML = (p.colors || []).map((c, i) =>
        `<button class="swatch" type="button" style="--sw:${c.hex}" data-color="${c.name}"
           aria-label="${c.name}" aria-pressed="${i === 0}"></button>`).join("");
      $$("[data-color]", colorsEl).forEach((b) =>
        b.addEventListener("click", () => {
          $$("[data-color]", colorsEl).forEach((x) => x.setAttribute("aria-pressed", "false"));
          b.setAttribute("aria-pressed", "true");
          color = b.dataset.color;
          const lbl = $("[data-p-color-label]");
          if (lbl) lbl.textContent = color;
        }));
    }
    const sizesEl = $("[data-p-sizes]");
    if (sizesEl) {
      sizesEl.innerHTML = (p.sizes || []).map((s, i) =>
        `<button class="chip" type="button" data-size="${s}" aria-pressed="${i === 0}">${s}</button>`).join("");
      $$("[data-size]", sizesEl).forEach((b) =>
        b.addEventListener("click", () => {
          $$("[data-size]", sizesEl).forEach((x) => x.setAttribute("aria-pressed", "false"));
          b.setAttribute("aria-pressed", "true");
          size = b.dataset.size;
          const lbl = $("[data-p-size-label]");
          if (lbl) lbl.textContent = size;
        }));
    }

    // specs
    set("[data-p-specs]", p.specs.map(([k, v]) =>
      `<tr><th>${k}</th><td>${v}</td></tr>`).join(""));

    // qty + add
    let qty = 1;
    const qtyEl = $("[data-p-qty]");
    const qtyLabel = $("[data-p-qty-label]");
    const syncQty = () => { if (qtyLabel) qtyLabel.textContent = qty; };
    $$("[data-p-qty-btn]").forEach((b) =>
      b.addEventListener("click", () => {
        qty = Math.max(1, qty + Number(b.dataset.pQtyBtn));
        syncQty();
      }));
    syncQty();
    $$("[data-p-add]").forEach((b) =>
      b.addEventListener("click", () => addToCart(p.id, qty, { color, size })));

    // related
    const rel = $("[data-related]");
    if (rel) {
      rel.innerHTML = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 3).map(cardHTML).join("");
      bindAddButtons(rel);
    }

    // sticky buy bar after the gallery scrolls away
    const bar = $("[data-buybar]");
    if (bar) {
      const onScroll = () => bar.classList.toggle("on", window.scrollY > 520);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  /* ---------------- shared widgets ---------------- */
  function initShared() {
    renderCart();
    bindAddButtons();

    $("[data-cart-open]")?.addEventListener("click", openCart);
    $("[data-menu-open]")?.addEventListener("click", openMenu);
    $$("[data-close]").forEach((b) => b.addEventListener("click", closeAll));
    overlay()?.addEventListener("click", closeAll);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });

    // FAQ accordion
    $$("[data-faq] .faq-item").forEach((item) => {
      const q = $(".faq-q", item);
      const a = $(".faq-a", item);
      q.addEventListener("click", () => {
        const open = item.classList.contains("open");
        $$("[data-faq] .faq-item").forEach((i) => {
          i.classList.remove("open");
          $(".faq-a", i).style.maxHeight = null;
          $(".faq-q", i).setAttribute("aria-expanded", "false");
        });
        if (!open) {
          item.classList.add("open");
          a.style.maxHeight = a.scrollHeight + "px";
          q.setAttribute("aria-expanded", "true");
        }
      });
    });

    // tabs
    $$("[data-tabs]").forEach((tabs) => {
      const buttons = $$(".tab", tabs);
      buttons.forEach((b) =>
        b.addEventListener("click", () => {
          buttons.forEach((x) => x.setAttribute("aria-selected", "false"));
          b.setAttribute("aria-selected", "true");
          $$(".tabpanel", tabs).forEach((p) => p.classList.remove("on"));
          $("#" + b.getAttribute("aria-controls"))?.classList.add("on");
        }));
    });

    // newsletter (demo only)
    $$("[data-news]").forEach((f) =>
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        f.reset();
        toast("تم التسجيل — هذا نموذج تجريبي فقط");
      }));

    // reveal on scroll
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.08 });
      $$(".reveal").forEach((el) => io.observe(el));
    } else {
      $$(".reveal").forEach((el) => el.classList.add("in"));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initShared();
    if (document.body.dataset.page === "home") initHome();
    if (document.body.dataset.page === "product") initProduct();
  });
})();

/* checkout button -> checkout page (demo: the order is placed in the browser) */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-checkout]").forEach(function (b) {
    b.addEventListener("click", function () {
      var items = [];
      try { items = JSON.parse(localStorage.getItem("demo-cart-" + STORE.key)) || []; } catch (e) {}
      if (!items.length) {
        var t = document.querySelector("[data-toast]");
        if (t) {
          t.textContent = "سلتك فارغة — أضِف قطعة أولًا";
          t.classList.add("on");
          setTimeout(function () { t.classList.remove("on"); }, 2400);
        }
        return;
      }
      window.location.href = "checkout.html";
    });
  });
});
