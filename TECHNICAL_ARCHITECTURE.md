# Technical Architecture Document

## System Overview
This is a full-stack e-commerce web application built with a modern tech stack, featuring a React frontend with glassmorphism design and a Node.js/Express backend with SQLite database.

---

## Architecture Overview

### High-Level Architecture
```
┌─────────────────┐         HTTP/REST API        ┌──────────────────┐
│                 │ ◄──────────────────────────► │                  │
│  React Frontend │                               │  Express Backend │
│   (Vite + SPA)  │                               │    (Node.js)     │
│                 │                               │                  │
└─────────────────┘                               └─────────┬────────┘
                                                            │
                                                            │ Sequelize ORM
                                                            │
                                                  ┌─────────▼────────┐
                                                  │                  │
                                                  │  SQLite Database │
                                                  │  (database.sqlite)│
                                                  │                  │
                                                  └──────────────────┘
```

---

## Frontend Architecture

### Technology Stack
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: Custom CSS with Glassmorphism design
- **State Management**: React Context API

### Project Structure
```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.jsx       # Navigation header
│   │   └── ProtectedOutlet.jsx  # Route protection wrapper
│   ├── contexts/            # Global state management
│   │   ├── AuthContext.jsx  # Authentication state
│   │   └── CartContext.jsx  # Shopping cart state
│   ├── layouts/             # Page layouts
│   │   └── AccountLayout.jsx  # Account pages layout with sidebar
│   ├── pages/               # Route pages
│   │   ├── HomePage.jsx     # Product listing
│   │   ├── ProductDetailsPage.jsx  # Individual product view
│   │   ├── CartPage.jsx     # Shopping cart
│   │   ├── LoginPage.jsx    # User login
│   │   ├── SignupPage.jsx   # User registration
│   │   ├── ProfileSetupPage.jsx  # Initial profile setup
│   │   ├── EditProfilePage.jsx   # Profile editing
│   │   └── EditAddressPage.jsx   # Address management
│   ├── App.jsx              # Root component with routing
│   └── main.jsx             # Application entry point
├── index.html               # HTML template
└── package.json             # Dependencies and scripts
```

### Key Components

#### Context Providers
1. **AuthContext**
   - Manages user authentication state
   - Stores JWT token in localStorage
   - Provides `login()`, `logout()`, and `isLoggedIn` status

2. **CartContext**
   - Manages shopping cart state
   - Stores cart items in localStorage
   - Provides `addToCart()`, `removeFromCart()`, `updateQuantity()`, and `clearCart()`

#### Routing Structure
```
/ (public)                    → HomePage
/product/:id (public)         → ProductDetailsPage
/cart (public)                → CartPage
/login (public)               → LoginPage
/signup (public)              → SignupPage
/profile-setup (public)       → ProfileSetupPage
/account (protected)          → ProtectedOutlet
  /account/profile            → EditProfilePage
  /account/address            → EditAddressPage
```

### Design System
- **Theme**: Modern glassmorphism with purple gradients
- **Colors**: 
  - Background: Linear gradient (purple to pink)
  - Glass cards: Semi-transparent with backdrop blur
  - Text: White/light colors
- **Typography**: Inter font family
- **Components**: Glass effect cards, gradient buttons, glass inputs
- **Responsive**: Optimized for laptop screens (max-width: 1200px)

---

## Backend Architecture

### Technology Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: SQLite
- **ORM**: Sequelize
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **CORS**: Enabled for frontend communication

### Project Structure
```
backend/
├── config/
│   └── db.js                # Database configuration and connection
├── models/
│   ├── User.js              # User model with password hashing
│   ├── Product.js           # Product model
│   └── Profile.js           # User profile model
├── routes/
│   ├── auth.js              # Authentication endpoints
│   ├── products.js          # Product endpoints
│   └── profile.js           # Profile management endpoints
├── middleware/
│   └── authMiddleware.js    # JWT verification middleware
├── seed.js                  # Database seeding script
├── index.js                 # Server entry point
├── .env.example             # Environment variables template
└── package.json             # Dependencies and scripts
```

### Database Schema

#### Users Table
```sql
CREATE TABLE Users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,  -- bcrypt hashed
  createdAt DATETIME,
  updatedAt DATETIME
);
```

#### Products Table
```sql
CREATE TABLE Products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  imageUrl VARCHAR(500),
  createdAt DATETIME,
  updatedAt DATETIME
);
```

#### Profiles Table
```sql
CREATE TABLE Profiles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER UNIQUE NOT NULL,
  fullName VARCHAR(255),
  shippingAddress TEXT,
  billingAddress TEXT,
  phone VARCHAR(50),
  createdAt DATETIME,
  updatedAt DATETIME,
  FOREIGN KEY (userId) REFERENCES Users(id)
);
```

### API Endpoints

#### Authentication Routes (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/signup` | Register new user | No |
| POST | `/login` | Login existing user | No |

**Request/Response Examples:**

