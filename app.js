const APPS_DATA = [
    {
        id: 'focus-timer',
        name: 'Focus Timer',
        tagline: 'Effortless Focus',
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/><path d="M10 2h4"/><path d="M12 2v3"/></svg>',
        lastUpdated: '2023-10-01',
        platforms: ['ios', 'macos', 'android', 'windows'],
        privacyPolicy: {
            dataCollection: 'Focus Timer collects user data such as the duration of focus sessions and the number of sessions completed.',
            thirdPartyServices: 'Focus Timer does not use any third-party services.',
            permissions: 'Focus Timer requires access to the device\'s storage to save focus sessions.',
            childrensPrivacy: 'Focus Timer is not suitable for children.',
            contactEmail: 'support@focus-timer.com'
        }
    },
    {
        id: 'pixel-notes',
        name: 'Pixel Notes',
        tagline: 'Pixel-Perfect Notes',
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="14 3 14 9 20 9"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
        lastUpdated: '2023-09-15',
        platforms: ['ios', 'macos', 'android', 'windows'],
        privacyPolicy: {
            dataCollection: 'Pixel Notes collects user data such as the notes created and the number of notes saved.',
            thirdPartyServices: 'Pixel Notes does not use any third-party services.',
            permissions: 'Pixel Notes requires access to the device\'s storage to save notes.',
            childrensPrivacy: 'Pixel Notes is not suitable for children.',
            contactEmail: 'support@pixel-notes.com'
        }
    },
    {
        id: 'cloud-sync',
        name: 'Cloud Sync',
        tagline: 'Secure File Sync',
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M17.5 19H7a5 5 0 0 1-.6-9.96A7 7 0 0 1 19.9 8.5 4.5 4.5 0 0 1 17.5 19z"/><path d="M12 12v5"/><path d="m9.5 14.5 2.5 2.5 2.5-2.5"/></svg>',
        lastUpdated: '2023-10-10',
        platforms: ['ios', 'macos', 'android', 'windows'],
        privacyPolicy: {
            dataCollection: 'Cloud Sync collects user data such as the files synced and the number of syncs performed.',
            thirdPartyServices: 'Cloud Sync does not use any third-party services.',
            permissions: 'Cloud Sync requires access to the device\'s storage to sync files.',
            childrensPrivacy: 'Cloud Sync is not suitable for children.',
            contactEmail: 'support@cloud-sync.com'
        }
    }
];

const PLATFORM_LABELS = {
    all: 'All',
    ios: 'iOS',
    macos: 'macOS',
    android: 'Android',
    windows: 'Windows'
};

let selectedPlatform = 'all';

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

function loadAppDetails(appId) {
    const app = APPS_DATA.find(item => item.id === appId);
    const appDetailsContainer = document.getElementById('app-details-content');
    const appDetailsSection = document.getElementById('app-details');
    const allAppsSection = document.getElementById('all-apps');

    if (!app || !appDetailsContainer) return;

    const platformsText = (app.platforms || []).map(formatPlatform).join(', ');

    appDetailsContainer.innerHTML = `
        <h2>${app.name}</h2>
        <p>${app.tagline}</p>
        <p>Last Updated: ${app.lastUpdated}</p>
        <h3>Supported Platforms</h3>
        <p>${platformsText || 'Not specified'}</p>
        <h3>Data Collection</h3>
        <p>${app.privacyPolicy.dataCollection}</p>
        <h3>Third-Party Services</h3>
        <p>${app.privacyPolicy.thirdPartyServices}</p>
        <h3>Permissions</h3>
        <p>${app.privacyPolicy.permissions}</p>
        <h3>Children's Privacy</h3>
        <p>${app.privacyPolicy.childrensPrivacy}</p>
        <h3>Contact Email</h3>
        <p>${app.privacyPolicy.contactEmail}</p>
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
            <div class="app-icon">${app.icon}</div>
            <h3>${app.name}</h3>
            <p>${app.tagline}</p>
            <div class="platforms-list">${badgesHtml}</div>
        `;
        appCard.addEventListener('click', () => {
            loadAppDetails(app.id);
        });
        appCardsContainer.appendChild(appCard);
    });
}

function init() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    const navAllApps = document.getElementById('nav-all-apps');
    if (navAllApps) {
        navAllApps.addEventListener('click', (e) => {
            e.preventDefault();
            showAllApps();
        });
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

    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
    themeToggle.addEventListener('change', toggleTheme);
}
}

init();