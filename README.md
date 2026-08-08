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
<img width="1156" height="743" alt="dashboard" src="https://github.com/user-attachments/assets/2c2cbb1b-6eef-4701-bf2a-3f5bb5db22cc" />




---

## 📤 Upload PDF
<img width="1347" height="863" alt="upload" src="https://github.com/user-attachments/assets/5fd9dce0-6382-4130-8eca-dad0a11ee06a" />



---

## 🤖 AI Summary


<img width="1347" height="863" alt="summery ai" src="https://github.com/user-attachments/assets/2278fbe2-de92-43cc-9485-f1f9fce52d8f" />



---

## 👤 Profile

<img width="1342" height="841" alt="dash_board" src="https://github.com/user-attachments/assets/403cfec4-9ba8-4c88-98c5-79df73e1898c" />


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
https://www.linkedin.com/in/k-lakshmi-a85142384 
LinkedIn
https://www.linkedin.com/in/k-lakshmi-a85142384 
Email
kuruvalakshmi11428@gmail.com

---

# 📄 License

This project is licensed under the MIT License.

---

## ⭐ If you like this project, please consider giving it a Star ⭐ on GitHub!
