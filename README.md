# 🎨 Creative Showcase – Digital Art Gallery & Portfolio

A responsive digital art gallery and portfolio web application where artists can explore featured artwork, manage their personal galleries, upload creative work, and showcase their profiles to the public.

Creative Showcase provides a modern and interactive platform for artists to display their creativity through a beautiful, responsive masonry-style gallery.

> **Project Status:** Frontend implementation completed as a client-side demo. Backend development is currently scaffolded and planned for future implementation.

---

## ✨ Features

### 🏠 1. Home & Featured Gallery
- Responsive navigation bar with login-based menu options.
- Attractive hero section and featured artwork gallery.
- Responsive masonry-style image layout.
- Four-column, three-column, two-column, and single-column layouts based on screen size.
- Interactive hover overlays on artwork.
- About section.
- Paginated artwork feed with a **Load More** button.

### 🔐 2. Authentication System (Demo)
- User login and registration pages.
- Client-side form validation.
- Required field validation.
- Password matching and minimum 8-character password validation.
- Login and signup state management using browser `localStorage`.
- Automatically generated user initials avatars.

### 👤 3. Personal Profile Dashboard
- Personalized user profile with avatar and email information.
- Profile statistics:
  - Images
  - Followers
  - Following
- Artwork upload using drag-and-drop or file selection.
- Add artwork title, description, and tags.
- Personal image gallery.
- Delete uploaded artwork functionality.

### 🌍 4. Public Artist Profile
- View public artist profiles.
- Dynamic profile loading through the `username` URL query parameter.
- Default demo artist profile.
- Interactive Follow/Following button.
- Responsive artist artwork gallery.

---

## 🛠️ Tech Stack

### Frontend (Implemented)

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive layouts |
| JavaScript (ES6) | Application functionality and interactivity |
| LocalStorage | Demo authentication and data persistence |
| Drag & Drop API | Artwork upload interaction |
| Google Fonts (Inter) | Typography |

### Backend (Planned / Scaffolded)

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database object modeling |
| JWT | Authentication |
| Bcrypt.js | Password hashing |
| Multer | File upload handling |
| Cloudinary | Cloud image storage |
| Helmet | Security middleware |
| CORS | Cross-origin resource sharing |
| Morgan | HTTP request logging |
| Express Validator | Input validation |
| Dotenv | Environment configuration |
| Nodemon | Development server |

---

## 📁 Project Structure

```text
Creative_Showcase/
│
├── backend/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── imageController.js
│   │   └── userController.js
│   │
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   │
│   ├── models/
│   │   ├── Image.js
│   │   ├── Like.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── auth.js
│   │   ├── images.js
│   │   └── users.js
│   │
│   ├── utils/
│   │   ├── cloudinary.js
│   │   └── helpers.js
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── creative-showcase/
    ├── index.html
    │
    ├── pages/
    │   ├── login.html
    │   ├── signup.html
    │   ├── profile.html
    │   └── public-profile.html
    │
    ├── scripts/
    │   ├── auth.js
    │   ├── gallery.js
    │   ├── mosaic.js
    │   └── profile.js
    │
    └── styles/
        ├── auth.css
        ├── main.css
        ├── mosaic.css
        └── profile.css
```

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have the following installed:

- Modern web browser (Chrome, Firefox, Edge, etc.).
- Git.
- Visual Studio Code (recommended).
- Python 3 or VS Code Live Server extension (optional).
- Node.js v16 or later (optional, for future backend development).

### 1. Clone the Repository

```bash
git clone https://github.com/siprakundu2004-alt/Creative_Showcase.git
```

### 2. Navigate to the Project Directory

```bash
cd Creative_Showcase
```

### 3. Run the Frontend

Navigate to the frontend folder:

```bash
cd creative-showcase
```

Start a local server using Python:

```bash
python -m http.server 8000
```

Open your browser and visit:

```text
http://localhost:8000
```

Alternatively, open `index.html` directly in your browser or use the VS Code Live Server extension.

### 4. Backend Setup (Future Implementation)

Once the backend source files are implemented, navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

> **Note:** The backend JavaScript files are currently empty scaffolds. The backend server will not work until the Express server, database connection, routes, and controllers are implemented.

---

## 📌 Current Project Status

| Component | Status |
|---|---|
| Responsive Homepage | ✅ Completed |
| Featured Artwork Gallery | ✅ Completed |
| Login & Signup UI | ✅ Completed |
| Demo Authentication | ✅ Completed |
| Personal Profile Dashboard | ✅ Completed |
| Artwork Upload Interface | ✅ Completed |
| Public Artist Profile | ✅ Completed |
| Backend API | 🚧 Planned |
| MongoDB Integration | 🚧 Planned |
| JWT Authentication | 🚧 Planned |
| Cloudinary Integration | 🚧 Planned |

---

## 🔮 Future Improvements / Roadmap

- [ ] Implement the Express.js backend server.
- [ ] Establish MongoDB database connectivity.
- [ ] Create Mongoose models for Users, Images, and Likes.
- [ ] Implement secure JWT-based authentication.
- [ ] Add password hashing using Bcrypt.js.
- [ ] Integrate Multer and Cloudinary for permanent image uploads.
- [ ] Connect frontend pages with backend REST APIs.
- [ ] Implement persistent likes and follow functionality.
- [ ] Add artwork detail modal.
- [ ] Implement search and tag-based filtering.
- [ ] Add profile editing functionality.
- [ ] Improve application security and validation.

---

## ⚠️ Important Notes

- The current frontend is a client-side demonstration and uses browser `localStorage` for demo data.
- Featured gallery images use placeholder images from [Picsum Photos](https://picsum.photos/).
- Uploaded artwork previews currently use temporary object URLs generated through `URL.createObjectURL()`.
- Uploaded image previews are not permanently stored and may reset after a page reload.
- Real database storage, authentication, and cloud image uploads will be available after backend integration.
- Never commit actual `.env` credentials or sensitive configuration details to GitHub.

---

## 📚 Learning Outcomes

Through this project, I explored and practiced:

- Responsive web design using HTML and CSS.
- JavaScript DOM manipulation and ES6 concepts.
- Client-side authentication and form validation.
- Browser LocalStorage and data management.
- Drag-and-drop file upload functionality.
- Responsive masonry gallery layouts.
- Frontend and backend project architecture.
- Planning REST API and database integration.

---

## 👩‍💻 Author

**Sipra Kundu**

- GitHub: [@siprakundu2004-alt](https://github.com/siprakundu2004-alt)

---


⭐ **If you like this project, consider giving it a star!**

Thank you for visiting **Creative Showcase**! 🎨
