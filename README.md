# 🍽️ Food Donation Management System

A full-stack web application that helps reduce food waste by connecting food donors with NGOs, shelters, and people in need. The platform enables donors to list surplus food while receivers can browse and request available donations.

---

## 🚀 Features

### 👤 Authentication
- User Registration & Login
- JWT-based Authentication
- Secure Password Hashing
- Role-Based Access (Donor & Receiver)

### 🍱 Donor Features
- Add Food Donations
- Upload Food Images
- Manage Donations
- View Donation History
- Edit & Delete Food Listings

### 🤝 Receiver Features
- Browse Available Food
- Search & Filter Donations
- Request Food
- Track Request Status
- View Request History

### 📍 Additional Features
- Location-Based Food Listings
- Food Expiry Tracking
- Image Upload using Cloudinary
- Responsive UI
- RESTful APIs
- Secure Authentication

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Tailwind CSS
- React Router
- Axios
- Zustand

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt
- Multer
- Cloudinary

---

# 📂 Project Structure

```
Food-Donation-Management-System/
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

## Clone the Repository

```bash
git clone https://github.com/somayarout/Food-Donation-Management-System.git
```

```bash
cd Food-Donation-Management-System
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name

CLOUDINARY_API_KEY=your_api_key

CLOUDINARY_API_SECRET=your_api_secret
```

Start Backend

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend:

```
http://localhost:5173
```

Backend:

```
http://localhost:5000
```

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/register` | Register User |
| POST | `/api/auth/login` | Login User |
| POST | `/api/auth/logout` | Logout User |
| GET | `/api/auth/profile` | Get Profile |

## Food

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/food` | Get All Food |
| POST | `/api/food/create` | Create Donation |
| PUT | `/api/food/:id` | Update Donation |
| DELETE | `/api/food/:id` | Delete Donation |

## Requests

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/request` | Request Food |
| GET | `/api/request` | Get Requests |
| PUT | `/api/request/:id` | Update Request |

---

# 📸 Screenshots

Add your project screenshots here.

```
screenshots/
├── home.png
├── login.png
├── register.png
├── donor-dashboard.png
├── receiver-dashboard.png
```

---

# 🌟 Future Enhancements

- Google Maps Integration
- QR Code Verification
- AI-based Food Recommendation
- Volunteer Dashboard
- Email Notifications
- Live Chat
- Analytics Dashboard

---

# 🤝 Contributing

1. Fork the repository.
2. Create your feature branch.

```bash
git checkout -b feature-name
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push to the branch.

```bash
git push origin feature-name
```

5. Open a Pull Request.

---

# 👨‍💻 Author

**Somaya Ranjan Rout**

- GitHub: https://github.com/somayarout
- LinkedIn: https://www.linkedin.com/in/somaya-ranjan-rout

---

# 📜 License

This project is licensed under the MIT License.

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.

Together, we can reduce food waste and help those in need. 🍽️❤️
