let currentUser = JSON.parse(localStorage.getItem('amlak_user')) || null;

function updateUserInfo() {
    const el = document.getElementById('userInfo');
    if (!el) return;
    if (currentUser) {
        el.textContent = `👤 ${currentUser.contact}`;
        el.classList.remove('hidden');
    } else {
        el.classList.add('hidden');
    }
}

function openAuthModal() {
    if (currentUser) { openSubmitModal(); return; }
    document.getElementById('authModal').classList.remove('hidden');
    document.getElementById('phoneInput').focus();
}

function closeAuthModal() {
    document.getElementById('authModal').classList.add('hidden');
    clearAuthErrors();
}

function switchAuthTab(tab) {
    const tP = document.getElementById('tabPhone');
    const tE = document.getElementById('tabEmail');
    const fP = document.getElementById('phoneForm');
    const fE = document.getElementById('emailForm');
    clearAuthErrors();
    if (tab === 'phone') {
        tP.classList.add('active'); tE.classList.remove('active');
        fP.classList.remove('hidden'); fE.classList.add('hidden');
        document.getElementById('phoneInput').focus();
    } else {
        tE.classList.add('active'); tP.classList.remove('active');
        fE.classList.remove('hidden'); fP.classList.add('hidden');
        document.getElementById('emailInput').focus();
    }
}

function clearAuthErrors() {
    document.getElementById('phoneError').classList.add('hidden');
    document.getElementById('emailError').classList.add('hidden');
}

const isValidPhone = (p) => /^09\d{9}$/.test(p);
const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

function verifyContact() {
    clearAuthErrors();
    const isPhoneTab = document.getElementById('tabPhone').classList.contains('active');
    if (isPhoneTab) {
        const phone = document.getElementById('phoneInput').value.trim();
        if (!isValidPhone(phone)) {
            document.getElementById('phoneError').classList.remove('hidden');
            return;
        }
        currentUser = { type: 'phone', contact: phone };
    } else {
        const email = document.getElementById('emailInput').value.trim();
        if (!isValidEmail(email)) {
            document.getElementById('emailError').classList.remove('hidden');
            return;
        }
        currentUser = { type: 'email', contact: email };
    }
    localStorage.setItem('amlak_user', JSON.stringify(currentUser));
    updateUserInfo();
    closeAuthModal();
    openSubmitModal();
}

document.addEventListener('DOMContentLoaded', updateUserInfo);