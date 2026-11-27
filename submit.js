// ============================================
// آپلود و پیش‌نمایش عکس (base64)
// ============================================
let currentImageBase64 = '';

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    // چک حجم (۲ مگابایت)
    if (file.size > 2 * 1024 * 1024) {
        alert('حجم عکس نباید بیشتر از ۲ مگابایت باشد');
        event.target.value = '';
        return;
    }

    // چک نوع
    if (!file.type.startsWith('image/')) {
        alert('فقط فایل عکس مجاز است');
        event.target.value = '';
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        currentImageBase64 = e.target.result; // data:image/...;base64,...
        document.getElementById('imagePreview').src = currentImageBase64;
        document.getElementById('imagePreviewWrap').classList.remove('hidden');
    };
    reader.readAsDataURL(file);
}

// ============================================
// باز/بستن مودال
// ============================================
function openSubmitModal() {
    if (!currentUser) { openAuthModal(); return; }

    // حالت جدید
    document.getElementById('editingId').value = '';
    document.getElementById('submitModalTitle').textContent = 'ثبت آگهی جدید';
    document.getElementById('submitBtn').innerHTML = '<i class="fas fa-check"></i> ثبت آگهی';
    document.getElementById('propertyForm').reset();
    currentImageBase64 = '';
    document.getElementById('imagePreviewWrap').classList.add('hidden');

    document.getElementById('submitModal').classList.remove('hidden');
    document.getElementById('pTitle').focus();
}

function closeSubmitModal() {
    document.getElementById('submitModal').classList.add('hidden');
    document.getElementById('propertyForm').reset();
    currentImageBase64 = '';
    document.getElementById('imagePreviewWrap').classList.add('hidden');
}

// ============================================
// باز کردن مودال برای ویرایش
// ============================================
function openEditModal(property) {
    if (!currentUser) { openAuthModal(); return; }

    document.getElementById('editingId').value = property._id;
    document.getElementById('submitModalTitle').textContent = 'ویرایش آگهی';
    document.getElementById('submitBtn').innerHTML = '<i class="fas fa-save"></i> ذخیره تغییرات';

    document.getElementById('pTitle').value = property.title;
    document.getElementById('pType').value = property.type;
    document.getElementById('pCity').value = property.city;
    document.getElementById('pPrice').value = property.price;
    document.getElementById('pRooms').value = property.rooms;
    document.getElementById('pArea').value = property.area;
    document.getElementById('pDesc').value = property.desc || '';

    // عکس فعلی
    if (property.image) {
        currentImageBase64 = property.image;
        document.getElementById('imagePreview').src = property.image;
        document.getElementById('imagePreviewWrap').classList.remove('hidden');
    } else {
        currentImageBase64 = '';
        document.getElementById('imagePreviewWrap').classList.add('hidden');
    }

    document.getElementById('submitModal').classList.remove('hidden');
}

// ============================================
// ارسال فرم (ثبت یا ویرایش)
// ============================================
async function submitProperty(event) {
    event.preventDefault();
    if (!currentUser) { alert('ابتدا وارد شوید'); return; }

    const editingId = document.getElementById('editingId').value;
    const isEdit = !!editingId;

    const payload = {
        title: document.getElementById('pTitle').value.trim(),
        type: document.getElementById('pType').value,
        city: document.getElementById('pCity').value,
        price: document.getElementById('pPrice').value.trim(),
        rooms: parseInt(document.getElementById('pRooms').value),
        area: parseInt(document.getElementById('pArea').value),
        desc: document.getElementById('pDesc').value.trim(),
        image: currentImageBase64,
        owner: currentUser.contact,
        ownerType: currentUser.type
    };

    const btn = document.getElementById('submitBtn');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال ذخیره...';

    try {
        const url = isEdit ? `${API_URL}/${editingId}` : API_URL;
        const method = isEdit ? 'PUT' : 'POST';

        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'خطا در ذخیره');

        alert(isEdit ? '✅ ویرایش شد' : '✅ ثبت شد');

        closeSubmitModal();

        // رفرش
        if (typeof fetchProperties === 'function') {
            await fetchProperties();
        } else if (isEdit) {
            // اگه در صفحه جزئیات هستیم، برگرد به index
            location.href = 'index.html';
        }
    } catch (err) {
        alert('❌ ' + err.message);
    } finally {
        btn.disabled = false;
        btn.innerHTML = isEdit
            ? '<i class="fas fa-save"></i> ذخیره تغییرات'
            : '<i class="fas fa-check"></i> ثبت آگهی';
    }
}

// ============================================
// حذف آگهی
// ============================================
async function deleteProperty(id) {
    if (!currentUser) { alert('ابتدا وارد شوید'); return; }
    if (!confirm('مطمئنی می‌خوای این آگهی حذف بشه؟')) return;

    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ owner: currentUser.contact })
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'خطا در حذف');

        alert('✅ حذف شد');
        location.href = 'index.html';
    } catch (err) {
        alert('❌ ' + err.message);
    }
}