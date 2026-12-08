Act as an expert Frontend Developer and UI/UX Designer. Create a complete, production-ready static website for GitHub Pages that serves as a "Developer Portfolio & App Privacy Policy Hub".

### CORE TECHNICAL REQUIREMENT (CRITICAL):
GitHub Pages only serves static files. Therefore, you MUST implement client-side URL routing using URL query parameters (e.g., `index.html?app=app-id`) OR URL hashes (e.g., `index.html#app-id`) so that direct links open the exact Privacy Policy and details for a specific app immediately upon page load—NOT a generic page where the user has to manually select an app first.
- If a valid `?app=<id>` or `#<id>` parameter is present in the URL, the page MUST automatically render ONLY that specific application's Privacy Policy, platform badges, and store links, with a subtle "Back to All Apps" button at the top.
- If NO parameter is present (root URL), render the main Developer Portfolio landing page displaying all apps as cards, where clicking any app updates the URL (`history.pushState` or hash) and opens its dedicated Privacy Policy view.
- Include a "Copy Direct Privacy Link" button on each app's privacy view so the developer can easily copy the exact URL to paste into App Store Connect, Google Play Console, and Microsoft Partner Center.

### DATA STRUCTURE:
Create a clean JavaScript configuration object/array `APPS_DATA` at the top of the `<script>` (or in a separate `apps.js` file) with 3 realistic placeholder apps so I can easily edit them later. Each app object must include:
- `id` (slug used in URL, e.g., `focus-timer`, `pixel-notes`, `cloud-sync`)
- `name`, `tagline`, `icon` (use clean inline SVG icons), `lastUpdated`
- `platforms`: array of supported stores with links (`ios`, `macos`, `android`, `windows`)
- `privacyPolicy`: structured sections (Data Collection, Third-Party Services, Permissions, Children's Privacy, Contact Email).

### DESIGN & UI/UX REQUIREMENTS:
- **Modern Aesthetic:** Use a sleek, modern minimalist design inspired by Linear, Vercel, and Apple HIG.
- **Theme:** Dark mode by default with a smooth Dark/Light theme toggle (persisted in `localStorage`), using CSS variables (`--bg`, `--surface`, `--border`, `--text-primary`, `--text-secondary`, `--accent`).
- **Styling:** Glassmorphism sticky header, subtle bento-grid cards, smooth CSS transitions, clean typography (system-ui / Inter), responsive mobile-first layout, and well-formatted readable typography (`max-width: 760px` for privacy policy text).
- **Store Badges:** Create clean, stylized SVG-based store buttons/badges for:
  1. App Store (iOS)
  2. Mac App Store (macOS)
  3. Google Play (Android)
  4. Microsoft Store (Windows)

### DELIVERABLES:
Provide the complete, self-contained code. You can either put everything cleanly in a single `index.html` file (with embedded `<style>` and `<script>`) OR split it into `index.html`, `style.css`, and `app.js`—choose whichever guarantees zero broken paths on GitHub Pages. Do not use any external frameworks, npm packages, or CDNs that might fail; use pure vanilla HTML5, CSS3, and ES6+ JavaScript. Do not leave placeholders like `// TODO` or `...rest of code`. Write the full code.