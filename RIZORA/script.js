/* ============================================
   RIZORA — Pricelist data
   Edit WHATSAPP_NUMBER and PRODUCTS below to update
   the whole site. No other file needs to change.
   ============================================ */

const WHATSAPP_NUMBER = "6281234567890"; // format: kode negara + nomor, tanpa "+" atau "0" di depan

const TRUST_BADGES = [
  "Aktif dalam 5 menit",
  "Garansi selama masa aktif",
  "Fast response admin",
];

const PRODUCTS = [
  {
    name: "Netflix 1P 1U",
    desc: "1 Profil · 1 Pengguna",
    plans: [
      { label: "Netflix 1 hari", price: 7000 },
      { label: "Netflix 3 hari", price: 14000 },
      { label: "Netflix 7 hari", price: 20000 },
      { label: "Netflix 1 bulan", price: 38000 },
      { label: "Netflix 3 bulan", price: 106000 },
    ],
  },
  {
    name: "Netflix 1P 2U",
    desc: "1 Profil · 2 Pengguna (sharing)",
    plans: [
      { label: "Netflix 1 hari", price: 5000 },
      { label: "Netflix 3 hari", price: 11000 },
      { label: "Netflix 7 hari", price: 16000 },
      { label: "Netflix 1 bulan", price: 27000 },
      { label: "Netflix 3 bulan", price: 67000 },
    ],
  },
];

/* ============================================
   Helpers
   ============================================ */
function formatRupiah(n) {
  return "Rp " + n.toLocaleString("id-ID");
}

function waLink(productName, planLabel, price) {
  const msg = `Halo Rizora, saya mau pesan ${productName} - ${planLabel} (${formatRupiah(price)}). Apakah masih tersedia?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

/* ============================================
   Render: hero trust strip
   ============================================ */
function renderBadges() {
  const el = document.getElementById("tickerStrip");
  el.innerHTML = TRUST_BADGES.map(
    (b) => `<span class="badge">${b}</span>`,
  ).join("");
}

/* ============================================
   Render: catalog
   ============================================ */
function renderCatalog() {
  const root = document.getElementById("catalog");

  root.innerHTML = PRODUCTS.map((product, i) => {
    const flip = i % 2 === 1 ? " product--flip" : "";
    const rows = product.plans
      .map(
        (plan) => `
      <div class="plan-row" data-href="${waLink(product.name, plan.label, plan.price)}">
        <span class="plan-row__label">${plan.label}</span>
        <span class="plan-row__right">
          <span class="plan-row__price">${formatRupiah(plan.price)}</span>
          <a class="btn btn--row" href="${waLink(product.name, plan.label, plan.price)}" target="_blank" rel="noopener">Pesan</a>
        </span>
      </div>
    `,
      )
      .join("");

    return `
      <article class="product${flip}">
        <div class="product__bar"></div>
        <div class="product__body">
          <div class="product__head">
            <h2 class="product__name">${product.name}</h2>
            <p class="product__desc">${product.desc}</p>
          </div>
          <div class="product__rule"></div>
          <div class="plans">${rows}</div>
        </div>
      </article>
    `;
  }).join("");

  // on small screens the per-row button is hidden; tap the whole row instead
  root.querySelectorAll(".plan-row").forEach((row) => {
    row.addEventListener("click", (e) => {
      if (window.innerWidth > 640) return; // desktop uses the visible button
      if (e.target.closest("a")) return;
      window.open(row.dataset.href, "_blank", "noopener");
    });
  });
}

/* ============================================
   Init
   ============================================ */
document.addEventListener("DOMContentLoaded", () => {
  renderBadges();
  renderCatalog();
});