```javascript
// POST /api/auth/signup
Request: { email: "user@example.com", password: "password123" }
Response: { token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." }

// POST /api/auth/login
Request: { email: "user@example.com", password: "password123" }
Response: { token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." }
```

#### Product Routes (`/api/products`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | Get all products | No |
| GET | `/:id` | Get product by ID | No |

**Response Example:**

```javascript
// GET /api/products
Response: [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "High-quality wireless headphones...",
    price: 99.99,
    imageUrl: "https://example.com/headphones.jpg"
  },
  // ... more products
]
```

#### Profile Routes (`/api/profile`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | Get current user's profile | Yes |
| PUT | `/` | Update user profile | Yes |

**Request/Response Examples:**

```javascript
// GET /api/profile
Headers: { Authorization: "Bearer <token>" }
Response: {
  id: 1,
  userId: 1,
  fullName: "John Doe",
  shippingAddress: "123 Main St",
  billingAddress: "123 Main St",
  phone: "+1234567890"
}

// PUT /api/profile
Headers: { Authorization: "Bearer <token>" }
Request: {
  fullName: "John Doe",
  shippingAddress: "456 Oak Ave",
  billingAddress: "456 Oak Ave",
  phone: "+1234567890"
}
Response: { message: "Profile updated" }
```

### Authentication Flow

1. **Signup**:
   - User submits email and password
   - Password is hashed using bcryptjs (via Sequelize hook)
   - User record created in database
   - Empty profile record created
   - JWT token generated and returned

2. **Login**:
   - User submits credentials
   - Email verified in database
   - Password compared using bcrypt
   - JWT token generated and returned

3. **Protected Routes**:
   - Frontend stores JWT in localStorage
   - Axios includes token in Authorization header
   - Backend middleware verifies token
   - User ID extracted from token for database queries

### Middleware

#### authMiddleware.js
- Extracts JWT from Authorization header
- Verifies token using JWT_SECRET
- Attaches user ID to request object
- Returns 401 if token is invalid/missing

---

## Data Flow

### Authentication Flow
```
1. User fills signup/login form
2. Frontend sends POST to /api/auth/signup or /login
3. Backend validates credentials
4. Backend hashes password (signup) or verifies hash (login)
5. Backend generates JWT token
6. Frontend stores token in localStorage
7. Frontend redirects to appropriate page
```

### Product Browsing Flow
```
1. User visits homepage
2. Frontend fetches GET /api/products
3. Backend queries Products table
4. Backend returns product array
5. Frontend displays products in grid
6. User clicks product
7. Frontend navigates to /product/:id
8. Frontend fetches GET /api/products/:id
9. Backend returns single product
10. Frontend displays product details
```

### Cart Management Flow
```
1. User clicks "Add to Cart"
2. CartContext stores product in state
3. State persisted to localStorage
4. Cart count updated in header
5. User navigates to cart page
6. Cart items loaded from localStorage
7. User can update quantities or remove items
```

### Profile Management Flow
```
1. User logs in and completes profile setup
2. Frontend sends PUT /api/profile with token
3. authMiddleware verifies token
4. Backend updates profile in database
5. User can later edit via /account/profile
6. Same flow with updated data
```

---

## Security Measures

1. **Password Security**:
   - Passwords hashed with bcryptjs (10 salt rounds)
   - Hashing done automatically via Sequelize hooks
   - Plain passwords never stored

2. **Authentication**:
   - JWT tokens with 7-day expiration
   - Tokens stored in localStorage (client-side)
   - Protected routes require valid token

3. **Authorization**:
   - Middleware validates JWT on protected routes
   - User can only access their own profile data
   - User ID extracted from verified token

4. **CORS**:
   - CORS enabled for frontend communication
   - Configured for development environment

5. **Input Validation**:
   - Required field validation on both frontend and backend
   - Email format validation (HTML5 + backend)
   - SQL injection prevented by Sequelize ORM

---

## Environment Configuration

### Backend (.env)
```env
JWT_SECRET=your_secret_jwt_key_change_this
PORT=5001
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5001
```

---

## Database Management

### Initialization
```bash
# Run from backend directory
node seed.js
```

### Seeding
The `seed.js` script:
1. Syncs database schema (creates tables)
2. Inserts 8 sample products
3. Provides demo data for development

### Sample Products
- Wireless Headphones ($99.99)
- Smart Watch ($199.99)
- Laptop Backpack ($49.99)
- USB-C Hub ($29.99)
- Mechanical Keyboard ($129.99)
- Ergonomic Mouse ($59.99)
- Webcam 1080p ($79.99)
- Portable SSD 1TB ($149.99)

---

## Development Workflow

### Backend Setup
```bash
# Navigate to project root
cd c:/Users/saksh/OneDrive/Desktop/inter

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# Edit .env and set JWT_SECRET

# Seed database
node seed.js

# Start server
node index.js
# Server runs on http://localhost:5001
```

### Frontend Setup
```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file (optional)
echo VITE_API_URL=http://localhost:5001 > .env

# Start development server
npm run dev
# Server runs on http://localhost:5173
```

