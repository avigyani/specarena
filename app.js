const state = { selected: [] }; // device ids, max 3, same category

const $ = (id) => document.getElementById(id);
const fmt = (n) => "₹" + Number(n).toLocaleString("en-IN");
const byId = (id) => DEVICES.find((d) => d.id === id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const CATS = { mobile: "Mobiles", tablet: "Tablets", laptop: "Laptops", pc: "PCs" };
const CAT_ONE = { mobile: "Mobile", tablet: "Tablet", laptop: "Laptop", pc: "PC" };
const brands = () => [...new Set(DEVICES.map((d) => d.brand))].sort((a, b) => a.localeCompare(b));

/* ---------- spec groups (GSMArena-style) ---------- */
const GROUPS = [
  ["Network", ["Technology", "SIM"]],
  ["Launch", ["Announced", "Year"]],
  ["Body", ["Dimensions", "Weight", "Build", "Water resistance"]],
  ["Display", ["Display", "Resolution", "Protection"]],
  ["Platform", ["OS", "Processor", "CPU", "GPU"]],
  ["Memory", ["Card slot", "RAM", "Storage"]],
  ["Main Camera", ["Camera", "Main camera", "Video"]],
  ["Selfie Camera", ["Selfie camera", "Selfie video"]],
  ["Sound", ["Loudspeaker", "3.5mm jack"]],
  ["Comms", ["WLAN", "Bluetooth", "Positioning", "NFC", "USB", "Ports"]],
  ["Features", ["Sensors", "Keyboard"]],
  ["Battery", ["Battery", "Charging"]],
  ["Misc", ["Brand", "Model", "Category", "Colors", "Use", "Price"]],
];
const SPEC_LABELS = { Display: "Type", Processor: "Chipset", Camera: "Modules", Battery: "Capacity", Year: "Year" };
function specValue(d, key) {
  if (key === "Brand") return d.brand;
  if (key === "Model") return d.name;
  if (key === "Category") return CAT_ONE[d.category] || d.category;
  if (key === "Price") return fmt(d.price);
  return (d.specs && d.specs[key]) || "—";
}
function groupedKeys(devices) {
  const present = new Set(devices.flatMap((d) => Object.keys(d.specs || {})));
  const known = new Set(GROUPS.flatMap(([, ks]) => ks));
  const groups = GROUPS.map(([title, keys]) => [
    title,
    keys.filter((k) => ["Brand", "Model", "Category", "Price"].includes(k) || present.has(k)),
  ]).filter(([, ks]) => ks.length);
  const extra = [...present].filter((k) => !known.has(k));
  if (extra.length) {
    const other = groups.find(([t]) => t === "Misc");
    if (other) other[1].push(...extra); else groups.push(["Misc", extra]);
  }
  return groups;
}
function numFrom(v) {
  const m = String(v ?? "").replace(/,/g, "").match(/(\d+(?:\.\d+)?)/);
  return m ? parseFloat(m[1]) : null;
}
function bestFlags(devices, key) {
  // returns array of booleans: which devices hold the better value
  let vals = null, lower = false;
  if (key === "Price") { vals = devices.map((d) => d.price); lower = true; }
  else if (key === "RAM") vals = devices.map((d) => d.ram ?? numFrom(d.specs.RAM));
  else if (key === "Storage") vals = devices.map((d) => d.storage ?? numFrom(d.specs.Storage));
  else if (key === "Battery" || key === "Camera" || key === "Year") vals = devices.map((d) => numFrom(d.specs[key]));
  if (!vals || vals.some((v) => v == null || isNaN(v))) return devices.map(() => false);
  const best = lower ? Math.min(...vals) : Math.max(...vals);
  if (vals.every((v) => v === best)) return devices.map(() => false);
  return vals.map((v) => v === best);
}

/* ---------- routing ---------- */
function parseRoute(hash) {
  const parts = String(hash || "").replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
  if (!parts.length) return { page: "home" };
  if (parts[0] === "category" && CATS[parts[1]]) return { page: "category", category: parts[1] };
  if (parts[0] === "brand" && parts[1]) return { page: "brand", brand: parts[1] };
  if (parts[0] === "device" && parts[1]) return { page: "device", id: parts[1] };
  if (parts[0] === "compare") return { page: "compare", ids: parts[1] ? parts[1].split(",").filter(Boolean) : [] };
  if (parts[0] === "reviews") return { page: "reviews" };
  if (parts[0] === "review" && parts[1]) return { page: "review", id: parts[1] };
  if (parts[0] === "about") return { page: "about" };
  if (parts[0] === "contact") return { page: "contact" };
  return { page: "home" };
}
function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }

