# PDF Vault — Frontend

A React web app for managing and summarizing PDFs using AI.
Built to be wrapped with Capacitor for Android (Play Store).

## Tech Stack

- **Framework** — React 18 + Vite
- **Styling** — Inline styles + DM Sans font
- **Icons** — Tabler Icons
- **HTTP** — Axios
- **Routing** — React Router v6
- **Notifications** — React Hot Toast
- **File Upload** — React Dropzone

## Features

- Login / Signup / Edit profile / Change password
- Upload PDFs with category tagging
- AI summary view with regenerate button
- Category management
- AI settings (auto-summarize toggle)
- Free/Pro plan UI with upgrade flow
- Dark theme, mobile-first design

## Screens

| Screen | Route |
|--------|-------|
| Dashboard | `/` |
| Upload | `/upload` |
| AI Notes | `/ai/:id` |
| Profile | `/profile` |
| Edit Profile | `/profile/edit` |
| Change Password | `/profile/security` |
| Manage Categories | `/profile/categories` |
| AI Settings | `/profile/ai-settings` |
| Upgrade | `/upgrade` |

## Local Setup

```bash
# Clone the repo
git clone https://github.com/kuruvalakshmi11428-coder/pdf-vault-frontend.git
cd pdf-vault-frontend

# Install dependencies
npm install

# Setup environment
echo "VITE_API_URL=http://localhost:8000/api" > .env

# Start dev server
npm run dev
```

## Environment Variables

```env
VITE_API_URL=http://localhost:8000/api
```

## Project Structure

```
src/
├── components/
│   ├── BottomNav.jsx       # Bottom navigation bar
│   ├── PDFCard.jsx         # PDF list card with actions
│   ├── ProtectedRoute.jsx  # Auth guard for routes
│   ├── SearchBar.jsx       # Search input component
│   └── StatCard.jsx        # Dashboard stat card
├── context/
│   └── AuthContext.jsx     # Global auth + plan state
├── pages/
│   ├── Dashboard.jsx       # Home screen with PDF list
│   ├── Upload.jsx          # PDF upload form
│   ├── AISummary.jsx       # AI notes + regenerate
│   ├── Profile.jsx         # User profile screen
│   ├── EditProfile.jsx     # Edit name/email
│   ├── ChangePassword.jsx  # Change password
│   ├── ManageCategories.jsx# Add/delete categories
│   ├── AISettings.jsx      # Auto-summarize toggle
│   └── Upgrade.jsx         # Pro plan upgrade screen
├── services/
│   └── api.js              # All Axios API calls
├── App.jsx                 # Routes + auth shell
└── main.jsx                # React entry point
```

## Deployment

Build for production:

```bash
npm run build
```

Deploy `dist/` folder to Vercel, Netlify, or wrap with Capacitor for Android.

## License

MIT
