/* ============================================================
   Parapartout — store logic (vanilla JS, no build step)

   >>> WHATSAPP NUMBER: change it here, one place only. <<<
   International format, digits only (Morocco = 212 + number).
   ============================================================ */
const WHATSAPP_NUMBER = "212670836991";

const CART_KEY = "pp_cart_v1";
const LANG_KEY = "pp_lang_v1";
const DATA_URL = "data/products.json";

/* ---------------- translations ---------------- */

const I18N = {
  fr: {
    "html.lang": "fr",
    "meta.title": "Parapartout — Parapharmacie & dermo-cosmétique au Maroc",
    "meta.desc": "Parapartout — parapharmacie et dermo-cosmétique au Maroc. Soin du visage, du corps, des cheveux, bébé, solaires et compléments. Produits authentiques, livraison partout au Maroc, conseil pharmacien.",
    "a11y.skip": "Aller à la boutique",
    "notice": "Boutique en préparation : noms, prix et photos des produits sont provisoires.",
    "brand.tag": "Parapharmacie & dermo-cosmétique",
    "nav.shop": "Boutique",
    "nav.categories": "Catégories",
    "nav.why": "Pourquoi nous",
    "nav.contact": "Contact",
    "nav.cart": "Panier",
    "hero.eyebrow": "Parapharmacie en ligne · Maroc",
    "hero.title1": "Le soin de la peau,",
    "hero.title2": "choisi avec soin.",
    "hero.lede": "Dermo-cosmétique et parapharmacie pour le visage, le corps, les cheveux, bébé, les solaires et les compléments. Des produits authentiques, un conseil pharmacien, et la livraison partout au Maroc.",
    "hero.cta1": "Découvrir la boutique",
    "hero.cta2": "Pourquoi Parapartout",
    "hero.fact1.t": "Authentique",
    "hero.fact1.d": "Produits de parapharmacie sélectionnés",
    "hero.fact2.t": "Partout au Maroc",
    "hero.fact2.d": "Livraison dans toutes les villes",
    "hero.fact3.t": "Conseil pharmacien",
    "hero.fact3.d": "Une routine adaptée à votre peau",
    "hero.frame": "Photo de marque à ajouter",
    "hero.note": "Commande simple sur WhatsApp",
    "ph.photo": "Emplacement photo",
    "trust.1.t": "100% authentique",
    "trust.1.d": "Produits de parapharmacie sélectionnés",
    "trust.2.t": "Livraison partout au Maroc",
    "trust.2.d": "Toutes les villes, commande par WhatsApp",
    "trust.3.t": "Conseil pharmacien",
    "trust.3.d": "Une routine adaptée à votre peau",
    "cats.eyebrow": "Catégories",
    "cats.title": "Trouvez votre soin",
    "cats.lede": "Six familles de produits, une même exigence : des références de parapharmacie choisies pour leur efficacité et leur tolérance.",
    "shop.eyebrow": "La boutique",
    "shop.title": "Tous nos produits",
    "shop.search": "Rechercher un produit",
    "shop.stockOnly": "En stock seulement",
    "shop.empty": "Aucun produit ne correspond à cette recherche.",
    "shop.reset": "Réinitialiser les filtres",
    "why.eyebrow": "Pourquoi Parapartout",
    "why.title": "La parapharmacie, sans compromis",
    "why.1.t": "Des produits authentiques",
    "why.1.d": "Nous travaillons avec des références de parapharmacie et de dermo-cosmétique sélectionnées pour leur qualité. Ce que vous recevez correspond à ce qui est décrit sur la boutique.",
    "why.2.t": "Livraison partout au Maroc",
    "why.2.d": "De Tanger à Dakhla, votre commande part vers toutes les villes du pays. Vous confirmez votre panier sur WhatsApp et nous organisons la livraison avec vous.",
    "why.3.t": "Un conseil pharmacien",
    "why.3.d": "Un doute sur une routine, une peau réactive, un âge ou un besoin précis ? Écrivez-nous : nous vous orientons vers le soin qui convient, sans surcharge inutile.",
    "why.panel": "Parapartout est une parapharmacie en ligne marocaine : dermo-cosmétique, soin du corps et des cheveux, produits bébé, solaires et compléments alimentaires.",
    "why.panelCta": "Poser une question",
    "contact.eyebrow": "Contact",
    "contact.title": "Parlons de votre routine",
    "contact.lede": "Une question sur un produit, une commande, une livraison ? Écrivez-nous sur WhatsApp : c'est le canal le plus rapide pour vous répondre.",
    "contact.wa": "Écrire sur WhatsApp",
    "contact.note": "Numéro WhatsApp : {number} · provisoire",
    "contact.k1": "WhatsApp",
    "contact.k2": "E-mail",
    "contact.k3": "Horaires",
    "contact.k4": "Livraison",
    "contact.v2": "à compléter",
    "contact.v3": "à compléter",
    "contact.v4": "Partout au Maroc",
    "footer.tag": "Parapharmacie & dermo-cosmétique — Maroc",
    "footer.legal": "Mentions légales et conditions de vente à compléter.",
    "cart.title": "Votre panier",
    "cart.empty": "Votre panier est vide.",
    "cart.emptyCta": "Voir la boutique",
    "cart.total": "Total",
    "cart.name": "Nom",
    "cart.namePh": "Votre nom",
    "cart.city": "Ville",
    "cart.cityPh": "Votre ville",
    "cart.checkout": "Commander sur WhatsApp",
    "cart.hint": "Le message WhatsApp reprend vos articles, les quantités et le total. La commande est confirmée avec nous avant l'expédition.",
    "qv.desc": "Fiche produit en cours de rédaction : ingrédients, contenance et conseils d'utilisation seront ajoutés ici.",
    "qv.add": "Ajouter au panier",
    "all": "Toutes",
    "results": "{n} produits",
    "resultsOne": "1 produit",
    "inStock": "En stock",
    "outStock": "Épuisé",
    "add": "Ajouter",
    "added": "Ajouté au panier",
    "remove": "Retirer",
    "prov": "Provisoire",
    "tileNote": "Visuel provisoire",
    "priceIndicative": "prix indicatif",
    "catCount": "{n} produits",
    "qvAria": "Voir le produit",
    "checkoutIntro": "Bonjour Parapartout, je souhaite commander :",
    "msgTotal": "Total",
    "msgName": "Nom",
    "msgCity": "Ville",
    "msgOut": "Épuisé — indisponible",
    "cartCleaned": "Des articles épuisés ont été retirés de votre panier.",
    "currency": "DH"
  },
  ar: {
    "html.lang": "ar",
    "meta.title": "Parapartout — صيدلية شبه طبية ومستحضرات تجميل بالمغرب",
    "meta.desc": "Parapartout — صيدلية أونلاين مغربية: عناية بالوجه والجسم والشعر، منتجات الأطفال، واقي الشمس ومكملات غذائية. منتجات أصلية وتوصيل إلى جميع مدن المغرب.",
    "a11y.skip": "انتقل إلى المتجر",
    "notice": "المتجر قيد التجهيز: أسماء المنتجات والأثمنة والصور مؤقتة.",
    "brand.tag": "صيدلية شبه طبية ومستحضرات تجميل",
    "nav.shop": "المتجر",
    "nav.categories": "الأقسام",
    "nav.why": "لماذا نحن",
    "nav.contact": "اتصل بنا",
    "nav.cart": "السلة",
    "hero.eyebrow": "صيدلية أونلاين · المغرب",
    "hero.title1": "عناية ببشرتك،",
    "hero.title2": "مختارة بعناية.",
    "hero.lede": "مستحضرات شبه طبية وتجميلية للوجه والجسم والشعر والأطفال، واقي الشمس والمكملات. منتجات أصلية، واستشارة صيدلي، وتوصيل إلى جميع مدن المغرب.",
    "hero.cta1": "تصفح المتجر",
    "hero.cta2": "لماذا Parapartout",
    "hero.fact1.t": "منتجات أصلية",
    "hero.fact1.d": "مستحضرات شبه طبية مختارة",
    "hero.fact2.t": "توصيل لكل المغرب",
    "hero.fact2.d": "إلى جميع المدن",
    "hero.fact3.t": "استشارة صيدلي",
    "hero.fact3.d": "روتين يناسب بشرتك",
    "hero.frame": "صورة العلامة تُضاف لاحقاً",
    "hero.note": "الطلب بسهولة عبر واتساب",
    "ph.photo": "مكان الصورة",
    "trust.1.t": "أصلي 100%",
    "trust.1.d": "مستحضرات شبه طبية مختارة",
    "trust.2.t": "توصيل إلى كل المغرب",
    "trust.2.d": "جميع المدن، والطلب عبر واتساب",
    "trust.3.t": "استشارة صيدلي",
    "trust.3.d": "روتين مناسب لبشرتك",
    "cats.eyebrow": "الأقسام",
    "cats.title": "اختر عنايتك",
    "cats.lede": "ستة أقسام ومعيار واحد: مستحضرات شبه طبية مختارة لفعاليتها ولطفها على البشرة.",
    "shop.eyebrow": "المتجر",
    "shop.title": "كل المنتجات",
    "shop.search": "ابحث عن منتج",
    "shop.stockOnly": "المتوفر فقط",
    "shop.empty": "لا يوجد منتج يطابق بحثك.",
    "shop.reset": "إعادة ضبط الفلاتر",
    "why.eyebrow": "لماذا Parapartout",
    "why.title": "صيدلية شبه طبية بلا تنازلات",
    "why.1.t": "منتجات أصلية",
    "why.1.d": "نختار مستحضرات شبه طبية وتجميلية بمعايير الجودة. ما تستلمه مطابق لما هو موصوف في المتجر.",
    "why.2.t": "توصيل إلى كل المغرب",
    "why.2.d": "من طنجة إلى الداخلة، طلبك يصل إلى جميع مدن المملكة. تؤكد سلتك عبر واتساب وننظم التوصيل معك.",
    "why.3.t": "استشارة صيدلي",
    "why.3.d": "لديك سؤال حول روتين أو بشرة حساسة أو حاجة معينة؟ راسلنا ونوجهك إلى المنتج المناسب دون زيادة غير ضرورية.",
    "why.panel": "Parapartout صيدلية أونلاين مغربية: مستحضرات تجميلية، عناية بالجسم والشعر، منتجات الأطفال، واقي الشمس ومكملات غذائية.",
    "why.panelCta": "اطرح سؤالك",
    "contact.eyebrow": "اتصل بنا",
    "contact.title": "لنتحدث عن روتينك",
    "contact.lede": "سؤال حول منتج أو طلب أو توصيل؟ راسلنا على واتساب، فهي أسرع طريقة للرد عليك.",
    "contact.wa": "راسلنا على واتساب",
    "contact.note": "رقم واتساب: {number} · مؤقت",
    "contact.k1": "واتساب",
    "contact.k2": "البريد الإلكتروني",
    "contact.k3": "أوقات العمل",
    "contact.k4": "التوصيل",
    "contact.v2": "يُضاف لاحقاً",
    "contact.v3": "يُضاف لاحقاً",
    "contact.v4": "إلى كل المغرب",
    "footer.tag": "صيدلية شبه طبية ومستحضرات تجميل — المغرب",
    "footer.legal": "المعلومات القانونية وشروط البيع تُضاف لاحقاً.",
    "cart.title": "سلتك",
    "cart.empty": "سلتك فارغة.",
    "cart.emptyCta": "تصفح المتجر",
    "cart.total": "المجموع",
    "cart.name": "الاسم",
    "cart.namePh": "اسمك",
    "cart.city": "المدينة",
    "cart.cityPh": "مدينتك",
    "cart.checkout": "أتمم الطلب عبر واتساب",
    "cart.hint": "رسالة واتساب تتضمن المنتجات والكميات والمجموع. نؤكد الطلب معك قبل الإرسال.",
    "qv.desc": "بطاقة المنتج قيد الإعداد: المكونات والحجم وطريقة الاستعمال ستُضاف هنا.",
    "qv.add": "أضف إلى السلة",
    "all": "الكل",
    "results": "{n} منتج",
    "resultsOne": "منتج واحد",
    "inStock": "متوفر",
    "outStock": "غير متوفر",
    "add": "أضف",
    "added": "أُضيف إلى السلة",
    "remove": "حذف",
    "prov": "مؤقت",
    "tileNote": "صورة مؤقتة",
    "priceIndicative": "سعر استرشادي",
    "catCount": "{n} منتج",
    "qvAria": "عرض المنتج",
    "checkoutIntro": "مرحباً Parapartout، أريد أن أطلب:",
    "msgTotal": "المجموع",
    "msgName": "الاسم",
    "msgCity": "المدينة",
    "msgOut": "غير متوفر",
    "cartCleaned": "تم حذف منتجات غير متوفرة من سلتك.",
    "currency": "درهم"
  }
};

