# Setup Instructions

## ⚠️ IMPORTANT: Required Steps Before Running

### 1. Create .env File (CRITICAL)
The backend **will not work** without a `.env` file containing your JWT secret.

```bash
# Copy the example file
copy .env.example .env
```

Then edit the `.env` file and change the JWT_SECRET to something secure:
```env
JWT_SECRET=your_super_secret_key_here_change_this_to_something_random
PORT=5001
```

### 2. Install Backend Dependencies
```bash
# From the project root directory
npm install
```

### 3. Seed the Database
```bash
# This creates the database and adds sample products
node seed.js
```

### 4. Start the Backend Server
```bash
node index.js
```
Server should now be running on http://localhost:5001

### 5. Install Frontend Dependencies
```bash
# Open a new terminal and navigate to frontend
cd frontend
npm install
```

### 6. Start the Frontend Development Server
```bash
npm run dev
```
Frontend should now be running on http://localhost:5173

---

## What Was Fixed

### ✅ Authentication Issues
**Problem**: Login and signup were failing  
**Root Cause**: Missing `.env` file with `JWT_SECRET`  
**Solution**: 
- Created `.env.example` template
- Added better error messages to show backend errors
- You must create `.env` file from the example

### ✅ Product Details Not Showing
**Problem**: Clicking on products didn't show details  
**Root Cause**: Using MongoDB field `_id` instead of SQLite field `id`  
**Solution**: Updated `HomePage.jsx` to use correct `id` field

---

## Testing the Fixes

### Test Authentication
1. Make sure backend is running with `.env` file created
2. Go to http://localhost:5173
3. Click "Sign Up"
4. Create an account with email and password
5. You should be redirected to profile setup
6. Try logging out and logging back in

### Test Product Details
1. Go to homepage
2. Click on any product card
3. You should see the product details page with:
   - Product image
   - Product name
   - Description
   - Price
   - "Add to Cart" button

---

## Common Issues

### "Login failed" or "Signup failed"
- **Check**: Is the backend server running?
- **Check**: Did you create the `.env` file?
- **Check**: Open browser DevTools → Network tab to see the actual error

### "Failed to load products"
- **Check**: Is the backend server running on port 5001?
- **Check**: Did you run `node seed.js` to add products?
- **Check**: Is there a `database.sqlite` file in the project root?

### Product details page shows "Not found"
- **Check**: Did you run the seed script?
- **Check**: Is the product ID in the URL a valid number (1-8)?

---

## File Structure
```
inter/
├── .env (YOU MUST CREATE THIS!)
├── .env.example (template provided)
├── database.sqlite (created by seed.js)
├── index.js (backend server)
├── seed.js (database setup)
├── models/ (database models)
├── routes/ (API endpoints)
├── frontend/
│   ├── src/
│   │   ├── pages/ (all pages)
│   │   └── contexts/ (state management)
│   └── package.json
└── TECHNICAL_ARCHITECTURE.md (full documentation)
```

---

## Quick Start (After Initial Setup)

### Backend
```bash
node index.js
```

### Frontend
```bash
cd frontend
npm run dev
```

---

## Need More Details?
See `TECHNICAL_ARCHITECTURE.md` for complete system documentation.