/* ---------- cards ---------- */
function photoOf(d) { return (typeof PHOTOS !== "undefined" && d && PHOTOS[d.id]) || null; }
function photoCredit(d) {
  const ph = photoOf(d); if (!ph) return "";
  return `<p class="photo-credit">Photo: <a href="${esc(ph[1])}" target="_blank" rel="noopener">${esc(ph[3] || "Wikimedia Commons")}</a>, ${esc(ph[2])}, via Wikimedia Commons</p>`;
}
function deviceArt(d) {
  if (!d) return "";
  const ph = photoOf(d);
  if (ph) return `<span class="art art-photo"><img src="${esc(ph[0].replace("/500px-","/250px-"))}" alt="${esc(d.name)}" width="82" height="78" loading="lazy" onerror="this.parentElement.outerHTML=window.__artFallback('${esc(d.id)}')"></span>`;
  const cat = d.category || "mobile";
  const cols = ["#2b2b2b","#5b6b7a","#7a5b4f","#4f6b5b","#6b5b7a","#8a8a8a","#3a4a6b","#7a3a3a"];
  let h = 0; for (const c of String(d.id)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const col = cols[h % cols.length];
  const shape = cat === "laptop"
    ? `<rect x="16" y="20" width="88" height="56" rx="5" fill="${col}"/><rect x="22" y="26" width="76" height="44" rx="3" fill="#e8e8e8"/><path d="M8 84h104l7 11H1z" fill="#222"/>`
    : cat === "pc"
    ? `<rect x="10" y="18" width="68" height="50" rx="4" fill="#222"/><rect x="15" y="23" width="58" height="40" rx="2" fill="${col}"/><path d="M38 76h12M26 86h36" stroke="#222"/><rect x="86" y="16" width="26" height="72" rx="4" fill="${col}"/><circle cx="99" cy="30" r="3" fill="#fff"/>`
    : cat === "tablet"
    ? `<rect x="24" y="10" width="62" height="88" rx="8" fill="${col}"/><rect x="30" y="16" width="50" height="70" rx="4" fill="#e8e8e8"/><rect x="52" y="18" width="56" height="80" rx="8" fill="#222" opacity=".18"/>`
    : `<rect x="52" y="6" width="42" height="94" rx="9" fill="${col}"/><circle cx="64" cy="20" r="5" fill="#111"/><circle cx="64" cy="34" r="5" fill="#111"/><circle cx="78" cy="20" r="3" fill="#ddd"/><rect x="24" y="10" width="42" height="94" rx="9" fill="#111"/><rect x="28" y="15" width="34" height="80" rx="6" fill="${col}"/><rect x="28" y="15" width="34" height="80" rx="6" fill="url(#g${h % 3})"/><circle cx="45" cy="21" r="2" fill="#111"/>`;
  return `<span class="art art-${cat}" role="img" aria-label="${esc(d.name)}"><svg viewBox="0 0 120 108"><defs><linearGradient id="g0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient><linearGradient id="g2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>${shape}</svg></span>`;
}
window.__artFallback = (id) => { const d = byId(id); if (!d) return ""; const keep = (typeof PHOTOS !== "undefined") ? PHOTOS[id] : null; if (keep) delete PHOTOS[id]; const html = deviceArt(d); if (keep) PHOTOS[id] = keep; return html; };
function cardHtml(d) {
  const sel = state.selected.includes(d.id);
  const keys = ["Year", "Display", "Processor", "CPU", "GPU", "RAM", "Storage", "Camera", "Battery"]
    .filter((k) => d.specs && d.specs[k]).slice(0, 5);
  return `<article class="card" data-device="${esc(d.id)}">
    ${deviceArt(d)}
    <div class="card-info"><div class="brand">${esc(d.brand)}</div>
    <h3><a href="#/device/${encodeURIComponent(d.id)}">${esc(d.name)}</a></h3>
    <div class="price">${fmt(d.price)}</div>
    <ul>${keys.map((k) => `<li><span>${k}:</span> ${esc(d.specs[k])}</li>`).join("")}</ul>
    <button type="button" data-add="${esc(d.id)}" class="${sel ? "selected" : ""}">${sel ? "✓ Added" : "Add to compare"}</button></div>
  </article>`;
}
function bindCards(root) {
  root.querySelectorAll("[data-add]").forEach((b) =>
    b.addEventListener("click", (e) => { e.stopPropagation(); toggleSelect(b.dataset.add); }));
  root.querySelectorAll("[data-device]").forEach((c) =>
    c.addEventListener("click", () => go("#/device/" + encodeURIComponent(c.dataset.device))));
  root.querySelectorAll("[data-review]").forEach((c) =>
    c.addEventListener("click", () => go("#/review/" + encodeURIComponent(c.dataset.review))));
}
function toggleSelect(id) {
  const d = byId(id); if (!d) return;
  const i = state.selected.indexOf(id);
  if (i >= 0) state.selected.splice(i, 1);
  else {
    const first = state.selected.length ? byId(state.selected[0]) : null;
    if (first && first.category !== d.category) state.selected = [id];
    else if (state.selected.length >= 3) { alert("You can compare up to 3 devices. Remove one first."); return; }
    else state.selected.push(id);
  }
  renderTray();
  const route = parseRoute(location.hash);
  if (route.page === "compare") render();
  else document.querySelectorAll("[data-add]").forEach((b) => {
    const sel = state.selected.includes(b.dataset.add);
    b.classList.toggle("selected", sel);
    b.textContent = sel ? "✓ Added" : "Add to compare";
  });
}
function renderTray() {
  const n = state.selected.length;
  $("tray").hidden = n === 0;
  $("tray-text").textContent = state.selected.map((id) => byId(id)?.name).filter(Boolean).join(" vs ");
  $("tray-compare").disabled = n < 2;
}

/* ---------- controls ---------- */
function controlsHtml(showBrand) {
  return `<section class="controls">
    <input type="search" id="f-search" placeholder="Search by name or brand…" aria-label="Search devices">
    ${showBrand ? `<select id="f-brand" aria-label="Brand"><option value="">All brands</option>${brands().map((b) => `<option>${esc(b)}</option>`).join("")}</select>` : ""}
    <select id="f-budget" aria-label="Budget range">
      <option value="all">All budgets</option>
      <option value="0-20000">Under ₹20,000</option>
      <option value="20000-50000">₹20,000 – ₹50,000</option>
      <option value="50000-100000">₹50,000 – ₹1,00,000</option>
      <option value="100000-99999999">Above ₹1,00,000</option>
    </select>
    <select id="f-sort" aria-label="Sort">
      <option value="new">Sort: Newest</option>
      <option value="price-asc">Price: Low to High</option>
      <option value="price-desc">Price: High to Low</option>
      <option value="name">Name: A–Z</option>
    </select>
  </section>`;
}
function applyFilters(list) {
  const q = ($("f-search")?.value || "").trim().toLowerCase();
  const brand = $("f-brand")?.value || "";
  const [lo, hi] = ($("f-budget")?.value || "all") === "all" ? [0, Infinity] : $("f-budget").value.split("-").map(Number);
  let out = list.filter((d) => d.price >= lo && d.price <= hi && (!brand || d.brand === brand) &&
    (d.name + " " + d.brand).toLowerCase().replace(/\s+/g,"").includes(q.replace(/\s+/g,"")));
  const sort = $("f-sort")?.value || "new";
  out = [...out].sort((a, b) =>
    sort === "price-asc" ? a.price - b.price :
    sort === "price-desc" ? b.price - a.price :
    sort === "name" ? a.name.localeCompare(b.name) :
    (numFrom(b.specs.Year) || 0) - (numFrom(a.specs.Year) || 0) || b.price - a.price);
  return out;
}
function bindControls(update) {
  ["f-search", "f-brand", "f-budget", "f-sort"].forEach((id) => $(id)?.addEventListener("input", update));
  const input = $("f-search"); if (!input) return;
  input.setAttribute("autocomplete", "off");
  const wrap = document.createElement("div"); wrap.className = "search-wrap";
  input.parentElement.insertBefore(wrap, input); wrap.appendChild(input);
  const box = document.createElement("div"); box.className = "suggest"; box.hidden = true; wrap.appendChild(box);
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { box.hidden = true; return; }
    const hits = DEVICES.filter((x) => (x.brand + " " + x.name).toLowerCase().replace(/\s+/g,"").includes(q.replace(/\s+/g,""))).sort((a,b)=>(numFrom(b.specs.Year)||0)-(numFrom(a.specs.Year)||0)||b.price-a.price).slice(0, 30);
    box.innerHTML = hits.map((d) => `<button type="button" data-go="${d.id}">${esc(d.name)}</button>`).join("");
    box.hidden = !hits.length;
    box.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => go("#/device/" + b.dataset.go)));
  });
}