/* ---------------- state ---------------- */

const state = {
  lang: "fr",
  data: null,
  cart: [],
  filter: "all",
  search: "",
  stockOnly: false,
  qvProduct: null,
  qvQty: 1,
  lastFocus: null
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function t(key, vars) {
  let str = (I18N[state.lang] && I18N[state.lang][key]) || I18N.fr[key] || key;
  if (vars) Object.keys(vars).forEach(k => { str = str.replace(new RegExp("\\{" + k + "\\}", "g"), vars[k]); });
  return str;
}

/* ---------------- helpers ---------------- */

const AR_MAP = { "أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ى": "ي", "ئ": "ي", "ؤ": "و", "ة": "ه" };

const norm = s => (s || "")
  .toString()
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[\u064b-\u0652\u0670\u0640]/g, "")
  .replace(/[أإآٱىئؤة]/g, ch => AR_MAP[ch] || ch)
  .replace(/[^a-z0-9\u0600-\u06ff ]+/g, " ")
  .replace(/\s+/g, " ")
  .trim();

const arStem = tok => (tok.startsWith("ال") && tok.length > 4 ? tok.slice(2) : tok);

function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  if (Math.abs(m - n) > 2) return 3;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

const BRAND_AR = {
  "cerave": ["سيرافي", "سيرافيه"],
  "la roche-posay": ["لاروش بوزيه", "لاروش", "لروش"],
  "bioderma": ["بيوديرما"],
  "avene": ["افين"],
  "uriage": ["اورياج", "يورياج"],
  "svr": ["اس في ار"],
  "mustela": ["موستيلا"],
  "vichy": ["فيشي"],
  "nuxe": ["نوكس"],
  "ducray": ["دوكراي"],
  "noreva": ["نوريفا"],
  "codexial": ["كوديكسيال"],
  "batiste": ["باتيست"],
  "so bio": ["سو بيو"],
  "gilbert": ["جيلبرت", "جيلبير"],
  "eric favre": ["اريك فافر"],
  "perfectil": ["بيرفكتيل"]
};

