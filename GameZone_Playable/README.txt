GAMEZONE – ADVANCED PLAYABLE COLLEGE PROJECT
================================================

FEATURES
- Five pages: Home, Games, Community, News and About.
- Four browser games: Tic-Tac-Toe, Snake Rush, Rock Paper Scissors and Memory Match.
- Game library search and category filters.
- News story search.
- Local player profile demo on the Community page (stored only in this browser).
- Theme toggle, back-to-top control, responsive layout and keyboard focus styles.
- Local high-score tracking for Snake, Rock Paper Scissors wins and Memory Match.

SEO INCLUDED
- Unique titles and meta descriptions on every page.
- Open Graph and Twitter metadata.
- Semantic page structure, skip links, descriptive page content and JSON-LD WebSite schema.
- robots.txt, sitemap.xml, favicon and web manifest.
- IMPORTANT: Search for "your-domain.com" and replace it with the actual domain after deployment.
  Until then, canonical URLs and sitemap URLs are placeholders and must not be submitted to search engines.

HOW TO RUN
1. Extract the ZIP file.
2. Open the GameZone_Playable folder in VS Code.
3. Run index.html with Live Server (recommended), or open it in a browser.
4. Open Games to play all four games.

TECHNOLOGIES
HTML5, CSS3 and vanilla JavaScript. No build tools, database or backend required.

IMPORTANT LIMITATIONS
- Community profile is a front-end demonstration saved in localStorage; it is not a real account system and does not sync between devices.
- News and community events are sample static content.
- SEO setup improves crawlability and page metadata, but ranking is not guaranteed. A real domain, hosting, Search Console submission, useful original content and backlinks are needed for production SEO.
- Google Fonts may require internet access; local system font fallbacks are provided.

PROJECT STRUCTURE
GameZone_Playable/
  index.html, games.html, community.html, news.html, about.html
  css/style.css
  js/games.js, js/enhancements.js
  images/favicon.svg
  robots.txt, sitemap.xml, site.webmanifest, README.txt


PLAYER PORTAL FEATURES (DEMO)
- account.html: player registration, login, profile and logout
- community.html: create communities, browse directory, join/leave
- admin.html: demo admin moderation dashboard
- leaderboard.html: local score rankings
- Player scores are submitted from Snake, RPS, Memory Match and Tic-Tac-Toe.

LOGIN AND ADMIN ACCESS
- Run the site using VS Code Live Server (or another localhost/HTTPS server). Do not open the HTML files directly with file:// because browser cryptography and requests may be blocked.
- With js/backend-config.js left blank, local demo accounts are saved only in this browser. Demo admin: admin@gamezone.local / Admin@12345.
- For shared Google Sheets accounts, follow every step in google-apps-script/SETUP.txt. Register a player through account.html. The Google Sheet stores the account; login checks the selected Player/Administrator role.
- A Google Sheets administrator is NOT created automatically. Edit createFirstAdmin() in Code.gs with your own admin email and strong password, run it once, then sign in using that email/password and choose Administrator.
- Paste the deployed Apps Script Web App URL ending in /exec into js/backend-config.js. Do not leave the URL blank if you expect accounts to sync to Google Sheets.
- Login errors are now shown below the form. If it says the Apps Script response is not JSON or cannot be reached, check the deployment settings and /exec URL in SETUP.txt.

SECURITY / DATA LIMITS
The Google Sheets mode performs registration, password verification, role checks, score submission and admin authorization on Apps Script. Keep the spreadsheet private. This is suitable for a college/demo project, not a high-traffic production service. Add stronger password hashing, rate limiting, server-side score validation and abuse protection before production use. Local demo mode is not secure and does not sync between browsers.
