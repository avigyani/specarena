const state = { category: "mobile", selected: [] }; // selected: device ids, max 3, same category

const $ = (id) => document.getElementById(id);
const fmt = (n) => "₹" + n.toLocaleString("en-IN");
const byId = (id) => DEVICES.find((d) => d.id === id);

function visibleDevices() {
  const q = $("search").value.trim().toLowerCase();
  const [lo, hi] = $("budget").value === "all" ? [0, Infinity] : $("budget").value.split("-").map(Number);
  let list = DEVICES.filter((d) =>
    d.category === state.category &&
    d.price >= lo && d.price <= hi &&
    (d.name + " " + d.brand).toLowerCase().includes(q));
  if ($("sort").value === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if ($("sort").value === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  return list;
}

function render() {
  const list = visibleDevices();
  $("empty").hidden = list.length > 0;
  $("cards").innerHTML = list.map((d) => {
    const sel = state.selected.includes(d.id);
    const specs = Object.entries(d.specs).map(([k, v]) => `<li><span>${k}:</span> ${v}</li>`).join("");
    return `<article class="card">
      <div class="brand">${d.brand}</div>
      <h3>${d.name}</h3>
      <div class="price">${fmt(d.price)}</div>
      <ul>${specs}</ul>
      <button data-id="${d.id}" class="${sel ? "selected" : ""}">${sel ? "✓ Added — tap to remove" : "Add to compare"}</button>
    </article>`;
  }).join("");
  document.querySelectorAll(".card button").forEach((b) =>
    b.addEventListener("click", () => toggleSelect(b.dataset.id)));
  renderTray();
}

function toggleSelect(id) {
  const i = state.selected.indexOf(id);
  if (i >= 0) state.selected.splice(i, 1);
  else if (state.selected.length >= 3) { alert("You can compare up to 3 devices. Remove one first."); return; }
  else state.selected.push(id);
  render();
  if (state.selected.length >= 2) renderCompare();
  else $("compare-section").hidden = true;
}

function renderTray() {
  const n = state.selected.length;
  $("tray").hidden = n === 0;
  $("tray-text").textContent = state.selected.map((id) => byId(id).name).join(" vs ");
  $("tray-compare").disabled = n < 2;
}

function renderCompare() {
  const devices = state.selected.map(byId);
  const keys = [...new Set(devices.flatMap((d) => Object.keys(d.specs)))];
  const bestRam = Math.max(...devices.map((d) => d.ram));
  const bestStorage = Math.max(...devices.map((d) => d.storage));
  const bestPrice = Math.min(...devices.map((d) => d.price));

  let html = "<thead><tr><th>Spec</th>" + devices.map((d) => `<th>${d.name}</th>`).join("") + "</tr></thead><tbody>";
  html += "<tr><th>Price</th>" + devices.map((d) =>
    `<td class="${d.price === bestPrice ? "best" : ""}">${fmt(d.price)}</td>`).join("") + "</tr>";
  for (const k of keys) {
    html += `<tr><th>${k}</th>` + devices.map((d) => {
      let cls = "";
      if (k === "RAM" && d.ram === bestRam) cls = "best";
      if (k === "Storage" && d.storage === bestStorage) cls = "best";
      return `<td class="${cls}">${d.specs[k] || "—"}</td>`;
    }).join("") + "</tr>";
  }
  html += "</tbody>";
  $("compare-table").innerHTML = html;
  $("compare-section").hidden = false;
}

document.querySelectorAll(".tab").forEach((tab) => tab.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
  tab.classList.add("active");
  state.category = tab.dataset.category;
  state.selected = []; // compare stays within one category
  $("compare-section").hidden = true;
  render();
}));
["search", "budget", "sort"].forEach((id) => $(id).addEventListener("input", render));
$("tray-clear").addEventListener("click", () => {
  state.selected = []; $("compare-section").hidden = true; render();
});
$("tray-compare").addEventListener("click", () => {
  renderCompare();
  $("compare-section").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll(".match").forEach((card) => card.addEventListener("click", () => {
  const cat = card.dataset.cat;
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.category === cat));
  state.category = cat;
  state.selected = [card.dataset.a, card.dataset.b].filter((id) => byId(id));
  render();
  if (state.selected.length >= 2) {
    renderCompare();
    $("compare-section").scrollIntoView({ behavior: "smooth" });
  }
}));

render();