const CAT_WORDS = {
  visage: ["visage", "face", "peau", "وجه", "بشره", "بشرة"],
  corps: ["corps", "body", "جسم", "الجسم"],
  cheveux: ["cheveux", "cheveu", "hair", "شعر", "شامبو", "الشعر"],
  bebe: ["bebe", "baby", "اطفال", "أطفال", "طفل", "بيبي"],
  complements: ["complements", "complement", "vitamines", "مكملات", "فيتامين", "مكمل"],
  solaires: ["solaires", "solaire", "soleil", "sun", "spf", "واقي شمس", "شمس", "الشمس", "واقي"]
};

function productHaystack(p) {
  const parts = [p.brand || "", p.name_fr || "", p.name_ar || "", p.size || "", p.id.replace(/-/g, " ")];
  const cat = state.data.categories.find(c => c.id === p.category);
  if (cat) parts.push(cat.fr, cat.ar);
  const aliases = BRAND_AR[norm(p.brand || "")];
  if (aliases) parts.push(aliases.join(" "));
  if (CAT_WORDS[p.category]) parts.push(CAT_WORDS[p.category].join(" "));
  return norm(parts.join(" "));
}

function scoreProduct(p, tokens) {
  const hay = productHaystack(p);
  const hayTokens = hay.split(" ").map(arStem);
  let score = 0;
  for (const raw of tokens) {
    const tok = arStem(raw);
    if (!tok) continue;
    let best = 0;
    for (const ht of hayTokens) {
      if (ht === tok) { best = Math.max(best, 100); continue; }
      if (ht.startsWith(tok)) { best = Math.max(best, 70); continue; }
      if (tok.length >= 3 && ht.includes(tok)) { best = Math.max(best, 45); continue; }
      if (tok.length >= 4 && lev(ht, tok) <= 1) { best = Math.max(best, 35); continue; }
      if (tok.length >= 7 && lev(ht, tok) <= 2) { best = Math.max(best, 22); }
    }
    if (best === 0) return 0; // every token must match something
    score += best;
  }
  if (p.bestSeller) score += 3;
  return score;
}

const fmtPrice = n => `${new Intl.NumberFormat("fr-MA", { maximumFractionDigits: 0 }).format(n)} ${t("currency")}`;
const PHONE_DISPLAY = "+212 670 836 991"; // display only, mirrors WHATSAPP_NUMBER

function productName(p) { return state.lang === "ar" ? (p.name_ar || p.name_fr) : (p.name_fr || p.name_ar); }

function productTitle(p) { return p.brand ? `${p.brand} ${productName(p)}` : productName(p); }

function brandInitials(brand) {
  return (brand || "")
    .split(/[\s\-\/]+/)
    .filter(Boolean)
    .slice(0, 3)
    .map(w => w[0])
    .join("")
    .toUpperCase();
}

const PACK_SHAPES = {
  bottle: '<rect x="42" y="54" width="36" height="84" rx="9"/><rect x="53" y="36" width="14" height="18" rx="3"/><rect x="49" y="24" width="22" height="12" rx="4"/>',
  jar: '<rect x="30" y="66" width="60" height="60" rx="13"/><rect x="26" y="50" width="68" height="17" rx="6"/>',
  tube: '<path d="M44 46h32v86a6 6 0 0 1-6 6H50a6 6 0 0 1-6-6z"/><rect x="50" y="28" width="20" height="18" rx="4"/>',
  pump: '<rect x="40" y="72" width="40" height="66" rx="9"/><rect x="53" y="48" width="14" height="24"/><path d="M53 48h20v-9h-8"/><rect x="49" y="32" width="20" height="9" rx="3"/>',
  spray: '<rect x="44" y="68" width="32" height="70" rx="9"/><rect x="55" y="50" width="10" height="18"/><path d="M65 50h12l5 9H65z"/><path d="M84 42h5M84 49h8M84 56h5"/>',
  box: '<rect x="34" y="46" width="52" height="92" rx="5"/><path d="M45 64h30M45 75h22"/>',
  pouch: '<path d="M36 52h48v84a7 7 0 0 1-7 7H43a7 7 0 0 1-7-7z"/><path d="M36 52l7-9h34l7 9"/>'
};

function tileHtml(p, mini) {
  const shape = PACK_SHAPES[p.shape] || PACK_SHAPES.bottle;
  return `<span class="tile${mini ? " tile-mini" : ""}" data-cat="${p.category}">
    <span class="tile-pack" aria-hidden="true">
      <svg viewBox="0 0 120 160" fill="rgba(46,90,76,0.07)" stroke="rgba(46,90,76,0.32)" stroke-width="1.6" stroke-linejoin="round">${shape}</svg>
      <span class="tile-mono">${brandInitials(p.brand)}</span>
    </span>
    ${mini ? "" : `<span class="tile-brand">${p.brand || ""}</span>`}
    ${mini ? "" : `<span class="tile-note">${t("tileNote")}</span>`}
  </span>`;
}

