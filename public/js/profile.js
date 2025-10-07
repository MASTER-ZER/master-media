document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const username = params.get('username');
    if (!username) { window.location.href = '/'; return; }
    loadProfile(username);
});

async function loadProfile(username) {
    const response = await fetch(`/api/users?username=${username}`);
    const data = await response.json();
    const container = document.getElementById('profile-container');
    if (!response.ok) { container.innerHTML = `<p style="text-align:center;">${data.error}</p>`; return; }
    const { profile, posts } = data;
    container.innerHTML = `
        <div class="form-container">
            <div style="text-align: center;">
                <img src="${profile.avatar_url || '/default-avatar.png'}" alt="avatar" style="width: 100px; height: 100px; border-radius: 50%; border: 3px solid var(--gold-primary);">
                <h2 style="color: var(--gold-primary); margin-top: 1rem;">${profile.username}</h2>
                <p>${profile.full_name}</p>
            </div>
        </div>
        <h3 style="margin-top: 2rem; margin-bottom: 1rem;">المنشورات</h3>
    `;
    const postsContainer = document.createElement('div'); postsContainer.id = 'profile-posts';
    container.appendChild(postsContainer);
    if (posts.length === 0) { postsContainer.innerHTML = '<p style="text-align:center;">لا توجد منشورات لهذا المستخدم.</p>'; return; }
    posts.forEach(post => {
        const postEl = document.createElement('article'); postEl.className = 'post';
        postEl.innerHTML = `
            <div class="post-content">${post.content}</div>
            <div class="post-footer"><span>${new Date(post.created_at).toLocaleString('ar-EG')}</span></div>
        `;
        postsContainer.appendChild(postEl);
    });
}