# Zovo | Full-Stack Ecommerce Platform

A premium, full-stack multi-vendor ecommerce platform built with **Next.js 15 (App Router)** and **Django REST Framework**. Featuring a modern "Tactile Design" system, real-time cart persistence, and a robust administrative ecosystem.

## 🚀 Key Features

- **Multi-Vendor Ecosystem**: Specialized dashboards for Sellers and Platform Admins.
- **Tactile UI/UX**: High-end design language using Tailwind CSS and Lucide React.
- **Secure Authentication**: JWT-based session management with persistent login states.
- **Advanced State Management**: Redux Toolkit for cart orchestration and product caching.
- **Responsive Architecture**: Fully optimized for mobile, tablet, and desktop experiences.
- **Product Management**: Sophisticated filtering, sorting, and high-impact galleries.

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 15
- **Styling**: Tailwind CSS
- **State**: Redux Toolkit
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

### Backend
- **Framework**: Django & Django REST Framework (DRF)
- **Database**: PostgreSQL (Production ready)
- **Auth**: Simple JWT
- **CORS**: Django CORS Headers

## 📂 Project Structure

```text
/ecommerce-platform
├── /backend        # Django REST API
│   ├── /products   # Inventory & Categories
│   ├── /orders     # Sales & Transaction logic
│   └── /auth       # Custom User & JWT logic
└── /frontend       # Next.js Application
    ├── /app        # App Router & Pages
    ├── /components # UI Design System
    └── /lib        # Redux Slices & API Client
```

## ⚙️ Setup Instructions

### Backend Setup
1. `cd backend`
2. `python -m venv venv`
3. `source venv/bin/activate` (or `venv\Scripts\activate` on Windows)
4. `pip install -r requirements.txt`
5. `python manage.py migrate`
6. `python manage.py runserver`

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## 📄 License
MIT License - Developed by [Akhilesh](https://github.com/Akhileshpookkuttiyil)
