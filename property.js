// ============================================
// گرفتن id از URL
// ============================================
function getIdFromUrl() {
    return new URLSearchParams(window.location.search).get('id');
}

// ============================================
// لود جزئیات
// ============================================
async function loadProperty() {
    const id = getIdFromUrl();
    const content = document.getElementById('propertyContent');

    if (!id) {
        content.innerHTML = '<p style="text-align:center; padding:60px; color:#e74c3c;">شناسه ملک یافت نشد</p>';
        return;
    }

    try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error('ملک یافت نشد');
        const p = await res.json();
        renderProperty(p);
    } catch (err) {
        content.innerHTML = `<p style="text-align:center; padding:60px; color:#e74c3c;">${err.message}</p>`;
    }
}

// ============================================
// رندر صفحه
// ============================================
function renderProperty(p) {
    const img = p.image || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200';
    const isOwner = currentUser && currentUser.contact === p.owner;

    const content = document.getElementById('propertyContent');
    content.innerHTML = `
        <div class="property-detail">
            <div class="property-detail-img-wrap">
                <img src="${img}" alt="${p.title}" class="property-detail-img"
                     onerror="this.src='https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200'">
                <span class="badge ${p.type === 'rent' ? 'badge-rent' : ''}">${p.badge}</span>
            </div>

            <div class="property-detail-body">
                <h1>${p.title}</h1>
                <p class="property-detail-city">
                    <i class="fas fa-map-marker-alt"></i> ${p.city}
                </p>
                <p class="property-detail-price">${p.price}</p>

                <div class="property-specs">
                    <div class="spec">
                        <i class="fas fa-bed"></i>
                        <span>${p.rooms} خواب</span>
                    </div>
                    <div class="spec">
                        <i class="fas fa-ruler-combined"></i>
                        <span>${p.area} متر</span>
                    </div>
                    <div class="spec">
                        <i class="fas fa-tag"></i>
                        <span>${p.type === 'buy' ? 'فروش' : 'اجاره'}</span>
                    </div>
                </div>

                ${p.desc ? `
                <div class="property-desc">
                    <h3>توضیحات</h3>
                    <p>${p.desc}</p>
                </div>` : ''}

                <div class="property-owner">
                    <h3>اطلاعات تماس</h3>
                    <p><i class="fas fa-user"></i> ${p.owner}</p>
                    <p style="font-size:13px; color:#95a5a6;">
                        تاریخ ثبت: ${new Date(p.createdAt).toLocaleDateString('fa-IR')}
                    </p>
                </div>

                ${isOwner ? `
                <div class="property-owner-actions">
                    <button class="btn-secondary" onclick='openEditModal(${JSON.stringify(p)})'>
                        <i class="fas fa-edit"></i> ویرایش آگهی
                    </button>
                    <button class="btn-danger" onclick="deleteProperty('${p._id}')">
                        <i class="fas fa-trash"></i> حذف آگهی
                    </button>
                </div>` : ''}
            </div>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', loadProperty);