/* ---------- pages ---------- */
const MATCHES = [
  ["iphone-17-pro-max", "galaxy-s25-ultra", "iPhone 17 Pro Max vs Galaxy S25 Ultra"],
  ["iphone-16", "pixel-9", "iPhone 16 vs Pixel 9"],
  ["oneplus-13", "iqoo-13", "OnePlus 13 vs iQOO 13"],
  ["macbook-air-m3", "hp-pavilion-15", "MacBook Air M3 vs HP Pavilion 15"],
  ["apple-ipad-pro-13-m4", "samsung-galaxy-tab-s11-ultra", "iPad Pro 13 (M4) vs Galaxy Tab S11 Ultra"],
];
function pageHome(app) {
  const latest = [...DEVICES].sort((a, b) =>
    (numFrom(b.specs.Year) || 0) - (numFrom(a.specs.Year) || 0) || b.price - a.price).slice(0, 9);
  app.innerHTML = `
  <section class="hero"><div class="hero-inner">
    <div class="hero-text"><h1 class="sub-logo" aria-label="SpecArena"><span class="sub-top">Spec<svg class="sub-phone" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><line x1="10.5" y1="18.5" x2="13.5" y2="18.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span><span class="sub-arena">Arena</span></h1></div>
  </div></section>
  <div class="page">
    <section class="popular"><h2>Popular comparisons</h2><div class="popular-grid">
      ${MATCHES.map(([a, b, label]) => `
      <button type="button" class="match" data-match="${a},${b}">
        <span class="match-devs">${deviceArt(byId(a))}<em>VS</em>${deviceArt(byId(b))}</span><strong>${esc(label)}</strong>
      </button>`).join("")}
    </div></section>
    <section><h2 class="section-title">Latest devices</h2>
      <div class="cards">${latest.map(cardHtml).join("")}</div>
    </section>
    <section><h2 class="section-title">Latest phone reviews</h2>
      <div class="cards">${reviewPhones().slice(0, 6).map(reviewCardHtml).join("")}</div>
      <p class="review-actions"><a href="#/reviews">All phone reviews 2024–2026</a></p>
    </section>
    <section class="faq"><h2 class="section-title">FAQ</h2><details><summary>What can I compare on SpecArena?</summary><p>Mobiles, tablets, laptops and PCs — full specifications and prices, side by side.</p></details><details><summary>Are the prices exact?</summary><p>Prices are approximate launch or typical India prices. Check the seller for the current price before buying.</p></details><details><summary>How do I compare two devices?</summary><p>Open a device and tap Add to compare, or open a popular comparison on the home page.</p></details><details><summary>Where can I read phone reviews and compare specs?</summary><p>Open Reviews for 2024 to 2026 phone reviews covering display, performance, camera and battery, then compare any two phones side by side on SpecArena.</p></details><details><summary>Which phone should I buy in India?</summary><p>Shortlist phones by budget on SpecArena, read the review for each model, and compare specifications and prices side by side before buying.</p></details><details><summary>Which phone is best under ₹10,000 in India?</summary><p>For a phone under ₹10,000, look at the <a href="#/device/lava-storm-play">Lava Storm Play</a> (approx. ₹9,499, Dimensity 7050, 6 GB RAM), the <a href="#/device/infinix-hot-50-5g">Infinix Hot 50 5G</a> (approx. ₹9,999) and the <a href="#/device/samsung-galaxy-a07">Samsung Galaxy A07</a> (approx. ₹8,999). Compare their full specifications and prices side by side before buying.</p></details><details><summary>Which phone is best under ₹15,000 in India?</summary><p>Strong phones under ₹15,000 include the <a href="#/device/motorola-moto-g64">Motorola Moto G64</a> (approx. ₹14,999, Dimensity 7025, 8 GB RAM, 6,000 mAh battery), the <a href="#/device/tecno-pova-6">Tecno Pova 6</a> (approx. ₹14,999, 108 MP camera, 6,000 mAh battery) and the <a href="#/device/realme-14x">Realme 14x</a> (approx. ₹14,999).</p></details><details><summary>Which phone is best under ₹20,000 in India?</summary><p>Under ₹20,000, shortlist the <a href="#/device/iqoo-z9s">iQOO Z9s</a> (approx. ₹19,999, Dimensity 7300, 120Hz AMOLED), the <a href="#/device/cmf-phone-2-pro">CMF Phone 2 Pro</a> (approx. ₹18,999, Dimensity 7300 Pro) and the <a href="#/device/galaxy-m35">Samsung Galaxy M35</a> (approx. ₹19,999, 6,000 mAh battery).</p></details><details><summary>Which phone is best under ₹30,000 in India?</summary><p>For the best phone under ₹30,000, compare the <a href="#/device/poco-x7-pro">Poco X7 Pro</a> (approx. ₹27,999, Dimensity 8400 Ultra, 6,550 mAh battery), the <a href="#/device/poco-f6">Poco F6</a> (approx. ₹29,999, Snapdragon 8s Gen 3) and the <a href="#/device/oneplus-nord-4">OnePlus Nord 4</a> (approx. ₹29,999, Snapdragon 7+ Gen 3).</p></details><details><summary>Which is the best phone under ₹40,000 in India?</summary><p>The best phones under ₹40,000 on SpecArena include the <a href="#/device/realme-gt-7">Realme GT 7</a> (approx. ₹39,999, Dimensity 9400e, 7,000 mAh battery), the <a href="#/device/poco-f7">Poco F7</a> (approx. ₹31,999, Snapdragon 8s Gen 4, 7,550 mAh battery) and the <a href="#/device/iqoo-neo9-pro">iQOO Neo 9 Pro</a> (approx. ₹36,999, Snapdragon 8 Gen 2, 144Hz AMOLED).</p></details><details><summary>Which is the best phone under ₹50,000 in India?</summary><p>Under ₹50,000, look at the <a href="#/device/oneplus-13r">OnePlus 13R</a> (approx. ₹42,999, Snapdragon 8 Gen 3, 6,000 mAh battery), the <a href="#/device/pixel-9a">Google Pixel 9a</a> (approx. ₹49,999, Tensor G4) and the <a href="#/device/vivo-v40-pro">Vivo V40 Pro</a> (approx. ₹49,999, Dimensity 9200+).</p></details><details><summary>Which is the best phone under ₹60,000 in India?</summary><p>For a phone under ₹60,000, compare the <a href="#/device/iqoo-13">iQOO 13</a> (approx. ₹54,999, Snapdragon 8 Elite, 144Hz AMOLED, 6,000 mAh battery), the <a href="#/device/oneplus-13s">OnePlus 13s</a> (approx. ₹54,999, Snapdragon 8 Elite) and the <a href="#/device/galaxy-s25-fe">Samsung Galaxy S25 FE</a> (approx. ₹59,999).</p></details><details><summary>What are the best flagship phones of 2026?</summary><p>Based on the current listings on SpecArena, the top flagship phones to compare are the <a href="#/device/iphone-17-pro-max">Apple iPhone 17 Pro Max</a> (approx. ₹1,49,900, A19 Pro), the <a href="#/device/galaxy-s25-ultra">Samsung Galaxy S25 Ultra</a> (approx. ₹1,29,999, Snapdragon 8 Elite), the <a href="#/device/pixel-10-pro-xl">Google Pixel 10 Pro XL</a> (approx. ₹1,24,999, Tensor G5) and the <a href="#/device/xiaomi-15-ultra">Xiaomi 15 Ultra</a> (approx. ₹1,09,999).</p></details><details><summary>Which is the best performance phone of 2026?</summary><p>Based on the current listings on SpecArena, the fastest performance phones include the <a href="#/device/iphone-17-pro-max">Apple iPhone 17 Pro Max</a> with the A19 Pro chip (approx. ₹1,49,900) and Snapdragon 8 Elite phones such as the <a href="#/device/galaxy-s25-ultra">Samsung Galaxy S25 Ultra</a> (approx. ₹1,29,999) and the <a href="#/device/iqoo-13">iQOO 13</a> (approx. ₹54,999).</p></details><details><summary>Which is the best camera phone in India?</summary><p>For camera, compare the <a href="#/device/xiaomi-15-ultra">Xiaomi 15 Ultra</a> (approx. ₹1,09,999, 50+200+50+50 MP cameras), the <a href="#/device/galaxy-s25-ultra">Samsung Galaxy S25 Ultra</a> (approx. ₹1,29,999, 200 MP main camera), the <a href="#/device/pixel-10-pro">Google Pixel 10 Pro</a> (approx. ₹1,09,999, 50+48+48 MP cameras) and the <a href="#/device/iphone-17-pro-max">Apple iPhone 17 Pro Max</a> (approx. ₹1,49,900, three 48 MP cameras).</p></details><details><summary>Which phone has the best battery life in India?</summary><p>Phones with the biggest batteries on SpecArena include the <a href="#/device/poco-f7">Poco F7</a> (approx. ₹31,999, 7,550 mAh), the <a href="#/device/iqoo-z10">iQOO Z10</a> (approx. ₹21,999, 7,300 mAh) and the <a href="#/device/realme-gt-7">Realme GT 7</a> (approx. ₹39,999, 7,000 mAh).</p></details><details><summary>Which is the best gaming phone in India?</summary><p>For gaming, compare the <a href="#/device/iqoo-13">iQOO 13</a> (approx. ₹54,999, Snapdragon 8 Elite, 144Hz AMOLED, 6,000 mAh battery), the <a href="#/device/asus-rog-phone-9">ASUS ROG Phone 9</a> (approx. ₹1,09,999, Snapdragon 8 Elite) and the <a href="#/device/poco-f7">Poco F7</a> (approx. ₹31,999, Snapdragon 8s Gen 4, 7,550 mAh battery).</p></details><details><summary>Is SpecArena free to use?</summary><p>Yes. SpecArena is free and needs no account.</p></details><!-- avigyani-cross-badges --><style>
.avx-badges{font-family:Georgia,serif;text-align:center;padding:20px 12px 18px;box-sizing:border-box}
.avx-badges h2{font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8a5a2b;margin:0 0 14px;font-family:system-ui,sans-serif}
.avx-row{display:grid;grid-template-columns:repeat(2,minmax(0,150px));gap:16px 12px;justify-content:center;max-width:340px;margin:0 auto}
.avx-b{width:auto;max-width:none;min-width:0;text-align:center;text-decoration:none;color:#2b1d14}
.avx-seal{width:min(68px,32vw);aspect-ratio:1;height:auto;margin:0 auto;border-radius:50%;display:flex;align-items:center;justify-content:center;position:relative;box-shadow:0 8px 18px rgba(0,0,0,.35)}
.avx-seal:before{content:"";position:absolute;inset:4px;border-radius:50%;border:1.2px dashed rgba(255,215,130,.75)}
.avx-seal:after{content:"★ ★ ★";position:absolute;bottom:10%;font-size:6px;letter-spacing:2px;color:#ffd782}
.avx-seal svg{width:42%;height:42%;margin-bottom:12%;filter:drop-shadow(0 3px 5px rgba(0,0,0,.35))}
.avx-b b{display:block;margin-top:8px;font-size:12.5px;line-height:1.25;letter-spacing:.2px;font-weight:700}
.avx-b small{display:block;margin-top:2px;font-family:system-ui,sans-serif;font-size:8px;letter-spacing:1.4px;text-transform:uppercase;color:#8a5a2b;font-weight:700}
.avx-line{display:block;width:30px;height:2px;background:linear-gradient(90deg,transparent,#c08a4b,transparent);margin:6px auto 0}
</style><section class="avx-badges" aria-label="Our other sites"><h2>Our other sites</h2><div class="avx-row"><a class="avx-b" href="https://avigyani.com/"><span class="avx-seal" style="background:radial-gradient(circle at 32% 26%,#c08a4b,#2b1d14)"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg></span><b>Avigyani</b><small>Kannada poems</small><span class="avx-line"></span></a><a class="avx-b" href="https://avigyani.com/kannada-dictionary/"><span class="avx-seal" style="background:radial-gradient(circle at 32% 26%,#ef5350,#5f0000)"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" aria-hidden="true"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19a2 2 0 012-2h13"/></svg></span><b>Kannada Dictionary</b><small>139,991 words</small><span class="avx-line"></span></a><a class="avx-b" href="https://avigyani.com/translator/"><span class="avx-seal" style="background:radial-gradient(circle at 32% 26%,#64b5f6,#002171)"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" aria-hidden="true"><path d="M4 7h13M13 3l4 4-4 4M20 17H7M11 13l-4 4 4 4"/></svg></span><b>Avigyani Translate</b><small>Kannada · English</small><span class="avx-line"></span></a><a class="avx-b" href="https://avigyani.com/world-news-live/"><span class="avx-seal" style="background:radial-gradient(circle at 32% 26%,#e53935,#000)"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg></span><b>World News Live</b><small>Daily briefs</small><span class="avx-line"></span></a><a class="avx-b" href="https://avigyani.com/Prompt-engineering/"><span class="avx-seal" style="background:radial-gradient(circle at 32% 26%,#7e57c2,#000)"><svg viewBox="0 0 24 24" fill="#ffd54f" aria-hidden="true"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/></svg></span><b>Prompt Engineering</b><small>Free prompts</small><span class="avx-line"></span></a></div></section><!-- /avigyani-cross-badges --></section>
  </div>`;
  app.querySelectorAll("[data-match]").forEach((c) => c.addEventListener("click", () => {
    state.selected = c.dataset.match.split(",").filter((id) => byId(id));
    renderTray(); go("#/compare/" + state.selected.join(","));
  }));
  bindCards(app);
}
function pageCategory(app, category) {
  app.innerHTML = `<div class="page"><h2 class="page-title">${CATS[category]}</h2>
    ${controlsHtml(true)}<section id="grid" class="cards"></section><p id="empty" class="empty" hidden>No devices match.</p></div>`;
  const update = () => {
    const list = applyFilters(DEVICES.filter((d) => d.category === category));
    $("grid").innerHTML = list.map(cardHtml).join("");
    $("empty").hidden = list.length > 0;
    bindCards($("grid"));
  };
  bindControls(update); update();
}
function pageBrand(app, brand) {
  const all = DEVICES.filter((d) => d.brand.toLowerCase() === brand.toLowerCase());
  app.innerHTML = `<div class="page"><h2 class="page-title">${esc(all[0]?.brand || brand)}</h2>
    ${controlsHtml(false)}<div id="grid"></div><p id="empty" class="empty" hidden>No devices match.</p></div>`;
  const update = () => {
    const list = applyFilters(all);
    $("grid").innerHTML = Object.keys(CATS).map((cat) => {
      const items = list.filter((d) => d.category === cat);
      return items.length ? `<h3 class="section-title">${CATS[cat]}</h3><div class="cards">${items.map(cardHtml).join("")}</div>` : "";
    }).join("");
    $("empty").hidden = list.length > 0;
    bindCards($("grid"));
  };
  bindControls(update); update();
}
function specTable(devices, withBest) {
  const groups = groupedKeys(devices);
  let html = `<div class="table-wrap"><table class="spec-table"><thead><tr><th></th>${devices.map((d) =>
    `<th><a href="#/device/${encodeURIComponent(d.id)}">${esc(d.name)}</a><div class="price">${fmt(d.price)}</div>${isReviewPhone(d) ? `<div><a class="review-btn" href="#/review/${encodeURIComponent(d.id)}">Review</a></div>` : ""}</th>`).join("")}</tr></thead><tbody>`;
  for (const [title, keys] of groups) {
    html += `<tr class="group-row"><th colspan="${devices.length + 1}">${title}</th></tr>`;
    for (const k of keys) {
      const flags = withBest && devices.length > 1 ? bestFlags(devices, k) : devices.map(() => false);
      html += `<tr><th>${SPEC_LABELS[k] || k}</th>${devices.map((d, i) =>
        `<td class="${flags[i] ? "best" : ""}">${esc(specValue(d, k))}</td>`).join("")}</tr>`;
    }
  }
  return html + "</tbody></table></div>";
}
function pageDevice(app, id) {
  const d = byId(id);
  if (!d) { app.innerHTML = `<div class="page"><p class="empty">Device not found.</p></div>`; return; }
  const sel = state.selected.includes(d.id);
  app.innerHTML = `<div class="page">
    <p class="crumbs"><a href="#/category/${d.category}">${CATS[d.category]}</a> ›
      <a href="#/brand/${encodeURIComponent(d.brand)}">${esc(d.brand)}</a></p>
    <div class="device-head"><div><div class="brand">${esc(d.brand)}</div>
      <h2 class="page-title">${esc(d.name)}</h2><div class="price big">${fmt(d.price)}</div></div>
      <button type="button" data-add="${esc(d.id)}" class="add-btn ${sel ? "selected" : ""}">${sel ? "✓ Added" : "Add to compare"}</button>
    </div>
    ${photoOf(d) ? `<div class="device-photo">${deviceArt(d)}${photoCredit(d)}</div>` : ""}
    ${isReviewPhone(d) ? `<p class="review-actions"><a href="#/review/${encodeURIComponent(d.id)}">Read the ${esc(d.name)} review</a></p>` : ""}
    ${specTable([d], false)}
  </div>`;
  bindCards(app);
}