function categoryLabel(id) {
  const c = state.data.categories.find(x => x.id === id);
  return c ? (state.lang === "ar" ? c.ar : c.fr) : id;
}

/* ---------------- icons ---------------- */

const GLYPHS = {
  visage: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="32" cy="32" r="17"/><path d="M25 28h.01M39 28h.01"/><path d="M26 38c3.4 3 8.6 3 12 0"/><path d="M47 14l1.6 3.4L52 19l-3.4 1.6L47 24l-1.6-3.4L42 19l3.4-1.6L47 14Z"/></svg>',
  corps: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M32 12c6.5 8.6 11 14.6 11 20.4A11 11 0 0 1 21 32.4C21 26.6 25.5 20.6 32 12Z"/><path d="M27 34c1.2 2.2 2.9 3.4 5 3.4"/></svg>',
  cheveux: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M18 46c0-14 6-24 14-24s14 10 14 24"/><path d="M25 46c0-10 3-17 7-17s7 7 7 17"/><path d="M32 22V12"/><path d="M22 12l3 5M42 12l-3 5"/></svg>',
  bebe: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="24" y="24" width="16" height="26" rx="5"/><path d="M28 24v-4h8v4"/><path d="M32 20v-4"/><path d="M27 34h10M27 40h10"/></svg>',
  complements: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="14" y="26" width="36" height="16" rx="8" transform="rotate(-35 32 34)"/><path d="M26 24l12 20" transform="rotate(-35 32 34)"/></svg>',
  solaires: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="32" cy="32" r="9"/><path d="M32 12v6M32 46v6M12 32h6M46 32h6M18 18l4 4M42 42l4 4M46 18l-4 4M22 42l-4 4"/></svg>',
  generic: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="20" y="16" width="24" height="34" rx="6"/><path d="M26 24h12"/></svg>'
};

const glyphFor = id => GLYPHS[id] || GLYPHS.generic;

/* ---------------- storage ---------------- */

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter(x => x && typeof x.id === "string" && Number(x.qty) > 0) : [];
  } catch (e) { return []; }
}

function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(state.cart)); } catch (e) { /* private mode */ }
}

/* ---------------- language ---------------- */

function applyLanguage() {
  const isAr = state.lang === "ar";
  document.documentElement.lang = t("html.lang");
  document.documentElement.dir = isAr ? "rtl" : "ltr";
  document.title = t("meta.title");
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", t("meta.desc"));

  $$("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key, { number: PHONE_DISPLAY });
  });
  $$("[data-i18n-ph]").forEach(el => el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))));
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))));

  const phone = $("#contactPhone");
  if (phone) phone.textContent = PHONE_DISPLAY;
  const priceNote = $("#priceNote");
  if (priceNote && state.data) {
    priceNote.textContent = state.lang === "ar" ? (state.data.shop.priceNoteAr || "") : (state.data.shop.priceNoteFr || "");
  }
  ["contactWa", "heroWa", "footerWa"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = waLink("");
  });
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  $$(".lang-opt").forEach(b => b.classList.toggle("is-active", b.dataset.lang === state.lang));

  renderCategories();
  renderBrands();
  renderBest();
  renderHeroList();
  renderChips();
  renderProducts();
  renderCart();
  if (state.qvProduct) fillQuickView(state.qvProduct);
}

function setLanguage(lang) {
  state.lang = lang;
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  applyLanguage();
}

/* ---------------- rendering ---------------- */

function renderCategories() {
  const grid = $("#catGrid");
  if (!grid || !state.data) return;
  grid.innerHTML = state.data.categories.map(c => {
    const count = state.data.products.filter(p => p.category === c.id).length;
    return `
      <button type="button" class="cat-card" data-cat="${c.id}">
        <span class="cat-media">${c.image ? `<img src="${c.image}" alt="" loading="lazy">` : ""}</span>
        <span class="cat-body">
          <span class="cat-icon">${glyphFor(c.id)}</span>
          <span class="cat-name">${state.lang === "ar" ? c.ar : c.fr}</span>
          <span class="cat-count">${t("catCount", { n: count })}</span>
        </span>
        <span class="cat-go" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </span>
      </button>`;
  }).join("");
}

function renderChips() {
  const wrap = $("#filterChips");
  if (!wrap || !state.data) return;
  const items = [{ id: "all", label: t("all") }]
    .concat(state.data.categories.map(c => ({ id: c.id, label: state.lang === "ar" ? c.ar : c.fr })));
  wrap.innerHTML = items.map(i => `
    <button type="button" class="chip${state.filter === i.id ? " is-active" : ""}" data-filter="${i.id}">${i.label}</button>
  `).join("");
}

