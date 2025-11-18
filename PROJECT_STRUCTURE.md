# Financial Tracking Application - Project Structure

## 📁 Folder Structure

```
src/
├── assets/              # Static assets (images, icons, etc.)
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation bar with user profile
│   └── ProtectedRoute.jsx  # Route protection wrapper
├── pages/              # Page components (routes)
│   ├── Dashboard.jsx   # Main dashboard page
│   ├── Transactions.jsx # Transactions management page
│   ├── Budget.jsx      # Budget tracking page
│   ├── sign-in.jsx     # Sign in page
│   └── sign-up.jsx     # Sign up page
├── layouts/            # Layout components (for future use)
├── hooks/              # Custom React hooks (for future use)
├── utils/              # Utility functions (for future use)
├── App.jsx             # Legacy app component
├── App.css             # Legacy app styles
├── index.css           # Global styles (Tailwind imports)
└── main.jsx            # Application entry point
```

## 🔐 Authentication Flow

1. **Unauthenticated users** accessing `/`, `/dashboard`, `/transactions`, or `/budget` are automatically redirected to `/sign-in`
2. **After signing in**, users are redirected to the dashboard
3. **Profile icon** appears in the top-left corner of the navbar when authenticated
4. Users can **sign out** by clicking the profile icon

## 🛣️ Routes

### Public Routes
- `/sign-in` - Sign in page
- `/sign-up` - Sign up page

### Protected Routes (require authentication)
- `/` - Dashboard (redirects to sign-in if not authenticated)
- `/dashboard` - Dashboard page
- `/transactions` - Transactions management
- `/budget` - Budget tracking

### Catch-all
- `*` - Any other route redirects to `/`

## 🎨 Features

### Current
- ✅ Clerk authentication integration
- ✅ Protected routes with automatic redirect
- ✅ Responsive navbar with profile icon
- ✅ Dashboard with financial overview
- ✅ Transactions list view
- ✅ Budget tracking by category
- ✅ Tailwind CSS styling

### Coming Soon
- 📊 Add/Edit/Delete transactions
- 💰 Budget category management
- 📈 Charts and analytics
- 🔍 Search and filter transactions
- 📱 Mobile responsive improvements

## 🚀 Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   Create a `.env` file with your Clerk publishable key:
   ```
   VITE_CLERK_PUBLISHABLE_KEY=your_key_here
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the local server URL

## 🔧 Tech Stack

- **React 19** - UI framework
- **React Router 7** - Routing
- **Clerk** - Authentication
- **Tailwind CSS 4** - Styling
- **Vite** - Build tool
