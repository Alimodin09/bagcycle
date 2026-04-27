-- ============================================================================
-- BagCycle Frontend - Complete Setup & Getting Started
-- ============================================================================

COMPLETE IMPLEMENTATION CHECKLIST
==================================

Priority 1 - Core Setup:
☐ Initialize Vite React project
☐ Install dependencies (React Router, Axios, Tailwind)
☐ Create folder structure
☐ Create .env.local with API URL
☐ Update vite.config.js with path aliases
☐ Setup Tailwind CSS

Priority 2 - Services & State:
☐ Create services/api.js (Axios config)
☐ Create all service files (products, orders, etc)
☐ Create context files (Auth, Cart, Notification)
☐ Create custom hooks (useAuth, useApi, etc)
☐ Create index.js files for exports

Priority 3 - Layouts & Routes:
☐ Create layouts (CustomerLayout, AdminLayout)
☐ Create ProtectedRoute component
☐ Create Router component with all routes
☐ Create NotFound page

Priority 4 - Auth Pages:
☐ Create LoginPage component
☐ Create RegisterPage component
☐ Create simple auth forms

Priority 5 - Customer Pages:
☐ Create HomePage
☐ Create ShopPage
☐ Create CartPage
☐ Create OrdersPage

Priority 6 - Admin Pages:
☐ Create AdminDashboard
☐ Create ProductsListPage
☐ Create OrdersListPage

Priority 7 - UI Components:
☐ Create Button, Card, Modal, Input, etc components
☐ Create Header, Footer, Navbar components

Priority 8 - Styling:
☐ Setup Tailwind base styles
☐ Create reusable Tailwind classes
☐ Style all components


STEP-BY-STEP SETUP
==================

1. CREATE VITE PROJECT
-----------------------

```bash
npm create vite@latest bagcycle-frontend -- --template react
cd bagcycle-frontend
npm install
```

2. INSTALL DEPENDENCIES
------------------------

```bash
npm install axios react-router-dom
npm install -D tailwindcss postcss autoprefixer
```

3. SETUP TAILWIND
------------------

```bash
npx tailwindcss init -p
```

Update tailwind.config.js:
```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Create src/styles/tailwind.css:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

4. UPDATE VITE CONFIG
---------------------

vite.config.js:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@services': path.resolve(__dirname, './src/services'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@context': path.resolve(__dirname, './src/context'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@layouts': path.resolve(__dirname, './src/layouts'),
      '@assets': path.resolve(__dirname, './src/assets'),
    },
  },
})
```

5. CREATE FOLDER STRUCTURE
---------------------------

Create all folders as shown in FRONTEND_STRUCTURE.md

6. CREATE ENV FILE
-------------------

Create .env.local in project root:
```
VITE_API_URL=http://localhost:8000/api/v1
VITE_APP_NAME=BagCycle
```

Create .env.example to track required variables:
```
VITE_API_URL=http://localhost:8000/api/v1
VITE_APP_NAME=BagCycle
```

7. CREATE SERVICES
-------------------

Start with services/api.js, then add:
- services/auth.js
- services/products.js
- services/categories.js
- services/orders.js
- services/addresses.js
- services/reviews.js
- services/index.js

See FRONTEND_SERVICES_GUIDE.md for complete code.

8. CREATE HOOKS & CONTEXT
---------------------------

Create hooks/:
- useAuth.js
- useApi.js
- useCart.js
- useNotification.js
- useLocalStorage.js
- index.js

Create context/:
- AuthContext.jsx
- CartContext.jsx
- NotificationContext.jsx
- index.js

See FRONTEND_HOOKS_CONTEXT.md for complete code.

9. CREATE LAYOUTS
------------------

CustomerLayout.jsx - For customer pages
AdminLayout.jsx - For admin pages
AuthLayout.jsx - For auth pages
ProtectedRoute.jsx - HOC for admin routes

10. CREATE PAGES
-----------------

pages/auth/:
- Login.jsx
- Register.jsx

pages/customer/:
- Home.jsx
- Shop.jsx
- ProductDetails.jsx
- Cart.jsx
- Checkout.jsx
- Orders.jsx
- Addresses.jsx

pages/admin/:
- Dashboard.jsx
- Products/ProductsList.jsx
- Orders/OrdersList.jsx

