# E-Commerce Application

Full-stack e-commerce application with Node.js/Express backend and React frontend.

## Features

- **User Authentication**: Signup, login with JWT tokens
- **Product Catalog**: Browse products with images and details
- **Shopping Cart**: Add/remove items, update quantities
- **User Profile**: Manage profile and addresses
- **Protected Routes**: Account management pages

## Tech Stack

### Backend
- Node.js + Express
- SQLite (via Sequelize ORM)
- JWT authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router v6
- Axios for API calls
- Context API for state management
- Custom CSS with modern design

## Setup

### Backend

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file:
   ```
   PORT=5001
   JWT_SECRET=your-secret-key-here
   ```

3. Seed database with sample products:
   ```bash
   node seed.js
   ```

4. Start server:
   ```bash
   node index.js
   ```

### Frontend

1. Navigate to frontend:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start dev server:
   ```bash
   npm run dev
   ```

4. Open http://localhost:5173

## API Endpoints

### Auth
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product

### Profile (Protected)
- `GET /api/profile/me` - Get user profile
- `PUT /api/profile` - Update profile

## Database

SQLite database (`database.sqlite`) is created automatically on first run. Re-seed with:
```bash
node seed.js
```

## License

MIT
