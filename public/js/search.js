document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', handleSearch);
});

async function handleSearch(e) {
    const query = e.target.value;
    const usersContainer = document.getElementById('users-container');
    if (query.length < 2) { usersContainer.innerHTML = ''; return; }
    const response = await fetch(`/api/search?username=${query}`);
    const users = await response.json();
    usersContainer.innerHTML = '';
    if (users.length === 0) { usersContainer.innerHTML = '<p style="text-align:center;">لا توجد نتائج.</p>'; return; }
    users.forEach(user => {
        const userCard = document.createElement('div'); userCard.className = 'user-card';
        userCard.innerHTML = `
            <img src="${user.avatar_url || '/default-avatar.png'}" alt="avatar" class="user-avatar">
            <div class="user-info">
                <h4>${user.username}</h4>
                <p>${user.full_name}</p>
            </div>
        `;
        userCard.addEventListener('click', () => window.location.href = `/profile.html?username=${user.username}`);
        usersContainer.appendChild(userCard);
    });
}