pages/:
- NotFound.jsx

11. CREATE ROUTER
------------------

Router.jsx - Configure React Router with all routes

12. SETUP MAIN.JSX
-------------------

```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/tailwind.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

13. CREATE APP.JSX
-------------------

```javascript
import { AuthProvider } from '@context/AuthContext'
import { CartProvider } from '@context/CartContext'
import { NotificationProvider } from '@context/NotificationContext'
import Router from './Router'

function App() {
  return (
    <NotificationProvider>
      <AuthProvider>
        <CartProvider>
          <Router />
        </CartProvider>
      </AuthProvider>
    </NotificationProvider>
  )
}

export default App
```

14. START DEVELOPMENT
---------------------

```bash
npm run dev
```

Visit http://localhost:5173


EXAMPLE COMPONENTS
==================

FILE: src/pages/auth/Login.jsx
--------------

```javascript
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@hooks/useAuth'
import { useNotification } from '@hooks/useNotification'
import AuthLayout from '@layouts/AuthLayout'
import Button from '@components/UI/Button'
import Input from '@components/UI/Input'

export default function Login() {
  const navigate = useNavigate()
  const { login, loading } = useAuth()
  const { showError, showSuccess } = useNotification()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await login(email, password)
      showSuccess('Welcome back!')
      navigate('/')
    } catch (error) {
      showError(error.message)
    }
  }

  return (
    <AuthLayout>
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-6">Login</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          <Button
            type="submit"
            disabled={loading}
            className="w-full"
          >
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </form>
        
        <p className="mt-4 text-center">
          Don't have an account?{' '}
          <a href="/register" className="text-blue-500 hover:underline">
            Register
          </a>
        </p>
      </div>
    </AuthLayout>
  )
}
```


FILE: src/pages/customer/Shop.jsx
-----------

```javascript
import { useState } from 'react'
import { useApi } from '@hooks/useApi'
import { useCart } from '@hooks/useCart'
import { useNotification } from '@hooks/useNotification'
import { productService } from '@services'
import CustomerLayout from '@layouts/CustomerLayout'
import ProductCard from '@components/Product/ProductCard'
import Loader from '@components/UI/Loader'
import Alert from '@components/UI/Alert'

export default function Shop() {
  const { data: products, loading, error } = useApi(
    () => productService.getProducts(),
    []
  )
  const { addItem } = useCart()
  const { showSuccess } = useNotification()

  const handleAddToCart = (product) => {
    addItem(product, 1)
    showSuccess(`${product.product_name} added to cart`)
  }

  return (
    <CustomerLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Our Products</h1>
        
        {loading && <Loader />}
        {error && <Alert type="error" message={error} />}
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products?.map(product => (
            <ProductCard
              key={product.product_id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>
    </CustomerLayout>
  )
}
```


FILE: src/pages/admin/Dashboard.jsx
-----

```javascript
import { useAuth } from '@hooks/useAuth'
import { useApi } from '@hooks/useApi'
import { orderService } from '@services'
import AdminLayout from '@layouts/AdminLayout'
import StatsCard from '@components/Admin/StatsCard'
import Loader from '@components/UI/Loader'

export default function AdminDashboard() {
  const { isAdmin } = useAuth()
  const { data: stats, loading } = useApi(
    () => orderService.getOrderStatistics(),
    []
  )

  if (!isAdmin) return <div>Access Denied</div>

  return (
    <AdminLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
        
        {loading && <Loader />}
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatsCard
            title="Total Orders"
            value={stats?.total_orders}
          />
          <StatsCard
            title="Revenue"
            value={`$${stats?.revenue}`}
          />
          <StatsCard
            title="Avg Order Value"
            value={`$${stats?.avg_value}`}
          />
          <StatsCard
            title="Pending Orders"
            value={stats?.orders_by_status?.Pending}
          />
        </div>
      </div>
    </AdminLayout>
  )
}
```


FILE: src/Router.jsx
-----------

```javascript
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useAuth } from '@hooks/useAuth'

// Auth Pages
import Login from '@pages/auth/Login'
import Register from '@pages/auth/Register'

// Customer Pages
import Home from '@pages/customer/Home'
import Shop from '@pages/customer/Shop'
import Cart from '@pages/customer/Cart'
import Orders from '@pages/customer/Orders'

// Admin Pages
import AdminDashboard from '@pages/admin/Dashboard'
import AdminProducts from '@pages/admin/Products/ProductsList'

// Error Pages
import NotFound from '@pages/NotFound'
import Unauthorized from '@pages/Unauthorized'

// Protected Route
import ProtectedRoute from '@layouts/ProtectedRoute'

function Router() {
  const { isAuthenticated, isAdmin, loading } = useAuth()

  if (loading) return <div>Loading...</div>

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Customer Routes */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <Orders />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated} isAdmin={isAdmin}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/products"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated} isAdmin={isAdmin}>
              <AdminProducts />
            </ProtectedRoute>
          }
        />

        {/* Error Routes */}
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default Router
```


FILE: src/layouts/ProtectedRoute.jsx
-----

```javascript
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({
  isAuthenticated,
  isAdmin = false,
  children
}) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (isAdmin && !isAuthenticated) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}
```


FILE: src/components/UI/Button.jsx
------

```javascript
export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  ...props
}) {
  const baseClass = 'font-semibold rounded transition-colors'

  const variants = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  }

  const sizes = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${baseClass} ${variants[variant]} ${sizes[size]} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
