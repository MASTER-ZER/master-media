document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');
    const loginForm = document.getElementById('login-form');
    if (signupForm) signupForm.addEventListener('submit', handleSignup);
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
});

async function handleSignup(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    const response = await fetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'signup', ...data }) });
    const result = await response.json();
    if (response.ok) { alert('تم إنشاء الحساب! يمكنك الآن تسجيل الدخول.'); window.location.href = '/login.html'; }
    else { alert('خطأ: ' + result.error); }
}

async function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const { email, password } = Object.fromEntries(formData.entries());
    const response = await fetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'login', email, password }) });
    const result = await response.json();
    if (response.ok) {
        localStorage.setItem('access_token', result.session.access_token);
        localStorage.setItem('user_profile', JSON.stringify(result.profile));
        if (!result.profile.has_accepted_policies) { alert('يجب الموافقة على السياسات أولاً.'); /* TODO: redirect to policies page */ }
        else { window.location.href = '/'; }
    } else { alert('خطأ: ' + result.error); }
}