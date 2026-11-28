/* إعدادات المتجر: ضع روابط حساباتك الحقيقية قبل نشر الموقع */
const STORE_CONFIG = {
  whatsapp: "212660630833", // رقمك بصيغة دولية: 2126XXXXXXXX بدون + أو مسافات
  facebook: "https://www.facebook.com/share/1H2DhcWx1Y/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/golden90802?lqvp=Nm85bHg0bW0wZjI3&utm_source=qr",
  tiktok: "https://www.tiktok.com/"
};

const sectionOrder = ["accessories", "makeup", "perfumes", "hygiene", "offers"];
const sectionContainer = document.getElementById("productSections");

function whatsappLink(productName) {
  const message = `السلام عليكم، أريد الاستفسار عن: ${productName}`;
  return `https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
}

function renderProduct(product, sectionTitle) { 
  const image = product.image;
  ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
  : `<span>${window.STORE_SECTIONS[sectionTitle]?.icon || "✧"}</span>`;
  const productName = `${product.name} - ${sectionTitle}`;
  return `
    <article class="product-card">
      <div class="product-image">${image}</div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description || ""}</p>
        <div class="product-bottom">
          <span class="price">${product.price || "السعر عند الطلب"}</span>
          <a class="order-button" href="${whatsappLink(productName)}" target="_blank" rel="noopener">اطلبي الآن</a>
        </div>
      </div>
    </article>`;
}

function renderSections() {
  sectionOrder.forEach((key) => {
    const section = window.STORE_SECTIONS[key];
    if (!section) return;
    const cards = (section.products || []).map((p) => renderProduct(p, section.title)).join("");
    sectionContainer.insertAdjacentHTML("beforeend", `
      <section class="product-section" id="${key}">
        <div class="product-head">
          <div><p class="eyebrow">L'ÉLÉGANCE COLLECTION</p><h2>${section.title}</h2></div>
          <p>${section.subtitle || ""}</p>
        </div>
        <div class="product-grid">${cards || '<p class="empty-note">ستضاف المنتجات قريباً.</p>'}</div>
      </section>`);
  });
}

function setupSocialLinks() {
  const links = [
    { name: "Facebook", label: "تابعينا على Facebook", url: STORE_CONFIG.facebook, icon: "f", className: "facebook" },
    { name: "Instagram", label: "تابعينا على Instagram", url: STORE_CONFIG.instagram, icon: "◎", className: "instagram" },
    { name: "TikTok", label: "تابعينا على TikTok", url: STORE_CONFIG.tiktok, icon: "♪", className: "tiktok" },
    { name: "WhatsApp", label: "تواصلي معنا عبر WhatsApp", url: whatsappLink("طلب أو استفسار عام"), icon: "◔", className: "whatsapp" }
  ];

  document.getElementById("socialLinks").innerHTML = links.map(({ name, label, url, icon, className }) =>
    `<a class="social-link ${className}" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${label}" title="${label}">
      <span class="social-icon" aria-hidden="true">${icon}</span><span>${name}</span>
    </a>`).join("");

  document.getElementById("mainWhatsapp").href = whatsappLink("طلب أو استفسار عام");
}

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("mainNav").classList.remove("open");
}));

renderSections();
setupSocialLinks();