```


FILE: src/components/UI/Input.jsx
-----

```javascript
export default function Input({
  type = 'text',
  placeholder = '',
  value = '',
  onChange = () => {},
  error = '',
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <div className="w-full">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? 'border-red-500' : 'border-gray-300'
        } ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  )
}
```


FIRST RUN CHECKLIST
===================

After setup, verify:
☐ Vite dev server running: npm run dev
☐ Can access http://localhost:5173
☐ No console errors
☐ Tailwind CSS classes working
☐ Providers wrapping app correctly
☐ Hooks importable without errors
☐ Services can make API calls
☐ Auth context initializing correctly
☐ Router loading pages correctly


COMMON ISSUES & FIXES
=====================

Issue: "Cannot find module '@components'"
Fix: Check vite.config.js aliases match folder structure

Issue: "useAuth must be used within AuthProvider"
Fix: Ensure AuthProvider wraps component in App.jsx

Issue: Tailwind classes not working
Fix: Check tailwind.config.js content includes src/**/*.{js,jsx}

Issue: 401 errors on API calls
Fix: Check localStorage has authToken after login

Issue: CORS errors
Fix: Ensure backend CORS is configured for localhost:5173

Issue: Blank page
Fix: Check main.jsx and App.jsx are correct


DEVELOPMENT WORKFLOW
====================

1. Start backend:
   ```
   cd bagcycle
   php artisan serve
   ```

2. In another terminal, start frontend:
   ```
   cd bagcycle-frontend
   npm run dev
   ```

3. Test in browser:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000/api/v1
   - phpMyAdmin: http://localhost/phpmyadmin

4. Make changes:
   - Edit files in src/
   - Vite auto-refreshes
   - Check console for errors

5. Test API calls:
   - Open browser DevTools
   - Go to Network tab
   - Make API calls and verify response


BUILD FOR PRODUCTION
====================

```bash
npm run build
```

This creates dist/ folder with optimized production build.

Deploy to hosting:
- Netlify: Drop dist/ folder
- Vercel: Connect Git repository
- Traditional hosting: Upload dist/ to web server


PROJECT STRUCTURE COMPLETE ✅
=============================

Now you have:
✓ Clean, scalable folder structure
✓ Services layer for API calls
✓ Custom hooks for shared logic
✓ Context for global state
✓ Protected routes for admin pages
✓ Example components and pages
✓ Tailwind CSS styling
✓ Vite build configuration

Ready to build the frontend! 🚀


NEXT: Build Components
======================

Focus on:
1. Create all UI components (Button, Input, Card, etc)
2. Create shared components (Header, Footer, Navbar)
3. Create feature components (ProductCard, OrderCard, etc)
4. Create all pages with proper structure
5. Implement API integration
6. Style with Tailwind CSS
7. Test with backend


DOCUMENTATION REFERENCE
=======================

See:
- FRONTEND_STRUCTURE.md - Folder organization
- FRONTEND_SERVICES_GUIDE.md - API services setup
- FRONTEND_HOOKS_CONTEXT.md - Hooks and context
- This file - Getting started guide