/* ---------- phone reviews (2024-2026, spec-based) ---------- */
const reviewYear = (d) => numFrom(d.specs && d.specs.Year) || 0;
const isReviewPhone = (d) => d && d.category === "mobile" && reviewYear(d) >= 2024 && reviewYear(d) <= 2026;
const reviewPhones = () => DEVICES.filter(isReviewPhone)
  .sort((a, b) => reviewYear(b) - reviewYear(a) || b.price - a.price);
function seedOf(id) { let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
const pick = (arr, seed, salt) => arr[(seed + salt * 7) % arr.length];
function priceTier(price) {
  if (price < 15000) return "budget";
  if (price < 25000) return "value";
  if (price < 40000) return "mid-range";
  if (price < 60000) return "upper mid-range";
  if (price < 90000) return "premium";
  return "flagship";
}
function reviewText(d) {
  const sp = d.specs || {}, seed = seedOf(d.id), tier = priceTier(d.price), year = reviewYear(d);
  const name = d.name, short = name.replace(d.brand + " ", "");
  const disp = sp.Display || "", proc = sp.Processor || sp.CPU || "", ram = sp.RAM || "",
        storage = sp.Storage || "", cam = sp.Camera || sp["Main camera"] || "",
        batt = sp.Battery || "", charge = sp.Charging || "", build = sp.Build || "",
        os = sp.OS || "", selfie = sp["Selfie camera"] || "", weight = sp.Weight || "";
  const hz = (disp.match(/(\d+)\s*Hz/i) || [])[1];
  const battNum = numFrom(batt), camCount = cam ? cam.split("+").length : 0;
  const intro = pick([
    `The ${name} is ${d.brand}'s ${year} ${tier} phone, priced around ${fmt(d.price)} in India. On paper it leans on ${proc ? "the " + proc : "its hardware"}${disp ? " and a " + disp + " screen" : ""} to make its case, so the real question is how that spec sheet holds up against rivals at the same money.`,
    `At roughly ${fmt(d.price)}, the ${name} sits in the ${tier} bracket where buyers compare every detail. ${d.brand} launched it in ${year}${proc ? " with the " + proc + " at its core" : ""}, and this review walks through the display, performance, cameras and battery so you can judge the value for yourself.`,
    `If you are shortlisting a ${tier} smartphone in India, the ${year} ${name} will likely cross your screen. It costs about ${fmt(d.price)}${cam ? " and leads with a " + cam + " camera setup" : ""} — here is a closer, spec-by-spec look at what that buys you.`,
    `${d.brand}'s ${short} arrived in ${year} as a ${tier} offering around ${fmt(d.price)}. Rather than headline claims, this review sticks to the numbers that matter day to day: screen, chipset, cameras, battery life hardware and charging.`,
    `The ${name} (${year}) is aimed at buyers who want ${tier === "flagship" || tier === "premium" ? "top-end hardware without compromise" : "the most phone for their budget"}, at an India price near ${fmt(d.price)}. Below, we break down where the specification looks strong and where a rival might tempt you instead.`,
    `Shopping for a new phone around ${fmt(d.price)}? The ${name} is ${d.brand}'s ${year} answer in the ${tier} segment${batt ? ", packing a " + batt + " battery" : ""}. This review examines its display, performance, photography hardware and endurance on the strength of its full specifications.`,
  ], seed, 1);
  const design = (build || weight) ? pick([
    `Build-wise, ${d.brand} lists ${build || "a conventional slab design"}${weight ? ", and the phone weighs " + weight : ""}. ${/titanium/i.test(build) ? "Titanium keeps the premium feel while trimming grams compared with steel." : /glass/i.test(build) ? "Glass on the back looks the part, though a case is still a sensible idea." : "It is a practical approach for the price."}`,
    `In hand, expect ${build ? build.charAt(0).toLowerCase() + build.slice(1) : /fold/i.test(disp) ? "a foldable design" : "a familiar candy-bar shape"}${weight ? " at " + weight : ""}. ${numFrom(weight) && numFrom(weight) >= 210 ? "That is on the heavier side, something to keep in mind for long one-handed use." : numFrom(weight) && numFrom(weight) <= 180 ? "That keeps it comparatively light for a modern smartphone." : "Weight sits in the usual range for this class."}`,
  ], seed, 2) : "";
  const display = disp ? pick([
    `The display is ${/^[aeiou8]/i.test(disp) ? "an" : "a"} ${disp} panel${sp.Resolution ? " at " + sp.Resolution : ""}. ${hz && +hz >= 120 ? "A " + hz + "Hz refresh rate should make scrolling and animations feel noticeably smoother than a standard 60Hz screen." : hz ? "Refresh rate tops out at " + hz + "Hz, fine for everyday use even if rivals push higher." : ""} ${/oled|amoled/i.test(disp) ? "OLED technology also brings deep blacks and strong contrast for video." : /lcd|ips/i.test(disp) ? "LCD keeps costs down, though blacks will not match an OLED rival." : ""}`,
    `Up front sits a ${disp} screen${sp.Resolution ? " (" + sp.Resolution + ")" : ""}. ${numFrom(disp) >= 6.7 ? "That is a big canvas for films, games and split-screen multitasking." : numFrom(disp) <= 6.2 ? "The more compact size should suit buyers who find today's giant phones unwieldy." : "Size is right in the mainstream sweet spot."} ${hz && +hz >= 120 ? "The " + hz + "Hz refresh rate is a welcome touch at this price." : ""}`,
    `For the screen, ${d.brand} has gone with ${disp}${sp.Protection ? ", protected by " + sp.Protection : ""}. ${/oled|amoled/i.test(disp) ? "Expect punchy colours and true blacks from the OLED panel." : ""} ${hz && +hz >= 144 ? "A " + hz + "Hz refresh rate will appeal to gamers who notice frame-rate differences." : ""}`,
  ], seed, 3) : "";
  const performance = (proc || ram) ? pick([
    `Performance comes from ${proc ? "the " + proc : "its chipset"}${ram ? ", paired with " + ram + " of RAM" : ""}${storage ? " and " + storage + " of storage" : ""}. ${numFrom(ram) >= 12 ? "That memory headroom should keep heavy multitasking and demanding games comfortable on paper." : numFrom(ram) >= 8 ? "That is a healthy amount of memory for apps, browsing and casual gaming alike." : "Everyday apps should be fine, though heavy multitaskers may want more RAM."} ${os ? "Software is " + os + "." : ""}`,
    `Under the hood, the ${short} runs ${proc ? "on the " + proc : "its listed chipset"}${ram ? " with " + ram + " RAM" : ""}${storage ? " and " + storage + " storage" : ""}. ${/snapdragon 8|dimensity 9|a1[7-9]|tensor/i.test(proc) ? "That is flagship-grade silicon, so raw speed is unlikely to be the weak point." : /snapdragon 7|dimensity 8|exynos 1[45]/i.test(proc) ? "It is a capable upper-mid-range chip on paper, balanced for speed and efficiency." : "Judged by the spec sheet, it targets smooth everyday performance rather than benchmark bragging."} ${os ? "It ships with " + os + "." : ""}`,
    `The chipset story: ${proc || "see full specs"}${ram ? ", " + ram + " of RAM" : ""}${storage ? ", " + storage + " of internal storage" : ""}${sp["Card slot"] && !/^no/i.test(sp["Card slot"]) ? ", plus expandable storage via " + sp["Card slot"] : ""}. ${os ? os + " runs the show." : ""} As always, compare this combination against rivals in the same budget before deciding.`,
  ], seed, 4) : "";
  const camera = cam ? pick([
    `Photography hardware reads ${cam}${selfie ? ", with a " + selfie + " selfie camera up front" : ""}. ${camCount >= 3 ? "A triple-camera array gives flexibility across wide, ultra-wide and zoom shots, at least on the spec sheet." : camCount === 2 ? "The dual-camera setup covers the basics; check whether an ultra-wide or telephoto matters more to you." : "A single rear camera keeps things simple — judge it on that main sensor rather than lens count."} ${sp.Video ? "Video recording goes up to " + sp.Video + "." : ""}`,
    `On the camera side, you get ${cam}${selfie ? " and a " + selfie + " front camera for selfies and video calls" : ""}. Megapixels alone never tell the whole story, so treat the numbers as a starting point and compare sensor details with competing phones. ${sp.Video ? "Video tops out at " + sp.Video + "." : ""}`,
    `The rear camera system is listed as ${cam}. ${/200\s*mp/i.test(cam) ? "That 200MP main sensor is the headline, promising plenty of detail to crop into." : /50\s*mp/i.test(cam) ? "A 50MP-class main camera is the current sweet spot in this segment." : ""} ${selfie ? "Selfies are handled by a " + selfie + " camera." : ""}`,
  ], seed, 5) : "";
  const battery = batt ? pick([
    `Battery capacity is ${batt}${charge ? ", with charging listed as " + charge : ""}. ${battNum >= 5500 ? "That is a generously sized cell, the kind that should comfortably see heavy users through a long day." : battNum >= 4800 ? "Capacity is around the modern norm, so a full day of typical use is a reasonable expectation." : "The cell is smaller than many rivals, so charging speed and efficiency matter more here."}`,
    `Keeping the lights on is a ${batt} battery${charge ? "; charging support is " + charge : ""}. ${/wireless|magsafe|qi/i.test(charge) ? "Wireless charging adds convenience that is still not guaranteed at this price." : ""} ${numFrom(charge) >= 80 ? "Fast wired charging should mean short top-ups go a long way." : ""}`,
    `Endurance hardware: ${batt}${charge ? " with " + charge : ""}. ${battNum >= 6000 ? "Few phones carry a battery this large, making endurance a genuine selling point." : "Compare this capacity and charging speed against similarly priced phones, as both vary widely in this segment."}`,
  ], seed, 6) : "";
  const verdict = pick([
    `Verdict: at around ${fmt(d.price)}, the ${name} makes its strongest case ${tier === "flagship" || tier === "premium" ? "as a no-compromise flagship alternative" : "for value-conscious buyers"}${disp ? " who care about the " + disp + " display" : ""}${batt ? " and " + batt + " battery" : ""}. Before you buy, compare its full specifications side by side with the closest rivals on SpecArena — small differences in camera, charging or software support often decide the better deal.`,
    `Should you buy the ${short}? On specifications alone, it is a ${tier} phone that ${cam ? "puts real weight behind its " + cam + " cameras" : "covers the essentials"}${proc ? " and the " + proc : ""}. If those priorities match yours and the ${fmt(d.price)} price fits, it deserves a place on your shortlist; use the compare tool to check it against two alternatives first.`,
    `In short, the ${name} is ${d.brand}'s ${year} ${tier} contender at roughly ${fmt(d.price)}. Its spec sheet ${battNum >= 5500 ? "stands out for battery capacity" : hz && +hz >= 120 ? "stands out for the high-refresh display" : camCount >= 3 ? "stands out for camera versatility" : "is balanced rather than extreme in any one area"}. Read the full specifications, then compare prices and specs with rival phones before spending.`,
    `Our take: the ${short} suits buyers who want ${tier === "budget" || tier === "value" ? "dependable everyday performance without overspending" : tier === "flagship" ? "the best hardware " + d.brand + " offers" : "a balanced mix of display, camera and battery"}. At about ${fmt(d.price)} it faces stiff competition, so a side-by-side comparison on SpecArena is the smartest next step.`,
  ], seed, 7);
  return { intro, sections: [["Design and build", design], ["Display", display],
    ["Performance and software", performance], ["Camera", camera], ["Battery and charging", battery],
    ["Verdict: should you buy it?", verdict]].filter(([, t]) => t) };
}
function reviewCardHtml(d) {
  const r = reviewText(d);
  return `<article class="card review-card" data-review="${esc(d.id)}">
    <div class="brand">${esc(d.brand)} · ${reviewYear(d)}</div>
    <h3><a href="#/review/${encodeURIComponent(d.id)}">${esc(d.name)} Review</a></h3>
    <div class="price">${fmt(d.price)}</div>
    <p>${esc(r.intro)}</p>
    <a class="review-link" href="#/review/${encodeURIComponent(d.id)}">Read review</a>
  </article>`;
}
function pageReviews(app) {
  const all = reviewPhones();
  app.innerHTML = `<div class="page"><h2 class="page-title">Phone Reviews 2024–2026</h2>
    <section class="controls"><input type="search" id="r-search" autocomplete="off"
      placeholder="Search reviews by phone or brand…" aria-label="Search reviews"></section>
    <section id="r-grid" class="cards"></section>
    <p id="r-empty" class="empty" hidden>No reviews match.</p></div>`;
  const update = () => {
    const q = ($("r-search").value || "").trim().toLowerCase();
    const list = all.filter((d) => (d.brand + " " + d.name).toLowerCase().replace(/\s+/g,"").includes(q.replace(/\s+/g,"")));
    $("r-grid").innerHTML = list.map(reviewCardHtml).join("");
    bindCards($("r-grid"));
    $("r-empty").hidden = list.length > 0;
  };
  $("r-search").addEventListener("input", update); update();
}
function pageReview(app, id) {
  const d = byId(id);
  if (!isReviewPhone(d)) { app.innerHTML = `<div class="page"><p class="empty">Review not found.</p></div>`; return; }
  const r = reviewText(d);
  const related = reviewPhones().filter((x) => x.brand === d.brand && x.id !== d.id).slice(0, 3);
  app.innerHTML = `<div class="page review-page">
    <p class="crumbs"><a href="#/reviews">Reviews</a> › <a href="#/brand/${encodeURIComponent(d.brand)}">${esc(d.brand)}</a></p>
    <h2 class="page-title">${esc(d.name)} Review</h2>
    <div class="price big">${fmt(d.price)}</div>
    <p>${esc(r.intro)}</p>
    ${r.sections.map(([h, t]) => `<h3>${h}</h3><p>${esc(t)}</p>`).join("")}
    <p class="review-actions"><a href="#/device/${encodeURIComponent(d.id)}">Full specifications</a>
      · <a href="#/compare/${encodeURIComponent(d.id)}">Compare ${esc(d.name)}</a>
      · <a href="#/reviews">All phone reviews</a></p>
    ${related.length ? `<h3>More ${esc(d.brand)} reviews</h3><div class="cards">${related.map(reviewCardHtml).join("")}</div>` : ""}
  </div>`;
  bindCards(app);
}

function pageAbout(app) {
  app.innerHTML = `<div class="page"><h2 class="page-title">About SpecArena</h2>
    <p>SpecArena helps you compare mobiles, tablets, laptops and PCs side by side — full specifications, camera, battery and approximate India prices — and read phone reviews before you buy.</p>
    <p>SpecArena is part of <a href="https://avigyani.com/">avigyani.com</a> and is free to use, with no account needed.</p>
    <p class="review-actions"><a href="#/compare">Compare devices</a> · <a href="#/reviews">Phone reviews</a></p></div>`;
}
function pageContact(app) {
  app.innerHTML = `<div class="page"><h2 class="page-title">Contact</h2>
    <p>Email: <a href="mailto:nizampj23@gmail.com">nizampj23@gmail.com</a></p>
    <p>More from us: <a href="https://avigyani.com/">avigyani.com</a></p></div>`;
}
function pageCompare(app, ids) {
  if (ids.length) state.selected = ids.filter((id) => byId(id)).slice(0, 3);
  const devices = state.selected.map(byId).filter(Boolean);
  app.innerHTML = `<div class="page"><h2 class="page-title">Compare</h2>
    <section class="pickers">
      ${[0, 1, 2].map((i) => `<div class="picker">
        <input type="search" autocomplete="off" data-slot="${i}" placeholder="Device ${i + 1}…" value="${esc(devices[i]?.name || "")}" aria-label="Device ${i + 1}">
        ${devices[i] ? `<button type="button" data-remove="${i}" aria-label="Remove">✕</button>` : ""}
      </div>`).join("")}
    </section>
    <div id="compare-out">${devices.length >= 2 ? specTable(devices, true) :
      devices.length === 1 ? specTable(devices, false) : ""}</div>
  </div>`;
  renderTray();
  app.querySelectorAll("[data-slot]").forEach((input) => {
    const box = document.createElement("div"); box.className = "suggest"; box.hidden = true;
    input.parentElement.appendChild(box);
    const pick = (d) => { const next = [...state.selected]; next[Number(input.dataset.slot)] = d.id;
      state.selected = [...new Set(next.filter(Boolean))].slice(0, 3);
      go("#/compare/" + state.selected.join(",")); };
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { box.hidden = true; return; }
      const hits = DEVICES.filter((x) => (x.brand + " " + x.name).toLowerCase().replace(/\s+/g,"").includes(q.replace(/\s+/g,""))).sort((a,b)=>(numFrom(b.specs.Year)||0)-(numFrom(a.specs.Year)||0)||b.price-a.price).slice(0, 30);
      box.innerHTML = hits.map((d) => `<button type="button" data-pick="${d.id}">${esc(d.name)}</button>`).join("");
      box.hidden = !hits.length;
      box.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => pick(byId(b.dataset.pick))));
    });
    input.addEventListener("change", () => {
      const d = DEVICES.find((x) => x.name.toLowerCase() === input.value.trim().toLowerCase());
      if (d) pick(d);
    });
  });
  app.querySelectorAll("[data-remove]").forEach((b) => b.addEventListener("click", () => {
    state.selected.splice(Number(b.dataset.remove), 1);
    go(state.selected.length ? "#/compare/" + state.selected.join(",") : "#/compare");
  }));
}

