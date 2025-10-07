document.addEventListener('DOMContentLoaded', () => {
    checkAuthStatus();
    loadPosts();
    const createPostForm = document.getElementById('create-post-form');
    const logoutLink = document.getElementById('logout-link');
    if (createPostForm) createPostForm.addEventListener('submit', handleCreatePost);
    if (logoutLink) logoutLink.addEventListener('click', () => { localStorage.clear(); window.location.href = '/login.html'; });
});

function checkAuthStatus() {
    const token = localStorage.getItem('access_token');
    const profile = JSON.parse(localStorage.getItem('user_profile'));
    const userInfo = document.getElementById('user-info'); const loginLink = document.getElementById('login-link');
    const logoutLink = document.getElementById('logout-link'); const createPostSection = document.getElementById('create-post-section');
    const searchLink = document.getElementById('search-link');
    if (token && profile) {
        userInfo.textContent = `أهلاً, ${profile.username}`;
        loginLink.style.display = 'none'; logoutLink.style.display = 'inline';
        createPostSection.style.display = 'block'; searchLink.style.display = 'inline';
    } else { loginLink.style.display = 'inline'; logoutLink.style.display = 'none'; createPostSection.style.display = 'none'; searchLink.style.display = 'none'; }
}

async function loadPosts() {
    const response = await fetch('/api/posts');
    const posts = await response.json();
    const postsContainer = document.getElementById('posts-container');
    postsContainer.innerHTML = '';
    if (posts.length === 0) { postsContainer.innerHTML = '<p style="text-align:center;">لا توجد منشورات بعد.</p>'; return; }
    posts.forEach(post => {
        const postEl = document.createElement('article'); postEl.className = 'post';
        postEl.innerHTML = `
            <div class="post-header">
                <img src="${post.profiles.avatar_url || '/default-avatar.png'}" alt="avatar" class="post-avatar">
                <span class="post-username">${post.profiles.username}</span>
            </div>
            <div class="post-content">${post.content}</div>
            <div class="post-footer">
                <span>${new Date(post.created_at).toLocaleString('ar-EG')}</span>
                <a href="/profile.html?username=${post.profiles.username}">عرض الملف</a>
            </div>
        `;
        postsContainer.appendChild(postEl);
    });
}

async function handleCreatePost(e) {
    e.preventDefault();
    const content = document.getElementById('post-content').value;
    const token = localStorage.getItem('access_token');
    const response = await fetch('/api/posts', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ content }) });
    if (response.ok) { document.getElementById('post-content').value = ''; loadPosts(); }
    else { const error = await response.json(); alert('فشل النشر: ' + error.error); }
}