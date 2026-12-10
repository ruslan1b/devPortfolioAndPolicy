const PLATFORM_LABELS = {
    all: 'All',
    ios: 'iOS',
    macos: 'macOS',
    android: 'Android',
    windows: 'Windows'
};

let selectedPlatform = 'all';
let APPS_DATA = [];

async function loadAppsData() {
    const response = await fetch(`./apps.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!response.ok) {
        throw new Error(`Failed to load apps.json: ${response.status}`);
    }
    const data = await response.json();
    APPS_DATA = Array.isArray(data) ? data : [];
}

function formatPlatform(platform) {
    return PLATFORM_LABELS[platform] || platform;
}

function applyTheme(theme) {
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    const isLight = theme === 'light';

    body.classList.toggle('light-mode', isLight);
    if (themeToggle) {
        themeToggle.checked = isLight;
    }
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

function toggleTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const nextTheme = themeToggle && themeToggle.checked ? 'light' : 'dark';
    applyTheme(nextTheme);
}

function showAllApps() {
    const appDetailsEl = document.getElementById('app-details');
    const allAppsEl = document.getElementById('all-apps');

    if (appDetailsEl) appDetailsEl.classList.add('hidden');
    if (allAppsEl) allAppsEl.classList.remove('hidden');
}

function buildChangelogHtml(app) {
    const latestRelease = Array.isArray(app.changelog) && app.changelog.length > 0
        ? app.changelog[0]
        : null;

    if (!latestRelease || !Array.isArray(latestRelease.changes) || latestRelease.changes.length === 0) {
        return '<p>No recent changes listed.</p>';
    }

    const releaseMeta = [
        latestRelease.version ? `v${latestRelease.version}` : null,
        latestRelease.build ? `Build ${latestRelease.build}` : null,
        latestRelease.date || null
    ].filter(Boolean).join(' · ');

    const itemsHtml = latestRelease.changes.map(item => `<li>${item}</li>`).join('');
    return `
        ${releaseMeta ? `<p><strong>Latest Release:</strong> ${releaseMeta}</p>` : ''}
        <ul>${itemsHtml}</ul>
    `;
}

function loadAppDetails(appId) {
    const app = APPS_DATA.find(item => item.id === appId);
    const appDetailsContainer = document.getElementById('app-details-content');
    const appDetailsSection = document.getElementById('app-details');
    const allAppsSection = document.getElementById('all-apps');

    if (!app || !appDetailsContainer) return;

    const platformsText = (app.platforms || []).map(formatPlatform).join(', ');
    const changesHtml = buildChangelogHtml(app);
    const policy = app.privacyPolicy || {};

    appDetailsContainer.innerHTML = `
        <h2>${app.name}</h2>
        <p>${app.tagline || ''}</p>
        <p><strong>Version:</strong> ${app.version || '—'} (Build ${app.build || '—'})</p>
        <p><strong>Last Updated:</strong> ${app.lastUpdated || '—'}</p>
        <h3>Supported Platforms</h3>
        <p>${platformsText || 'Not specified'}</p>
        <h3>Recent Changes</h3>
        ${changesHtml}
        <h3>Data Collection</h3>
        <p>${policy.dataCollection || 'Not specified'}</p>
        <h3>Third-Party Services</h3>
        <p>${policy.thirdPartyServices || 'Not specified'}</p>
        <h3>Permissions</h3>
        <p>${policy.permissions || 'Not specified'}</p>
        <h3>Children's Privacy</h3>
        <p>${policy.childrensPrivacy || 'Not specified'}</p>
        <h3>Contact Email</h3>
        <p>${policy.contactEmail || 'Not specified'}</p>
        <div class="actions-row">
            <button type="button" id="copy-link">Copy Direct Privacy Link</button>
            <a href="#all-apps" id="back-to-apps">Back to All Apps</a>
        </div>
    `;

    const copyLinkButton = document.getElementById('copy-link');
    if (copyLinkButton) {
        copyLinkButton.addEventListener('click', () => {
            const link = `${window.location.href.split('?')[0].split('#')[0]}#${appId}`;
            navigator.clipboard.writeText(link).then(() => {
                alert('Link copied to clipboard!');
            }).catch(err => {
                console.error('Failed to copy link:', err);
            });
        });
    }

    const backButton = document.getElementById('back-to-apps');
    if (backButton) {
        backButton.addEventListener('click', (e) => {
            e.preventDefault();
            showAllApps();
        });
    }

    if (appDetailsSection) appDetailsSection.classList.remove('hidden');
    if (allAppsSection) allAppsSection.classList.add('hidden');
}

function getAvailablePlatforms() {
    const uniquePlatforms = new Set();
    APPS_DATA.forEach(app => {
        (app.platforms || []).forEach(platform => uniquePlatforms.add(platform));
    });
    return ['all', ...uniquePlatforms];
}

function renderPlatformFilters() {
    const filtersContainer = document.getElementById('platform-filters');
    if (!filtersContainer) return;

    filtersContainer.innerHTML = '';
    const platforms = getAvailablePlatforms();

    platforms.forEach(platform => {
        const button = document.createElement('button');
        button.type = 'button';
        button.classList.add('filter-btn');
        if (platform === selectedPlatform) {
            button.classList.add('active');
        }
        button.textContent = formatPlatform(platform);
        button.addEventListener('click', () => {
            selectedPlatform = platform;
            renderPlatformFilters();
            renderAppCards();
        });
        filtersContainer.appendChild(button);
    });
}

function renderAppCards() {
    const appCardsContainer = document.getElementById('app-cards');
    if (!appCardsContainer) return;

    const filteredApps = selectedPlatform === 'all'
        ? APPS_DATA
        : APPS_DATA.filter(app => Array.isArray(app.platforms) && app.platforms.includes(selectedPlatform));

    appCardsContainer.innerHTML = '';

    if (filteredApps.length === 0) {
        appCardsContainer.innerHTML = '<p class="empty-state">No apps found for the selected platform.</p>';
        return;
    }

    filteredApps.forEach(app => {
        const appCard = document.createElement('div');
        appCard.classList.add('app-card');

        const badgesHtml = (app.platforms || [])
            .map(platform => `<span class="platform-badge">${formatPlatform(platform)}</span>`)
            .join('');

        appCard.innerHTML = `
            <div class="app-icon">${app.icon || ''}</div>
            <h3>${app.name}</h3>
            <p>${app.tagline || ''}</p>
            <div class="platforms-list">${badgesHtml}</div>
        `;
        appCard.addEventListener('click', () => {
            loadAppDetails(app.id);
        });
        appCardsContainer.appendChild(appCard);
    });
}

async function init() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('change', toggleTheme);
    }

    const navAllApps = document.getElementById('nav-all-apps');
    if (navAllApps) {
        navAllApps.addEventListener('click', (e) => {
            e.preventDefault();
            showAllApps();
        });
    }

    try {
        await loadAppsData();
    } catch (error) {
        console.error(error);
        const appCardsContainer = document.getElementById('app-cards');
        if (appCardsContainer) {
            appCardsContainer.innerHTML = '<p class="empty-state">Failed to load applications data.</p>';
        }
        showAllApps();
        return;
    }

    renderPlatformFilters();
    renderAppCards();

    const urlParams = new URLSearchParams(window.location.search);
    const appId = urlParams.get('app') || window.location.hash.replace('#', '');

    if (appId && APPS_DATA.some(item => item.id === appId)) {
        loadAppDetails(appId);
    } else {
        showAllApps();
    }
}

init();