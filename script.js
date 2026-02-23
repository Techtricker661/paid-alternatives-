// No import statement needed for local file compatibility
const localAppData = window.appData;

document.addEventListener('DOMContentLoaded', () => {
    const appGrid = document.querySelector('.app-grid');
    const searchInput = document.getElementById('appSearch');
    const catButtons = document.querySelectorAll('.cat-btn');

    let currentFilter = 'All';
    let searchQuery = '';

    // Custom Cursor Logic
    const cursor = document.getElementById('custom-cursor');
    const follower = document.getElementById('custom-cursor-follower');

    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate3d(${e.clientX - 10}px, ${e.clientY - 10}px, 0)`;
        follower.style.transform = `translate3d(${e.clientX - 20}px, ${e.clientY - 20}px, 0)`;
    });

    document.addEventListener('mouseover', (e) => {
        if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || e.target.closest('.app-card')) {
            cursor.style.transform += ' scale(2.5)';
            follower.style.transform += ' scale(1.5)';
            cursor.style.background = 'var(--accent)';
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || e.target.closest('.app-card')) {
            cursor.style.transform = cursor.style.transform.replace(' scale(2.5)', '');
            follower.style.transform = follower.style.transform.replace(' scale(1.5)', '');
            cursor.style.background = 'var(--primary)';
        }
    });

    function renderApps() {
        if (!localAppData) return;

        const filteredApps = localAppData.filter(app => {
            const matchesSearch = app.paidName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                app.alternatives.some(alt => alt.name.toLowerCase().includes(searchQuery.toLowerCase()));
            const matchesCategory = currentFilter === 'All' || app.category === currentFilter;
            return matchesSearch && matchesCategory;
        });

        if (filteredApps.length === 0) {
            appGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-muted);">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 1rem; opacity: 0.5;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    <h3>No alternatives found for "${searchQuery}"</h3>
                    <p>Try searching for a different app or browse categories.</p>
                </div>
            `;
            return;
        }

        appGrid.innerHTML = filteredApps.map(app => `
            <div class="app-card" data-category="${app.category}">
                <div class="card-header">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        ${app.svgLogo || `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--primary);"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`}
                        <span class="paid-tag">Paid App</span>
                    </div>
                    <div class="os-tags">
                        ${app.os.map(os => `<span class="os-tag">${os}</span>`).join('')}
                    </div>
                </div>
                <h2 class="paid-name">${app.paidName}</h2>
                <div class="alt-separator">
                    <hr>
                    <span>Better Alternatives</span>
                    <hr>
                </div>
                <ul class="alt-list">
                    ${app.alternatives.map(alt => `
                        <li class="alt-item">
                            <div class="alt-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                            </div>
                            <div style="flex-grow: 1;">
                                <div class="alt-name">${alt.name}</div>
                                <div class="alt-desc">${alt.desc}</div>
                            </div>
                            <a href="${alt.link}" target="_blank" class="download-btn">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                            </a>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `).join('');

        // Add staggered animation to cards
        const cards = document.querySelectorAll('.app-card');
        cards.forEach((card, index) => {
            card.style.animation = `fadeIn 0.5s ease-out forwards ${index * 0.05}s`;
            card.style.opacity = '0';
        });
    }

    // Search logic
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderApps();
    });

    // Filtering logic
    catButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            catButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.textContent;
            renderApps();
        });
    });

    // Initial render
    renderApps();
});