/* ---------- navbar ---------- */
function buildNavbar() {
  $("brands-menu").innerHTML = brands().map((b) =>
    `<a role="menuitem" href="#/brand/${encodeURIComponent(b)}">${esc(b)}</a>`).join("");
  [["brands-dropdown", "brands-btn", "brands-menu"], ["more-dropdown", "more-btn", "more-menu"]].forEach(([ddId, btnId, menuId]) => {
    const dd = $(ddId), btn = $(btnId);
    if (!dd || !btn) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = dd.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (e) => {
      if (!dd.contains(e.target)) { dd.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    });
    $(menuId)?.addEventListener("click", () => dd.classList.remove("open"));
  });
}

/* ---------- render ---------- */
function render() {
  const route = parseRoute(location.hash);
  const app = $("app");
  document.querySelectorAll(".nav-links > a").forEach((a) =>
    a.classList.toggle("active", (route.page === "home" && a.getAttribute("href") === "#/") || a.getAttribute("href") === location.hash ||
      (route.page === "category" && a.getAttribute("href") === "#/category/" + route.category) ||
      (route.page === "compare" && a.getAttribute("href") === "#/compare") ||
      ((route.page === "reviews" || route.page === "review") && a.getAttribute("href") === "#/reviews")));
  if (route.page === "category") pageCategory(app, route.category);
  else if (route.page === "brand") pageBrand(app, route.brand);
  else if (route.page === "device") pageDevice(app, route.id);
  else if (route.page === "compare") pageCompare(app, route.ids);
  else if (route.page === "reviews") pageReviews(app);
  else if (route.page === "review") pageReview(app, route.id);
  else if (route.page === "about") pageAbout(app);
  else if (route.page === "contact") pageContact(app);
  else pageHome(app);
  renderTray();
  window.scrollTo(0, 0);
}

if (typeof document !== "undefined" && document.getElementById("app")) {
  buildNavbar();
  $("tray-clear").addEventListener("click", () => { state.selected = []; render(); });
  $("tray-compare").addEventListener("click", () => go("#/compare/" + state.selected.join(",")));
  window.addEventListener("hashchange", render);
  render();
}
if (typeof module !== "undefined") module.exports = { parseRoute, groupedKeys, bestFlags, specValue, reviewPhones, reviewText, isReviewPhone };
