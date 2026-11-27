
// ============================================
// آدرس API
// ============================================
const API_URL = '/api/properties';

let properties = []; // کش محلی

// ============================================
// دریافت لیست املاک از سرور
// ============================================
async function fetchProperties() {
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error('خطا در دریافت لیست');
        properties = await res.json();
        renderProperties(properties);
    } catch (err) {
        document.getElementById('propertyGrid').innerHTML =
            `<p style="grid-column:1/-1; text-align:center; color:#e74c3c; padding:40px;">
                خطا در دریافت لیست: ${err.message}<br>
                مطمئن شو سرور روی پورت 3000 بالاست
            </p>`;
    }
}

// ============================================
// رندر
// ============================================
function renderProperties(list) {
    const grid = document.getElementById('propertyGrid');
    grid.innerHTML = '';

    if (list.length === 0) {
        grid.innerHTML = '<p style="grid-column:1/-1; text-align:center; padding:40px;">ملکی یافت نشد.</p>';
        return;
    }

    list.forEach(p => {
        const img = p.image || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600';
        const card = document.createElement('div');
        card.className = 'card-wrapper';
        card.innerHTML = `
            <a href="property.html?id=${p._id}" class="card-link">
                <div class="card">
                    <div class="card-wrapper">
                        <span class="badge ${p.type === 'rent' ? 'badge-rent' : ''}">${p.badge}</span>
                        <img src="${img}" alt="${p.title}" class="card-img"
                             onerror="this.src='https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600'">
                    </div>
                    <div class="card-body">
                        <h3>${p.title}</h3>
                        <p class="city"><i class="fas fa-map-marker-alt"></i> ${p.city}</p>
                        <p class="price">${p.price}</p>
                        <div class="details">
                            <span><i class="fas fa-bed"></i> ${p.rooms} خواب</span>
                            <span><i class="fas fa-ruler-combined"></i> ${p.area} متر</span>
                        </div>
                    </div>
                </div>
            </a>
        `;
        grid.appendChild(card);
    });
}

// ============================================
// فیلتر
// ============================================
function filterProperties() {
    const type = document.getElementById('searchType').value;
    const city = document.getElementById('searchCity').value;
    const text = document.getElementById('searchInput').value.trim();

    const filtered = properties.filter(p => {
        const matchType = type === 'all' || p.type === type;
        const matchCity = !city || p.city === city;
        const matchText = !text || p.title.includes(text);
        return matchType && matchCity && matchText;
    });

    renderProperties(filtered);
}

// اجرا
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('propertyGrid')) {
        fetchProperties();
    }
});