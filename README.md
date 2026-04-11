# St. Xavier’s Modern English School Website

Production-style frontend + advanced admin UI scaffold for:
- **School:** St. Xavier’s Modern English School
- **Location:** Basantpur, Siwan, Bihar
- **Classes:** Nursery to Class 8

## Implemented in this upgrade (Frontend + Admin UI)
- Multi-page public website (`frontend/pages/*`) with dedicated CSS and JS per page.
- Flat 2D icon navigation using Font Awesome, fixed navbar, responsive layout.
- Admission and contact forms with validation and sanitization helpers.
- Admin panel with dashboard, admissions, notices, gallery, blog, downloads, messages, settings.
- RBAC-ready UI logic (`staff`, `admin`, `super_admin`) for action visibility/behavior.
- Search, filter, pagination, loaders, toast notifications, empty states, delete confirmation.
- Multi-image preview UI, file upload progress UI, auto-save draft for blog.
- SEO baseline (`meta`, OpenGraph), `sitemap.xml`, and `robots.txt`.
- Session expiry-ready frontend auth state in `localStorage`.

## Run locally
```bash
npm install
npm start
```
Then open `frontend/pages/index.html` or `frontend/pages/login.html`.

> Backend integration (Node/Express/MongoDB/Firebase) can be attached to existing API hooks in `frontend/js/api.js` and `admin-panel/js/api.js` when requested.
