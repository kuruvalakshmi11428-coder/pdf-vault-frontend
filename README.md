# 📚 PDF Vault – AI Powered PDF Management System (Frontend)

> A modern AI-powered PDF management web application built with **React + Vite** that allows users to upload PDFs, organize documents, generate AI summaries, and manage their personal digital library.

---

## 🚀 Project Overview

PDF Vault is a full-stack application designed to simplify document management using Artificial Intelligence.

Users can:

- 📄 Upload PDF documents
- 🤖 Generate AI-powered summaries
- 📂 Organize PDFs into categories
- 🔍 Search documents instantly
- 👤 Manage profile and account settings
- 🌙 Enjoy a clean dark-themed mobile-first interface

This project is built to be deployed as a web application and can also be converted into an Android application using Capacitor.

---

# 📸 Screenshots

## 🏠 Dashboard

![Dashboard](screenshots/dashboard.png)

---

## 📤 Upload PDF

![Upload](screenshots/upload.png)

---

## 🤖 AI Summary

![AI Summary](screenshots/summary.png)

---

## 👤 Profile

![Profile](screenshots/profile.png)

---

# 🎥 Demo Video

Watch the complete application demo here:

**Demo Link**

(Add your YouTube or Google Drive video link)

---

# ✨ Features

✅ Secure Login & Registration

✅ Upload PDF Documents

✅ AI-powered PDF Summaries

✅ Category Management

✅ Dashboard Statistics

✅ Search PDFs

✅ User Profile Management

✅ Change Password

✅ AI Settings

✅ Free / Pro UI

✅ Mobile-first Responsive Design

✅ Dark Theme

✅ REST API Integration

---

# 🏗️ System Architecture

```
React Frontend
        │
        ▼
Laravel REST API
        │
        ▼
SQLite Database
        │
        ▼
Groq AI API
        │
        ▼
AI Summary
```

---

# 🛠 Tech Stack

| Technology | Description |
|------------|-------------|
| React 18 | Frontend Framework |
| Vite | Build Tool |
| React Router DOM | Routing |
| Axios | API Communication |
| React Dropzone | PDF Upload |
| React Hot Toast | Notifications |
| Tabler Icons | UI Icons |
| CSS | Styling |
| DM Sans | Typography |

---

# 📂 Folder Structure

```
src
│
├── assets
│
├── components
│   ├── BottomNav.jsx
│   ├── PDFCard.jsx
│   ├── ProtectedRoute.jsx
│   ├── SearchBar.jsx
│   └── StatCard.jsx
│
├── context
│   └── AuthContext.jsx
│
├── pages
│   ├── Dashboard.jsx
│   ├── Upload.jsx
│   ├── AISummary.jsx
│   ├── Profile.jsx
│   ├── EditProfile.jsx
│   ├── ChangePassword.jsx
│   ├── ManageCategories.jsx
│   ├── AISettings.jsx
│   └── Upgrade.jsx
│
├── services
│   └── api.js
│
├── App.jsx
└── main.jsx
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/pdf-vault-frontend.git
```

Go into the project

```bash
cd pdf-vault-frontend
```

Install dependencies

```bash
npm install
```

Create the environment file

```env
VITE_API_URL=http://localhost:8000/api
```

Run the development server

```bash
npm run dev
```

---

# 🌐 Environment Variables

Create a `.env` file in the project root.

```env
VITE_API_URL=http://localhost:8000/api
```

---

# 📱 Application Screens

| Screen | Route |
|----------|-----------|
| Dashboard | / |
| Upload PDF | /upload |
| AI Summary | /ai/:id |
| Profile | /profile |
| Edit Profile | /profile/edit |
| Change Password | /profile/security |
| Categories | /profile/categories |
| AI Settings | /profile/ai-settings |
| Upgrade Plan | /upgrade |

---

# 📦 Build for Production

```bash
npm run build
```

The production files will be generated inside the **dist/** folder.

These files can be deployed to:

- Vercel
- Netlify
- Firebase Hosting
- GitHub Pages
- Capacitor (Android App)

---

# 🚀 Future Improvements

- 📄 OCR Support
- 🎤 Voice Summary
- 🌐 Multi-language AI Summaries
- ☁ Cloud Backup
- 📚 PDF Annotation
- 🔖 Bookmark Pages
- 📤 Share AI Notes
- 📱 Android Application
- 🍎 iOS Application
- 🔍 Advanced Search Filters

---

# 🤖 AI Integration

Current AI Provider:

- Groq API

Future Support:

- OpenAI GPT
- Google Gemini
- Claude AI
- Mistral AI

---

# 📌 Project Status

🟢 Active Development

Upcoming Features:

- Export Notes
- PDF Sharing
- Offline Reading
- Cloud Synchronization

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository

2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Added new feature"
```

4. Push the branch

```bash
git push origin feature-name
```

5. Open a Pull Request

---

# 👨‍💻 Author

**Kuruva Lakshmi**

B.Tech Computer Science Engineering

📍 Hyderabad, Telangana, India

GitHub

(Add your GitHub Link)

LinkedIn

(Add your LinkedIn Link)

Portfolio

(Add Portfolio Link)

Email

(Add Email)

---

# 📄 License

This project is licensed under the MIT License.

---

## ⭐ If you like this project, please consider giving it a Star ⭐ on GitHub!
