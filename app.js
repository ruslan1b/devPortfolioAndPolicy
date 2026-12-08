const APPS_DATA = [
    {
        id: 'focus-timer',
        name: 'Focus Timer',
        tagline: 'Effortless Focus',
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM12 20C8.286 20 6 17.714 6 14C6 10.286 8.286 8 12 8C15.714 8 18 10.286 18 14C18 17.714 15.714 20 12 20ZM12 4C8.286 4 6 1.714 6 4C6 7.286 8.286 9 12 9C15.714 9 18 7.286 18 4C18 1.714 15.714 4 12 4Z"/></svg>',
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
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM12 20C8.286 20 6 17.714 6 14C6 10.286 8.286 8 12 8C15.714 8 18 10.286 18 14C18 17.714 15.714 20 12 20ZM12 4C8.286 4 6 1.714 6 4C6 7.286 8.286 9 12 9C15.714 9 18 7.286 18 4C18 1.714 15.714 4 12 4Z"/></svg>',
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
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM12 20C8.286 20 6 17.714 6 14C6 10.286 8.286 8 12 8C15.714 8 18 10.286 18 14C18 17.714 15.714 20 12 20ZM12 4C8.286 4 6 1.714 6 4C6 7.286 8.286 9 12 9C15.714 9 18 7.286 18 4C18 1.714 15.714 4 12 4Z"/></svg>',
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

    appDetailsContainer.innerHTML = `
        <h2>${app.name}</h2>
        <p>${app.tagline}</p>
        <p>Last Updated: ${app.lastUpdated}</p>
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

function renderAppCards() {
    const appCardsContainer = document.getElementById('app-cards');
    if (!appCardsContainer) return;

    appCardsContainer.innerHTML = '';
    APPS_DATA.forEach(app => {
        const appCard = document.createElement('div');
        appCard.classList.add('app-card');
        appCard.innerHTML = `
            <div class="app-icon">${app.icon}</div>
            <h3>${app.name}</h3>
            <p>${app.tagline}</p>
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