function visibleProducts() {
  if (!state.data) return [];
  const q = norm(state.search);
  const tokens = q ? q.split(" ").filter(Boolean) : [];
  let list = state.data.products.filter(p => {
    if (state.stockOnly && p.stock !== "in") return false;
    // a search always covers the whole catalogue, whatever chip is active
    if (!q && state.filter !== "all" && p.category !== state.filter) return false;
    return true;
  });
  if (!q) return list;
  return list
    .map(p => ({ p, score: scoreProduct(p, tokens) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score || a.p.name_fr.localeCompare(b.p.name_fr))
    .map(x => x.p);
}

function productCard(p) {
  const out = p.stock !== "in";
  const media = p.image
    ? `<img src="${p.image}" alt="${productTitle(p)}" loading="lazy">`
    : tileHtml(p);
  return `
    <article class="product-card${out ? " is-out" : ""}" data-id="${p.id}">
      <div class="product-media">
        ${media}
        <span class="badge-stock${out ? " out" : ""}">${out ? t("outStock") : t("inStock")}</span>
      </div>
      <div class="product-body">
        <p class="product-cat">${p.brand || categoryLabel(p.category)}</p>
        <button type="button" class="product-name" data-qv="${p.id}" aria-label="${t("qvAria")} : ${productTitle(p)}">${productName(p)}</button>
        <span class="product-size">${p.size || categoryLabel(p.category)}</span>
        <div class="product-foot">
          <span class="price">${p.priceOld ? `<span class="price-old">${fmtPrice(p.priceOld)}</span>` : ""}${fmtPrice(p.price)}${p.priceProvisional ? `<span class="price-flag" title="${t("priceIndicative")}">*</span>` : ""}</span>
          <button type="button" class="add-btn" data-add="${p.id}" ${out ? "disabled" : ""}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
            ${out ? t("outStock") : t("add")}
          </button>
        </div>
      </div>
    </article>`;
}

function renderProducts() {
  const grid = $("#productGrid");
  if (!grid || !state.data) return;
  const list = visibleProducts();
  grid.innerHTML = list.map(productCard).join("");
  const empty = $("#emptyState");
  if (empty) {
    empty.hidden = list.length > 0;
    if (!list.length) renderEmptySuggestions();
  }
  const count = $("#resultCount");
  if (count) count.textContent = list.length === 1 ? t("resultsOne") : t("results", { n: list.length });
}

/* ---------------- cart ---------------- */

function findProduct(id) {
  return state.data ? state.data.products.find(p => p.id === id) : null;
}

function cartCount() { return state.cart.reduce((n, l) => n + l.qty, 0); }
function cartTotal() {
  return state.cart.reduce((sum, l) => {
    const p = findProduct(l.id);
    return p ? sum + p.price * l.qty : sum;
  }, 0);
}

function addToCart(id, qty = 1) {
  const p = findProduct(id);
  if (!p || p.stock !== "in") return false;
  const line = state.cart.find(l => l.id === id);
  if (line) line.qty = Math.min(99, line.qty + qty);
  else state.cart.push({ id, qty });
  saveCart();
  renderCart();
  updateCartBadge();
  toast(t("added"));
  return true;
}

function setQty(id, qty) {
  const line = state.cart.find(l => l.id === id);
  if (!line) return;
  if (qty <= 0) state.cart = state.cart.filter(l => l.id !== id);
  else line.qty = Math.min(99, qty);
  saveCart();
  renderCart();
  updateCartBadge();
}

function updateCartBadge() {
  const n = cartCount();
  const badge = $("#cartCount");
  if (!badge) return;
  badge.textContent = String(n);
  badge.hidden = n === 0;
  const btn = $("#cartButton");
  if (btn) btn.setAttribute("aria-label", `${t("cart.title")} (${n})`);
}

function renderCart() {
  const list = $("#cartItems");
  if (!list) return;
  const empty = $("#cartEmpty");
  const foot = $("#cartFoot");

  if (!state.cart.length) {
    list.innerHTML = "";
    if (empty) empty.hidden = false;
    if (foot) foot.hidden = true;
    updateCartBadge();
    return;
  }

  if (empty) empty.hidden = true;
  if (foot) foot.hidden = false;

  list.innerHTML = state.cart.map(line => {
    const p = findProduct(line.id);
    if (!p) return "";
    const out = p.stock !== "in";
    const thumb = p.image
      ? `<img src="${p.image}" alt="">`
      : tileHtml(p, true);
    return `
      <li class="cart-item">
        <span class="cart-thumb">${thumb}</span>
        <div>
          <p class="cart-item-name">${productTitle(p)}</p>
          <p class="cart-item-meta">${categoryLabel(p.category)}${out ? " · " + t("outStock") : ""}</p>
          <div class="qty" style="margin-top:8px">
            <button type="button" class="qty-btn" data-dec="${p.id}" aria-label="−">−</button>
            <span>${line.qty}</span>
            <button type="button" class="qty-btn" data-inc="${p.id}" aria-label="+">+</button>
          </div>
        </div>
        <div class="cart-item-right">
          <span class="cart-item-price">${fmtPrice(p.price * line.qty)}</span>
          <button type="button" class="cart-remove" data-remove="${p.id}">${t("remove")}</button>
        </div>
      </li>`;
  }).join("");

  const total = $("#cartTotal");
  if (total) total.textContent = fmtPrice(cartTotal());
  updateCartBadge();
}

/* ---------------- checkout ---------------- */

function waLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}${text ? "?text=" + encodeURIComponent(text) : ""}`;
}

function buildOrderMessage() {
  const lines = [t("checkoutIntro"), ""];
  state.cart.forEach(line => {
    const p = findProduct(line.id);
    if (!p) return;
    lines.push(`• ${productTitle(p)} × ${line.qty} — ${fmtPrice(p.price * line.qty)}`);
  });
  lines.push("", `${t("msgTotal")} : ${fmtPrice(cartTotal())}`);
  const name = ($("#customerName")?.value || "").trim();
  const city = ($("#customerCity")?.value || "").trim();
  if (name) lines.push(`${t("msgName")} : ${name}`);
  if (city) lines.push(`${t("msgCity")} : ${city}`);
  return lines.join("\n");
}

function checkout() {
  if (!state.cart.length) return;
  const url = waLink(buildOrderMessage());
  window.open(url, "_blank", "noopener");
}

/* ---------------- quick view ---------------- */

function fillQuickView(p) {
  state.qvProduct = p;
  const out = p.stock !== "in";
  const media = $("#qvMedia");
  if (media) {
    media.innerHTML = p.image
      ? `<img src="${p.image}" alt="${productTitle(p)}">`
      : tileHtml(p);
  }
  const cat = $("#qvCat");
  if (cat) cat.textContent = (p.brand ? p.brand + " · " : "") + categoryLabel(p.category);
  const name = $("#qvName"); if (name) name.textContent = productName(p);
  const price = $("#qvPrice"); if (price) price.textContent = fmtPrice(p.price);
  const stock = $("#qvStock");
  if (stock) {
    stock.textContent = out ? t("outStock") : t("inStock");
    stock.className = "qv-stock " + (out ? "out" : "in");
  }
  const qty = $("#qvQty"); if (qty) qty.textContent = String(state.qvQty);
  const add = $("#qvAdd");
  if (add) { add.disabled = out; add.textContent = out ? t("outStock") : t("qv.add"); }
  const plus = $("#qvPlus"); if (plus) plus.disabled = out;
  const minus = $("#qvMinus"); if (minus) minus.disabled = state.qvQty <= 1;
}

function openQuickView(id) {
  const p = findProduct(id);
  if (!p) return;
  state.qvQty = 1;
  state.lastFocus = document.activeElement;
  fillQuickView(p);
  const modal = $("#quickView");
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
  $("#qvClose")?.focus();
}

function closeQuickView() {
  const modal = $("#quickView");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  state.qvProduct = null;
  if (!$("#cartDrawer").classList.contains("is-open")) document.body.classList.remove("is-locked");
  if (state.lastFocus && state.lastFocus.focus) state.lastFocus.focus();
}

/* ---------------- drawer ---------------- */

function openCart() {
  state.lastFocus = document.activeElement;
  $("#cartDrawer").classList.add("is-open");
  $("#cartDrawer").setAttribute("aria-hidden", "false");
  const scrim = $("#scrim");
  scrim.hidden = false;
  requestAnimationFrame(() => scrim.classList.add("is-open"));
  document.body.classList.add("is-locked");
  $("#cartClose")?.focus();
}

function closeCart() {
  $("#cartDrawer").classList.remove("is-open");
  $("#cartDrawer").setAttribute("aria-hidden", "true");
  const scrim = $("#scrim");
  scrim.classList.remove("is-open");
  setTimeout(() => { scrim.hidden = true; }, 300);
  if (!$("#quickView").classList.contains("is-open")) document.body.classList.remove("is-locked");
  if (state.lastFocus && state.lastFocus.focus) state.lastFocus.focus();
}

/* ---------------- toast ---------------- */

let toastTimer = null;
function toast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  requestAnimationFrame(() => el.classList.add("is-visible"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("is-visible");
    setTimeout(() => { el.hidden = true; }, 240);
  }, 2200);
}

/* ---------------- events ---------------- */

function bindEvents() {
  document.addEventListener("click", e => {
    const langBtn = e.target.closest(".lang-opt");
    if (langBtn) { setLanguage(langBtn.dataset.lang); return; }

    const sc = e.target.closest("[data-suggest-cat]");
    if (sc) {
      state.search = ""; const si = $("#searchInput"); if (si) si.value = "";
      const clr = $("#searchClear"); if (clr) clr.hidden = true;
      state.filter = sc.getAttribute("data-suggest-cat");
      renderChips(); renderProducts();
      return;
    }

    const sb = e.target.closest("[data-suggest-brand]");
    if (sb) {
      const brand = sb.getAttribute("data-suggest-brand");
      state.search = brand; state.filter = "all";
      const si = $("#searchInput"); if (si) si.value = brand;
      const clr = $("#searchClear"); if (clr) clr.hidden = false;
      renderChips(); renderProducts();
      return;
    }

    const chip = e.target.closest("[data-filter]");
    if (chip) { state.filter = chip.dataset.filter; renderChips(); renderProducts(); return; }

    const cat = e.target.closest("[data-cat]");
    if (cat) {
      state.filter = cat.dataset.cat;
      renderChips(); renderProducts();
      $("#boutique").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const add = e.target.closest("[data-add]");
    if (add) { addToCart(add.dataset.add, 1); return; }

    const qv = e.target.closest("[data-qv]");
    if (qv) { e.preventDefault(); openQuickView(qv.dataset.qv); return; }

    const inc = e.target.closest("[data-inc]");
    if (inc) { const l = state.cart.find(x => x.id === inc.dataset.inc); if (l) setQty(l.id, l.qty + 1); return; }

    const dec = e.target.closest("[data-dec]");
    if (dec) { const l = state.cart.find(x => x.id === dec.dataset.dec); if (l) setQty(l.id, l.qty - 1); return; }

    const rm = e.target.closest("[data-remove]");
    if (rm) { setQty(rm.dataset.remove, 0); return; }
  });

  $("#searchClear")?.addEventListener("click", () => {
    state.search = "";
    const s = $("#searchInput"); if (s) { s.value = ""; s.focus(); }
    $("#searchClear").hidden = true;
    renderProducts();
  });

  $("#menuToggle")?.addEventListener("click", () => $("#catNav")?.classList.toggle("is-open"));

  $$("[data-cat-link]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    state.filter = a.getAttribute("data-cat-link");
    renderChips(); renderProducts();
    $("#catNav")?.classList.remove("is-open");
    $("#boutique")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }));

  $("#waFloat")?.addEventListener("click", () => window.open(waLink(""), "_blank", "noopener"));

  $("#cartButton")?.addEventListener("click", openCart);
  $("#cartClose")?.addEventListener("click", closeCart);
  $("#scrim")?.addEventListener("click", closeCart);
  $("#checkoutBtn")?.addEventListener("click", checkout);
  $("#cartEmptyCta")?.addEventListener("click", () => { closeCart(); $("#boutique").scrollIntoView({ behavior: "smooth" }); });

  $("#qvClose")?.addEventListener("click", closeQuickView);
  $("#quickView")?.addEventListener("click", e => { if (e.target.id === "quickView") closeQuickView(); });
  $("#qvPlus")?.addEventListener("click", () => { if (state.qvQty < 99) { state.qvQty++; fillQuickView(state.qvProduct); } });
  $("#qvMinus")?.addEventListener("click", () => { if (state.qvQty > 1) { state.qvQty--; fillQuickView(state.qvProduct); } });
  $("#qvAdd")?.addEventListener("click", () => {
    if (!state.qvProduct) return;
    if (addToCart(state.qvProduct.id, state.qvQty)) closeQuickView();
  });

  $("#searchInput")?.addEventListener("input", e => {
    state.search = e.target.value;
    const clear = $("#searchClear"); if (clear) clear.hidden = !e.target.value;
    renderProducts();
  });
  $("#stockOnly")?.addEventListener("change", e => { state.stockOnly = e.target.checked; renderProducts(); });
  $("#resetFilters")?.addEventListener("click", () => {
    state.filter = "all"; state.search = ""; state.stockOnly = false;
    const s = $("#searchInput"); if (s) s.value = "";
    const so = $("#stockOnly"); if (so) so.checked = false;
    renderChips(); renderProducts();
  });

  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if ($("#quickView").classList.contains("is-open")) closeQuickView();
    else if ($("#cartDrawer").classList.contains("is-open")) closeCart();
  });
}

/* ---------------- boot ---------------- */

async function boot() {
  const urlLang = new URLSearchParams(location.search).get("lang");
  try {
    const stored = localStorage.getItem(LANG_KEY);
    state.lang = urlLang === "ar" || urlLang === "fr" ? urlLang : (stored === "ar" ? "ar" : "fr");
    if (urlLang) localStorage.setItem(LANG_KEY, state.lang);
  } catch (e) { state.lang = urlLang === "ar" ? "ar" : "fr"; }

  const res = await fetch(DATA_URL, { cache: "no-store" });
  if (!res.ok) throw new Error("catalogue " + res.status);
  state.data = await res.json();

  state.cart = loadCart();

  // drop lines whose product disappeared, and any that are now out of stock
  const before = state.cart.length;
  state.cart = state.cart.filter(l => {
    const p = findProduct(l.id);
    return p && p.stock === "in";
  });
  if (state.cart.length !== before) {
    saveCart();
    setTimeout(() => toast(t("cartCleaned")), 600);
  }

  bindEvents();
  applyLanguage();
  updateCartBadge();
}

boot().catch(err => {
  console.error(err);
  const grid = $("#productGrid");
  if (grid) grid.innerHTML = '<p class="empty-title" style="padding:40px 0">Catalogue indisponible.</p>';
});


/* ============================================================
   Extensions: brand strip, best sellers, hero side list
   ============================================================ */

Object.assign(I18N.fr, {
  "promo.ship": "Livraison offerte dès 500 DH",
  "promo.cod": "Paiement à la livraison",
  "promo.auth": "Produits de distributeurs agréés",
  "header.searchPh": "Rechercher un produit, une marque…",
  "header.help": "Conseil",
  "nav.all": "Toutes les catégories",
  "nav.all2": "Tout le catalogue",
  "nav.brands": "Marques",
  "nav.advice": "Conseils",
  "nav.delivery": "Livraison",
  "hero.kicker": "Parapharmacie en ligne · Maroc",
  "hero.title": "La parapharmacie des marques que vous connaissez, livrée chez vous.",
  "hero.lede": "Visage, corps, cheveux, bébé, solaires et compléments : des produits de parapharmacie authentiques, un conseil pharmacien, et la livraison dans toutes les villes du Maroc.",
  "hero.cta1": "Découvrir la boutique",
  "hero.cta2": "Commander sur WhatsApp",
  "hero.p1.t": "Authentique", "hero.p1.d": "Distributeurs agréés",
  "hero.p2.t": "24–72 h", "hero.p2.d": "Livraison au Maroc",
  "hero.p3.t": "À la livraison", "hero.p3.d": "Paiement à réception",
  "hero.side.kicker": "Conseil pharmacien",
  "hero.side.text": "Une routine à construire, une peau réactive, un doute sur un produit ? Écrivez-nous sur WhatsApp.",
  "hero.side.cta": "Voir les conseils",
  "hero.side.badge": "Sélection",
  "hero.side.title": "Nos meilleures ventes",
  "trust.1.t": "Produits authentiques", "trust.1.d": "Distributeurs agréés au Maroc",
  "trust.2.t": "Paiement à la livraison", "trust.2.d": "Vous payez à réception",
  "trust.3.t": "Livraison 24–72 h", "trust.3.d": "Partout au Maroc",
  "trust.4.t": "Conseil pharmacien", "trust.4.d": "Sur WhatsApp, avant de commander",
  "cats.title": "Nos catégories",
  "cats.lede": "Trouvez le soin qui correspond à votre besoin.",
  "cats.all": "Tout le catalogue →",
  "cat.visage": "Visage", "cat.corps": "Corps", "cat.cheveux": "Cheveux",
  "cat.bebe": "Bébé", "cat.complements": "Compléments", "cat.solaires": "Solaires",
  "brands.title": "Nos marques",
  "brands.lede": "Les marques de parapharmacie que l'on trouve en officine.",
  "best.title": "Meilleures ventes",
  "best.lede": "La sélection la plus demandée en parapharmacie.",
  "best.all": "Voir tout →",
  "shop.title": "Tout le catalogue",
  "advice.title": "Conseils de parapharmacie",
  "advice.lede": "Trois repères simples pour construire une routine, sans surcharge.",
  "advice.1.tag": "Routine", "advice.1.t": "Nettoyer, hydrater, protéger",
  "advice.1.d": "Trois gestes suffisent au quotidien : un nettoyant doux le matin et le soir, un soin hydratant adapté à votre peau, et une protection solaire le jour.",
  "advice.2.tag": "Solaires", "advice.2.t": "Choisir son indice",
  "advice.2.d": "Pour une exposition au Maroc, un SPF 50+ est le choix le plus courant. Renouvelez l'application toutes les deux heures et après chaque bain.",
  "advice.3.tag": "Bébé", "advice.3.t": "Une peau qui demande peu",
  "advice.3.d": "Pour la peau de bébé, privilégiez des formules sans parfum, un nettoyage à l'eau tiède et un produit de change protecteur à chaque change.",
  "advice.foot": "Ces conseils sont généraux et ne remplacent pas l'avis d'un pharmacien ou d'un médecin.",
  "delivery.title": "Livraison & retours",
  "delivery.1.t": "Délai", "delivery.1.d": "24 à 72 h selon la ville, après confirmation de la commande sur WhatsApp.",
  "delivery.2.t": "Frais", "delivery.2.d": "Livraison offerte à partir de 500 DH d'achat. En dessous, les frais sont confirmés avec vous avant l'envoi.",
  "delivery.3.t": "Paiement", "delivery.3.d": "Paiement à la livraison, en espèces, à réception du colis.",
  "delivery.4.t": "Retours", "delivery.4.d": "Un produit non ouvert peut être retourné dans les 7 jours. Écrivez-nous sur WhatsApp pour organiser le retour.",
  "delivery.note": "Conditions à confirmer avant l'ouverture de la boutique.",
  "footer.tag": "Parapharmacie & dermo-cosmétique au Maroc. Visage, corps, cheveux, bébé, solaires et compléments.",
  "footer.shop": "Boutique", "footer.help": "Aide", "footer.legal": "Informations",
  "footer.delivery": "Livraison & retours", "footer.wa": "Commander sur WhatsApp",
  "footer.mentions": "Mentions légales", "footer.cgv": "Conditions de vente",
  "footer.privacy": "Confidentialité", "footer.soon": "À compléter",
  "footer.credit": "Photos : Pexels (licence libre) — voir CREDITS.md",
  "wa.float": "Commander"
});

Object.assign(I18N.ar, {
  "promo.ship": "توصيل مجاني من 500 درهم",
  "promo.cod": "الدفع عند الاستلام",
  "promo.auth": "منتجات من موزعين معتمدين",
  "header.searchPh": "ابحث عن منتج أو علامة…",
  "header.help": "استشارة",
  "nav.all": "كل الأقسام",
  "nav.all2": "كل المنتجات",
  "nav.brands": "العلامات",
  "nav.advice": "نصائح",
  "nav.delivery": "التوصيل",
  "hero.kicker": "صيدلية أونلاين · المغرب",
  "hero.title": "مستحضرات العلامات التي تعرفها، تصلك إلى بابك.",
  "hero.lede": "للوجه والجسم والشعر والأطفال والواقي الشمسي والمكملات: منتجات أصلية، واستشارة صيدلي، وتوصيل إلى جميع مدن المغرب.",
  "hero.cta1": "تصفح المتجر",
  "hero.cta2": "اطلب عبر واتساب",
  "hero.p1.t": "أصلي", "hero.p1.d": "موزعون معتمدون",
  "hero.p2.t": "24–72 ساعة", "hero.p2.d": "توصيل داخل المغرب",
  "hero.p3.t": "عند الاستلام", "hero.p3.d": "الدفع عند التسليم",
  "hero.side.kicker": "استشارة صيدلي",
  "hero.side.text": "تريد بناء روتين، أو لديك بشرة حساسة، أو سؤال حول منتج؟ راسلنا على واتساب.",
  "hero.side.cta": "اقرأ النصائح",
  "hero.side.badge": "مختارات",
  "hero.side.title": "الأكثر مبيعاً",
  "trust.1.t": "منتجات أصلية", "trust.1.d": "من موزعين معتمدين بالمغرب",
  "trust.2.t": "الدفع عند الاستلام", "trust.2.d": "تدفع عند التوصيل",
  "trust.3.t": "توصيل 24–72 ساعة", "trust.3.d": "إلى كل المغرب",
  "trust.4.t": "استشارة صيدلي", "trust.4.d": "على واتساب قبل الطلب",
  "cats.title": "أقسامنا",
  "cats.lede": "اعثر على العناية التي تناسب حاجتك.",
  "cats.all": "كل المنتجات ←",
  "cat.visage": "الوجه", "cat.corps": "الجسم", "cat.cheveux": "الشعر",
  "cat.bebe": "الأطفال", "cat.complements": "المكملات", "cat.solaires": "الواقي الشمسي",
  "brands.title": "علاماتنا",
  "brands.lede": "علامات المستحضرات شبه الطبية الموجودة في الصيدليات.",
  "best.title": "الأكثر مبيعاً",
  "best.lede": "أكثر ما يُطلب في المستحضرات شبه الطبية.",
  "best.all": "عرض الكل ←",
  "shop.title": "كل المنتجات",
  "advice.title": "نصائح شبه طبية",
  "advice.lede": "ثلاث نقاط بسيطة لبناء روتين دون إفراط.",
  "advice.1.tag": "روتين", "advice.1.t": "نظّف، رطّب، احمِ",
  "advice.1.d": "ثلاث خطوات تكفي يومياً: غسول لطيف صباحاً ومساءً، وكريم مرطب يناسب بشرتك، وواقٍ شمسي في النهار.",
  "advice.2.tag": "الواقي الشمسي", "advice.2.t": "اختيار معامل الحماية",
  "advice.2.d": "للتعرض للشمس في المغرب، SPF 50+ هو الخيار الأكثر شيوعاً. أعد التطبيق كل ساعتين وبعد كل سباحة.",
  "advice.3.tag": "الأطفال", "advice.3.t": "بشرة تحتاج القليل",
  "advice.3.d": "لبشرة الطفل، اختر تركيبات بدون عطر، وتنظيفاً بماء فاتر، وكريماً واقياً عند كل تغيير.",
  "advice.foot": "هذه النصائح عامة ولا تعوض رأي صيدلي أو طبيب.",
  "delivery.title": "التوصيل والإرجاع",
  "delivery.1.t": "المدة", "delivery.1.d": "من 24 إلى 72 ساعة حسب المدينة، بعد تأكيد الطلب على واتساب.",
  "delivery.2.t": "الثمن", "delivery.2.d": "التوصيل مجاني من 500 درهم. ما دون ذلك، نؤكد معك تكلفة التوصيل قبل الإرسال.",
  "delivery.3.t": "الدفع", "delivery.3.d": "الدفع عند الاستلام، نقداً، عند تسلم الطلب.",
  "delivery.4.t": "الإرجاع", "delivery.4.d": "يمكن إرجاع منتج غير مفتوح خلال 7 أيام. راسلنا على واتساب لتنظيم الإرجاع.",
  "delivery.note": "الشروط تُؤكد قبل افتتاح المتجر.",
  "footer.tag": "صيدلية شبه طبية ومستحضرات تجميل بالمغرب: الوجه، الجسم، الشعر، الأطفال، الواقي الشمسي والمكملات.",
  "footer.shop": "المتجر", "footer.help": "مساعدة", "footer.legal": "معلومات",
  "footer.delivery": "التوصيل والإرجاع", "footer.wa": "اطلب عبر واتساب",
  "footer.mentions": "المعلومات القانونية", "footer.cgv": "شروط البيع",
  "footer.privacy": "الخصوصية", "footer.soon": "تُضاف لاحقاً",
  "footer.credit": "الصور: Pexels (رخصة حرة) — انظر CREDITS.md",
  "wa.float": "اطلب"
});

function renderBrands() {
  const strip = $("#brandStrip");
  if (!strip || !state.data) return;
  const names = [];
  state.data.products.forEach(p => { if (p.brand && names.indexOf(p.brand) === -1) names.push(p.brand); });
  const extra = ["Vichy", "Ducray", "Nuxe", "Mustela"];
  extra.forEach(n => { if (names.indexOf(n) === -1) names.push(n); });
  strip.innerHTML = names.slice(0, 10).map(n => `<span class="brand-chip">${n}</span>`).join("");
}

function renderBest() {
  const grid = $("#bestGrid");
  if (!grid || !state.data) return;
  const best = state.data.products.filter(p => p.bestSeller).slice(0, 4);
  grid.innerHTML = best.map(productCard).join("");
}

function renderHeroList() {
  const list = $("#heroBestList");
  if (!list || !state.data) return;
  const best = state.data.products.filter(p => p.bestSeller).slice(0, 4);
  list.innerHTML = best.map(p => `<li>
      <a href="#boutique" data-qv="${p.id}">${productName(p)}</a>
      <span>${fmtPrice(p.price)}</span>
    </li>`).join("");
}


function renderEmptySuggestions() {
  const box = $("#emptySuggest");
  if (!box || !state.data) return;
  const q = norm(state.search);
  const cats = state.data.categories;
  const suggested = cats
    .map(c => {
      const words = [norm(c.fr), norm(c.ar), ...(CAT_WORDS[c.id] || [])];
      const hit = q && words.some(w => w && (w.includes(q) || q.includes(w)));
      return { c, hit };
    })
    .sort((a, b) => (b.hit ? 1 : 0) - (a.hit ? 1 : 0))
    .slice(0, 4)
    .map(x => x.c);

  const brands = [];
  state.data.products.forEach(p => { if (p.brand && brands.indexOf(p.brand) === -1) brands.push(p.brand); });

  box.innerHTML = `
    <p class="empty-hint">${t("shop.emptyHint")}</p>
    <div class="empty-chips">
      ${suggested.map(c => `<button type="button" class="chip" data-suggest-cat="${c.id}">${state.lang === "ar" ? c.ar : c.fr}</button>`).join("")}
      ${brands.slice(0, 3).map(b => `<button type="button" class="chip" data-suggest-brand="${b}">${b}</button>`).join("")}
    </div>`;
}

Object.assign(I18N.fr, {
  "shop.empty": "Aucun produit ne correspond à cette recherche.",
  "shop.emptyHint": "Essayez une catégorie ou une marque :",
  "shop.searchAll": "Recherche dans tout le catalogue"
});
Object.assign(I18N.ar, {
  "shop.empty": "لا يوجد منتج يطابق بحثك.",
  "shop.emptyHint": "جرّب قسماً أو علامة:",
  "shop.searchAll": "البحث في كل المنتجات"
});
