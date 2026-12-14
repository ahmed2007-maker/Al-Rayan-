// ================== الإعدادات ==================
const PHONE_NUMBER = "01201210976";
const WHATSAPP_INTL = "201201210976";
const METRO_MAP_URL = "https://www.google.com/maps/search/?api=1&query=Metro+Maadi+Station+Cairo";

// ================== التصنيفات ==================
const categories = [
    { key: "All", label: "الكل" },
    { key: "HDF", label: "HDF" },
    { key: "SPC", label: "SPC" },
    { key: "Outdoor", label: "أرضيات خارجية" },
    { key: "Wall", label: "تجليد حوائط WPC" },
    { key: "Skirting", label: "وزرات Skirting" }
];

// ================== الألوان ==================
const colors = [
    { key: "all", label: "الكل", hex: "transparent" },
    { key: "light", label: "فاتح", hex: "#E8DCCB" },
    { key: "beige", label: "بيج", hex: "#DCC8B5" },
    { key: "brown", label: "بني", hex: "#947655" },
    { key: "gray", label: "رمادي", hex: "#A9A9A9" },
    { key: "dark", label: "داكن", hex: "#4A3B2F" },
    { key: "pattern", label: "شيفرون", hex: "#C8A27C" }
];

// ================== المنتجات (من الصور المرفقة) ==================
const products = [
    // HDF
    { id: 1, code: "2025", name: "HDF كود 2025", category: "HDF", color: "dark", material: "HDF 8mm Class 32 – صناعة سويسرا", image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600", description: "Code 2025 | Thickness 8mm | Class 32 | Made in Switzerland", options: ["ضد الخدش", "ضمان 10 سنوات"] },
    { id: 2, code: "1113", name: "HDF كود 1113", category: "HDF", color: "gray", material: "HDF 8mm Class 32", image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600", description: "رمادي عتيق | 8mm | Class 32", options: ["ضد الخدش", "سهل التركيب"] },
    { id: 3, code: "108", name: "HDF كود 108", category: "HDF", color: "brown", material: "HDF 8mm Class 32 – صناعة تركيا", image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=600", description: "Code 108 | 8mm | Class 32 | Made in Turkey", options: ["ضد الخدش"] },
    { id: 4, code: "103", name: "HDF كود 103", category: "HDF", color: "light", material: "HDF 8mm Class 32 – صناعة تركيا", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600", description: "Code 103 | 8mm | Class 32 | Made in Turkey", options: ["ضد الخدش"] },
    { id: 5, code: "335", name: "HDF كود 335", category: "HDF", color: "beige", material: "HDF 8mm Class 32 – صناعة تركيا", image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600", description: "Code 335 | 8mm | Class 32 | Made in Turkey", options: ["ضد الخدش", "سهل التركيب"] },
    { id: 6, code: "225", name: "HDF كود 225 (شيفرون)", category: "HDF", color: "pattern", material: "HDF 8mm Class 32 – صناعة تركيا", image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600", description: "Code 225 | شيفرون | 8mm | Made in Turkey", options: ["ضد الخدش"] },
    { id: 7, code: "223", name: "HDF كود 223 (شيفرون)", category: "HDF", color: "gray", material: "HDF 8mm Class 32", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600", description: "Code 223 | شيفرون رمادي | 8mm", options: ["ضد الخدش"] },
    { id: 8, code: "215", name: "HDF كود 215 (شيفرون)", category: "HDF", color: "pattern", material: "HDF 8mm Class 32 – صناعة تركيا", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600", description: "Code 215 | شيفرون | 8mm | Made in Turkey", options: ["ضد الخدش"] },

    // SPC
    { id: 9, code: "601", name: "SPC كود 601", category: "SPC", color: "light", material: "SPC مقاوم للماء", image: "https://images.unsplash.com/photo-1595514535215-6e4c1c2a2f8b?w=600", description: "SPC 601 | مقاوم للماء 100% | مناسب للمطابخ والحمامات", options: ["مقاوم للماء", "سهل التركيب"] },
    { id: 10, code: "SPC-TR", name: "SPC تركي", category: "SPC", color: "beige", material: "SPC صناعة تركيا", image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=600", description: "SPC تركي | مقاوم للماء | جودة عالية", options: ["مقاوم للماء", "ضد الخدش"] },

    // Outdoor
    { id: 11, code: "OUT-1", name: "بلاط خارجي للحدائق والمداخل", category: "Outdoor", color: "brown", material: "أرضيات خارجية", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600", description: "بلاط خارجي عملي وفخم للحدائق والمداخل", options: ["مقاوم للشمس", "مقاوم للماء"] },
    { id: 12, code: "OUT-2", name: "أرضيات خارجية تصميم عصري", category: "Outdoor", color: "pattern", material: "أرضيات خارجية", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600", description: "تصميم عصري للمسابح والبلاكات", options: ["مقاوم للعوامل الجوية"] },

    // Wall
    { id: 13, code: "027", name: "تجليد حوائط WPC كود 027", category: "Wall", color: "brown", material: "WPC 160×290×20 مم – صناعة الصين", image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600", description: "أبعاد 160×290×20 مم | WPC | Made in China", options: ["سهل التركيب"] },
    { id: 14, code: "015", name: "تجليد حوائط WPC كود 015", category: "Wall", color: "gray", material: "WPC 160×290×20 مم", image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600", description: "تجليد حوائط WPC 015", options: ["سهل التركيب"] },
    { id: 15, code: "013", name: "تجليد حوائط WPC كود 013", category: "Wall", color: "dark", material: "WPC 160×290×20 مم", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600", description: "تجليد حوائط WPC 013", options: ["سهل التركيب"] },
    { id: 16, code: "018", name: "تجليد حوائط WPC كود 018", category: "Wall", color: "gray", material: "WPC 160×290×20 مم", image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=600", description: "تجليد حوائط WPC 018", options: ["سهل التركيب"] },
    { id: 17, code: "4030", name: "تجليد حوائط WPC كود 4030", category: "Wall", color: "brown", material: "WPC 160×290×20 مم – لون موكا", image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600", description: "تجليد حوائط WPC 4030 لون موكا", options: ["سهل التركيب"] },
    { id: 18, code: "GE-WALL", name: "GE-WALL Panels", category: "Wall", color: "light", material: "WPC Wall Panels", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600", description: "ألواح ديكور حوائط GE-WALL", options: ["سهل التركيب"] },

    // Skirting
    { id: 19, code: "171", name: "وزرة كود 171 – 8×10 سم", category: "Skirting", color: "gray", material: "Ps & Pvc Skirting 8×10cm", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600", description: "Code 171 | 8×10cm | Ps & Pvc Skirting", options: ["سهل التركيب"] },
    { id: 20, code: "17", name: "وزرة كود 17 – 8×10 سم", category: "Skirting", color: "gray", material: "Ps & Pvc Skirting 8×10cm", image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600", description: "Code 17 | 8×10cm | Ps & Pvc Skirting", options: ["سهل التركيب"] },
    { id: 21, code: "263", name: "وزرة كود 263 – 8×10 سم", category: "Skirting", color: "brown", material: "Ps & Pvc Skirting 8×10cm", image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600", description: "Code 263 | 8×10cm | Ps & Pvc Skirting", options: ["سهل التركيب"] },
    { id: 22, code: "202", name: "وزرة كود 202 – 8×10 سم", category: "Skirting", color: "gray", material: "Ps & Pvc Skirting 8×10cm", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600", description: "Code 202 | 8×10cm | Ps & Pvc Skirting", options: ["سهل التركيب"] }
];

const faqs = [
    { q: "إيه الفرق بين HDF و SPC؟", a: "HDF ألواح عالية الكثافة مقاومة للخدش ومناسبة لغرف النوم، أما SPC فهو مقاوم للماء 100% ومناسب للمطابخ والحمامات." },
    { q: "إزاي أعرف سعر المنتج؟", a: "الأسعار تختلف حسب الكود والمساحة والكمية. تواصل معنا على واتساب 01201210976 وهنبعتلك عرض سعر فوري." },
    { q: "التركيب بياخد وقت قد إيه؟", a: "من يوم لـ 3 أيام حسب المساحة ونوع الباركيه." },
    { q: "في ضمان؟", a: "أيوه، ضمان من 5 لـ 10 سنوات حسب النوع." },
    { q: "أزوركم فين؟", a: "فرع المعادي – بجوار محطة مترو المعادي – القاهرة، يومياً من 10 صباحاً حتى 10 مساءً." }
];

// ================== الحالة ==================
let activeCategory = "All";
let activeColor = "all";
let lightboxIndex = 0;
let currentLightboxProduct = null;
let favorites = JSON.parse(localStorage.getItem("rayan_favs") || "[]");
let compareList = JSON.parse(localStorage.getItem("rayan_compare") || "[]");

// ================== الهاتف والواتساب والخريطة ==================
function callPhone() { window.location.href = `tel:${PHONE_NUMBER}`; }
function openWhatsApp(msg) {
    const text = encodeURIComponent(msg || "مرحباً، عايز أستفسر عن منتجات الباركيه من RAYAN.");
    window.open(`https://wa.me/${WHATSAPP_INTL}?text=${text}`, "_blank");
}
function openMetroLocation() { window.open(METRO_MAP_URL, "_blank"); }
function scrollToTop() { window.scrollTo({ top: 0, behavior: "smooth" }); }
function scrollToId(id) { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); }
function shareSite() {
    if (navigator.share) navigator.share({ title: "RAYAN FLOORING", url: location.href });
    else { navigator.clipboard.writeText(location.href); alert("تم نسخ رابط الموقع ✅"); }
}

// ================== الفلترة والعرض ==================
function getFilteredProducts() {
    const q = (document.getElementById("search-code")?.value || "").toLowerCase().trim();
    return products.filter(p => {
        const matchCat = activeCategory === "All" || p.category === activeCategory;
        const matchColor = activeColor === "all" || p.color === activeColor;
        const matchQ = !q || p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q) || p.material.toLowerCase().includes(q);
        return matchCat && matchColor && matchQ;
    });
}

function renderMenu() {
    const tabsEl = document.getElementById("category-tabs");
    if (tabsEl) {
        tabsEl.innerHTML = categories.map(c => `
      <button class="tab ${activeCategory === c.key ? "active" : ""}" onclick="selectCategory('${c.key}')">${c.label}</button>
    `).join("");
    }

    const cf = document.getElementById("color-filter");
    if (cf) {
        cf.innerHTML = colors.map(c => `
      <div class="color-dot ${activeColor === c.key ? "active" : ""}" style="background:${c.hex}" title="${c.label}" onclick="selectColor('${c.key}')"></div>
    `).join("");
    }

    const filtered = getFilteredProducts();
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    grid.innerHTML = filtered.length ? filtered.map(p => {
        const idx = products.findIndex(x => x.id === p.id);
        const isFav = favorites.includes(p.id);
        return `
      <div class="card">
        <img src="${p.image}" alt="${p.name}" onclick="openLightbox(${idx})" />
        <div class="card-body">
          <h4>${p.name}</h4>
          <div class="card-code">كود: ${p.code}</div>
          <div class="card-desc">${p.material}</div>
          <div class="product-opts">${(p.options || []).map(o => `<span class="opt-tag">${o}</span>`).join("")}</div>
          <div class="card-actions">
            <button class="btn-inquire" onclick="inquireProduct(${p.id})">استفسار 💬</button>
            <button class="btn-fav ${isFav ? "active" : ""}" onclick="toggleFav(${p.id})">${isFav ? "★" : "☆"}</button>
            <button class="btn-compare" onclick="toggleCompare(${p.id})">⚖️</button>
          </div>
        </div>
      </div>
    `;
    }).join("") : `<p style="grid-column:1/-1;text-align:center;color:#777;">لا توجد منتجات مطابقة للبحث.</p>`;
}

function selectCategory(key) { activeCategory = key; renderMenu(); }
function selectColor(key) { activeColor = key; renderMenu(); }

// ================== الاستفسار ==================
function inquireProduct(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    openWhatsApp(`مرحباً، عايز أستفسر عن: ${p.name} (كود ${p.code}) - ${p.material}`);
}
function inquiryCurrent() { if (currentLightboxProduct) inquireProduct(currentLightboxProduct.id); }
function copyCurrentCode() {
    if (!currentLightboxProduct) return;
    navigator.clipboard.writeText(currentLightboxProduct.code);
    alert("تم نسخ الكود: " + currentLightboxProduct.code);
}

// ================== Lightbox ==================
function openLightbox(idx) {
    lightboxIndex = idx;
    currentLightboxProduct = products[idx];
    updateLightbox();
    document.getElementById("lightbox").classList.add("open");
}
function updateLightbox() {
    const p = products[lightboxIndex];
    if (!p) return;
    currentLightboxProduct = p;
    document.getElementById("lb-img").src = p.image;
    document.getElementById("lb-title").innerText = `${p.name} (كود ${p.code})`;
    document.getElementById("lb-desc").innerText = `${p.material} — ${p.description}`;
}
function closeLightbox(e) {
    if (e) e.stopPropagation();
    document.getElementById("lightbox").classList.remove("open");
}
function nextImage(e) {
    e.stopPropagation();
    lightboxIndex = (lightboxIndex + 1) % products.length;
    updateLightbox();
}
function prevImage(e) {
    e.stopPropagation();
    lightboxIndex = (lightboxIndex - 1 + products.length) % products.length;
    updateLightbox();
}

// ================== المفضلة ==================
function toggleFav(id) {
    if (favorites.includes(id)) favorites = favorites.filter(x => x !== id);
    else favorites.push(id);
    localStorage.setItem("rayan_favs", JSON.stringify(favorites));
    updateFavCount();
    renderMenu();
}
function updateFavCount() {
    const el = document.getElementById("fav-count");
    if (el) el.innerText = favorites.length;
}
function openFavModal() {
    const list = document.getElementById("fav-list");
    const items = products.filter(p => favorites.includes(p.id));
    list.innerHTML = items.length ? items.map(p => `
    <div class="compare-col">
      <b>${p.name}</b> (كود ${p.code}) — ${p.material}
      <button class="btn-primary" style="margin-top:8px;" onclick="inquireProduct(${p.id})">استفسار 💬</button>
    </div>
  `).join("") : `<p>لسه مضفتش حاجة للمفضلة.</p>`;
    document.getElementById("fav-modal").classList.add("open");
}
function closeFavModal(e) { if (e) e.stopPropagation(); document.getElementById("fav-modal").classList.remove("open"); }

// ================== المقارنة ==================
function toggleCompare(id) {
    if (compareList.includes(id)) compareList = compareList.filter(x => x !== id);
    else {
        if (compareList.length >= 3) { alert("تقدر تقارن لحد 3 منتجات."); return; }
        compareList.push(id);
    }
    localStorage.setItem("rayan_compare", JSON.stringify(compareList));
    updateCompareBar();
}
function toggleCompareCurrent() { if (currentLightboxProduct) toggleCompare(currentLightboxProduct.id); }
function updateCompareBar() {
    const bar = document.getElementById("compare-bar");
    const count = document.getElementById("compare-count");
    if (!bar) return;
    bar.style.display = compareList.length ? "flex" : "none";
    if (count) count.innerText = compareList.length;
}
function clearCompare() {
    compareList = [];
    localStorage.setItem("rayan_compare", "[]");
    updateCompareBar();
}
function openCompareModal() {
    const wrap = document.getElementById("compare-table-wrap");
    const items = products.filter(p => compareList.includes(p.id));
    wrap.innerHTML = items.map(p => `
    <div class="compare-col">
      <h4>${p.name} (كود ${p.code})</h4>
      <p><b>التصنيف:</b> ${p.category}</p>
      <p><b>الخامة:</b> ${p.material}</p>
      <p><b>الوصف:</b> ${p.description}</p>
      <p><b>المميزات:</b> ${(p.options || []).join(" - ")}</p>
    </div>
  `).join("");
    document.getElementById("compare-modal").classList.add("open");
}
function closeCompareModal(e) { if (e) e.stopPropagation(); document.getElementById("compare-modal").classList.remove("open"); }

// ================== محاكي الغرفة ==================
function initVisualizer() {
    const sel = document.getElementById("visualizer-select");
    if (!sel) return;
    sel.innerHTML = products.map(p => `<option value="${p.id}">${p.name} (كود ${p.code})</option>`).join("");
    updateVisualizer();
}
function updateVisualizer() {
    const sel = document.getElementById("visualizer-select");
    if (!sel) return;
    const p = products.find(x => x.id === Number(sel.value));
    const overlay = document.getElementById("floor-overlay");
    if (p && overlay) overlay.style.backgroundImage = `url('${p.image}')`;
}
function inquireVisualizer() {
    const sel = document.getElementById("visualizer-select");
    const p = products.find(x => x.id === Number(sel?.value));
    if (p) inquireProduct(p.id);
}

// ================== مساعد الاختيار ==================
function runMatcher() {
    const place = document.getElementById("m-place")?.value;
    const look = document.getElementById("m-look")?.value;
    const box = document.getElementById("matcher-result");
    if (!box) return;

    let catRec = "HDF";
    if (place === "kitchen") catRec = "SPC";
    else if (place === "outdoor") catRec = "Outdoor";
    else if (place === "wall") catRec = "Wall";
    else if (place === "office") catRec = "HDF";

    const matches = products.filter(p => p.category === catRec && (look === "pattern" ? p.color === "pattern" : true));
    const finalMatches = matches.length ? matches.slice(0, 3) : products.filter(p => p.category === catRec).slice(0, 3);

    box.style.display = "block";
    box.innerHTML = `
    <p><b>أنسب نوع لمكانك:</b> ${catRec}</p>
    <p style="margin-top:8px;">أكواد مقترحة:</p>
    <ul style="margin:8px 18px;">
      ${finalMatches.map(p => `<li><b>${p.name}</b> (كود ${p.code}) — ${p.material}</li>`).join("")}
    </ul>
    <button class="btn-primary" onclick="openWhatsApp('${encodeURIComponent("عايز أستفسر عن الاختيار المناسب من RAYAN")}')">اطلب استشارة على واتساب 💬</button>
  `;
}

// ================== الأسئلة الشائعة ==================
function renderFaqs() {
    const list = document.getElementById("faq-list");
    if (!list) return;
    list.innerHTML = faqs.map((f, i) => `
    <div class="faq-item" onclick="toggleFaq(${i})">
      <div class="faq-question">${f.q} <span>+</span></div>
      <div class="faq-answer">${f.a}</div>
    </div>
  `).join("");
}
function toggleFaq(i) { document.querySelectorAll(".faq-item")[i]?.classList.toggle("open"); }

// ================== التشغيل ==================
document.getElementById("year").innerText = new Date().getFullYear();
renderMenu();
renderFaqs();
initVisualizer();
updateFavCount();
updateCompareBar();