### Production Build
```bash
# Build frontend
cd frontend
npm run build
# Output in frontend/dist/

# Deploy backend
# Ensure .env has production values
# Use process manager (PM2, systemd)
```

---

## API Communication

### Frontend Axios Configuration
- Base URL: `import.meta.env.VITE_API_URL || 'http://localhost:5001'`
- Token attached via Authorization header for protected routes
- Error handling displays backend error messages

### Request Format
```javascript
// With authentication
axios.get('/api/profile', {
  headers: { Authorization: `Bearer ${token}` }
})

// Without authentication
axios.get('/api/products')
```

---

## State Management

### Authentication State
- **Provider**: AuthContext
- **Storage**: localStorage (key: 'token')
- **Methods**: login(token), logout()
- **State**: token, isLoggedIn

### Cart State
- **Provider**: CartContext
- **Storage**: localStorage (key: 'cart')
- **Methods**: addToCart(product), removeFromCart(id), updateQuantity(id, qty), clearCart()
- **State**: items, itemCount

---

## Error Handling

### Frontend
- Try-catch blocks on all API calls
- Error messages displayed to user
- Specific backend messages shown when available
- Loading states for async operations

### Backend
- Try-catch blocks on all route handlers
- Appropriate HTTP status codes
- Descriptive error messages
- Server error logs to console

---

## Performance Considerations

1. **Database**:
   - SQLite file-based (suitable for small-medium apps)
   - Indexed primary keys
   - Sequelize query optimization

2. **Frontend**:
   - Vite for fast development builds
   - Code splitting via React Router
   - LocalStorage for offline cart/auth persistence

3. **API**:
   - RESTful design
   - Minimal data transfer
   - JWT for stateless authentication

---

## Known Limitations

1. **Scalability**:
   - SQLite not ideal for high-concurrency
   - No horizontal scaling support
   - Single-server architecture

2. **Security**:
   - JWT tokens in localStorage (XSS vulnerable)
   - No refresh token mechanism
   - No rate limiting

3. **Features**:
   - No order processing/checkout
   - No payment integration
   - No admin panel
   - Cart not persisted to database

---

## Future Enhancements

1. **Backend**:
   - Migrate to PostgreSQL/MySQL for scalability
   - Add refresh token mechanism
   - Implement rate limiting
   - Add order management system
   - Payment gateway integration
   - Admin API endpoints

2. **Frontend**:
   - Add checkout flow
   - Implement order history
   - Add product search/filtering
   - Admin dashboard
   - Real-time notifications
   - Better mobile responsiveness

3. **Security**:
   - HTTP-only cookies for tokens
   - CSRF protection
   - Input sanitization
   - Two-factor authentication

4. **DevOps**:
   - Docker containerization
   - CI/CD pipeline
   - Automated testing
   - Monitoring and logging
   - Cloud deployment

---

## Testing Strategy

### Recommended Testing
1. **Backend**:
   - Unit tests for models (Sequelize hooks)
   - Integration tests for routes
   - Authentication middleware tests

2. **Frontend**:
   - Component tests (React Testing Library)
   - Context provider tests
   - E2E tests (Playwright/Cypress)

3. **API**:
   - Postman/Insomnia collections
   - Automated API tests

---

## Deployment Checklist

- [ ] Set strong JWT_SECRET in production .env
- [ ] Configure production database
- [ ] Enable HTTPS
- [ ] Set CORS to specific frontend domain
- [ ] Build frontend for production
- [ ] Configure reverse proxy (nginx)
- [ ] Set up process manager (PM2)
- [ ] Configure logging
- [ ] Set up monitoring
- [ ] Regular database backups

---

## Support and Maintenance

### Logs Location
- Backend: Console output (redirect to file in production)
- Database: `database.sqlite` file

### Common Issues

1. **Login/Signup not working**:
   - Check .env file has JWT_SECRET
   - Verify backend server is running
   - Check browser console for errors
   - Verify network requests in DevTools

2. **Product details not showing**:
   - Ensure products are seeded in database
   - Check product ID in URL matches database IDs
   - Verify API endpoint returns data

3. **Cart not persisting**:
   - Check browser localStorage is enabled
   - Verify CartContext is wrapping App
   - Check for JavaScript errors

---

## Technology Versions

```json
{
  "backend": {
    "node": ">=14.x",
    "express": "^4.x",
    "sequelize": "^6.x",
    "bcryptjs": "^2.x",
    "jsonwebtoken": "^9.x"
  },
  "frontend": {
    "react": "^18.x",
    "react-router-dom": "^6.x",
    "vite": "^5.x",
    "axios": "^1.x"
  },
  "database": {
    "sqlite3": "^5.x"
  }
}
```

---

## Contact and Resources

- **Backend Port**: 5001
- **Frontend Dev Port**: 5173
- **Database File**: `database.sqlite`
- **API Base**: `http://localhost:5001/api`

---

**Document Version**: 1.0  
**Last Updated**: November 2025  
**Author**: Development Team
