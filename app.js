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