-- ============================================================================
-- BagCycle Frontend - Recommended Folder Structure & Setup Guide
-- ============================================================================

RECOMMENDED FOLDER TREE
=======================

```
bagcycle-frontend/
├── public/
│   ├── favicon.ico
│   └── index.html
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── logo.png
│   │   │   ├── hero/
│   │   │   └── placeholder/
│   │   ├── icons/
│   │   └── fonts/
│   │
│   ├── components/
│   │   ├── UI/
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Alert.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Select.jsx
│   │   │   ├── Textarea.jsx
│   │   │   ├── Pagination.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── index.js (export all UI components)
│   │   │
│   │   ├── Common/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── MobileMenu.jsx
│   │   │   ├── Breadcrumb.jsx
│   │   │   └── index.js
│   │   │
│   │   ├── Forms/
│   │   │   ├── LoginForm.jsx
│   │   │   ├── RegisterForm.jsx
│   │   │   ├── AddressForm.jsx
│   │   │   ├── ProductForm.jsx
│   │   │   ├── CheckoutForm.jsx
│   │   │   └── ReviewForm.jsx
│   │   │
│   │   ├── Product/
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductGrid.jsx
│   │   │   ├── ProductImages.jsx
│   │   │   ├── ProductReviews.jsx
│   │   │   └── RelatedProducts.jsx
│   │   │
│   │   ├── Order/
│   │   │   ├── OrderCard.jsx
│   │   │   ├── OrderList.jsx
│   │   │   ├── OrderTimeline.jsx
│   │   │   └── OrderSummary.jsx
│   │   │
│   │   └── Admin/
│   │       ├── StatsCard.jsx
│   │       ├── DataTable.jsx
│   │       ├── Chart.jsx
│   │       └── AdminHeader.jsx
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   └── NotificationContext.jsx
│   │
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useApi.js
│   │   ├── useCart.js
│   │   ├── useNotification.js
│   │   └── useLocalStorage.js
│   │
│   ├── layouts/
│   │   ├── CustomerLayout.jsx
│   │   ├── AdminLayout.jsx
│   │   ├── AuthLayout.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── pages/
│   │   ├── customer/
│   │   │   ├── Home.jsx
│   │   │   ├── Shop.jsx
│   │   │   ├── ProductDetails.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Orders.jsx
│   │   │   ├── OrderDetails.jsx
│   │   │   ├── Addresses.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── index.js
│   │   │
│   │   ├── admin/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Products/
│   │   │   │   ├── ProductsList.jsx
│   │   │   │   ├── AddProduct.jsx
│   │   │   │   └── EditProduct.jsx
│   │   │   ├── Categories/
│   │   │   │   ├── CategoriesList.jsx
│   │   │   │   ├── AddCategory.jsx
│   │   │   │   └── EditCategory.jsx
│   │   │   ├── Orders/
│   │   │   │   ├── OrdersList.jsx
│   │   │   │   └── OrderDetails.jsx
│   │   │   ├── Statistics.jsx
│   │   │   └── index.js
│   │   │
│   │   ├── auth/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── ForgotPassword.jsx
│   │   │
│   │   ├── NotFound.jsx
│   │   ├── Unauthorized.jsx
│   │   └── index.js
│   │
│   ├── services/
│   │   ├── api.js (Axios instance + configuration)
│   │   ├── auth.js (Login, register, logout)
│   │   ├── products.js (Product CRUD)
│   │   ├── categories.js (Category CRUD)
│   │   ├── orders.js (Order CRUD)
│   │   ├── addresses.js (Address CRUD)
│   │   ├── reviews.js (Review CRUD)
│   │   ├── payments.js (Payment handling)
│   │   └── index.js (Export all services)
│   │
│   ├── utils/
│   │   ├── constants.js (API URLs, status values, etc)
│   │   ├── helpers.js (Utility functions)
│   │   ├── validators.js (Form validation)
│   │   ├── formatters.js (Date, price formatting)
│   │   └── errorHandler.js
│   │
│   ├── styles/
│   │   ├── index.css (Global styles)
│   │   ├── tailwind.css (Tailwind imports)
│   │   └── variables.css (Custom CSS variables)
│   │
│   ├── App.jsx (Main app component)
│   ├── App.css (App-level styles)
│   └── main.jsx (Vite entry point)
│
├── .env.example
├── .env.local (local environment variables)
├── .gitignore
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```


FOLDER STRUCTURE EXPLANATION
=============================

1. PUBLIC/
   Purpose: Static files served directly
   Contains: favicon, robots.txt, manifest.json
   Note: Generally not used much in modern SPAs

2. SRC/ASSETS/
   Purpose: Static assets (images, icons, fonts)
   images/: Product images, hero images, placeholder images
   icons/: SVG icons or icon files
   fonts/: Custom fonts (if not using Google Fonts)
   Best Practice: Organize by feature/feature-type

3. SRC/COMPONENTS/
   Purpose: Reusable React components
   
   UI/ - Dumb/Presentational components:
   - Button, Card, Modal, Input, Select, etc.
   - No business logic, receive props only
   - Highly reusable across the app
   - Styled with Tailwind CSS classes passed as props
   
   Common/ - Navigation & layout components:
   - Header, Footer, Navbar, Sidebar
   - Used on multiple pages
   - May contain state, but minimal
   
   Forms/ - Form components:
   - LoginForm, RegisterForm, AddressForm
   - Encapsulate form logic (validation, submission)
   - Use UI components internally
   
   Product/ - Product-specific components:
   - ProductCard, ProductGrid, ProductReviews
   - Reused on shop and admin pages
   
   Order/ - Order-specific components:
   - OrderCard, OrderList, OrderTimeline
   
   Admin/ - Admin-specific components:
   - StatsCard, DataTable, Chart
   - Only used in admin pages

4. SRC/CONTEXT/
   Purpose: Global state management using React Context
   
   AuthContext: User authentication state
   CartContext: Shopping cart state
   NotificationContext: Toast/notification state
   
   Why Context instead of Redux?
   - Simpler for small-medium apps
   - Less boilerplate
   - Built into React
   - Good for: Auth, Cart, Theme, Notifications

5. SRC/HOOKS/
   Purpose: Custom React hooks to share logic
   
   useAuth(): Access auth context, user, login/logout
   useApi(): Handle API calls with loading/error states
   useCart(): Access cart context and methods
   useNotification(): Show notifications
   useLocalStorage(): Persist data to localStorage

6. SRC/LAYOUTS/
   Purpose: Page layout wrappers
   
   CustomerLayout: Main layout for customer pages
   AdminLayout: Sidebar + main layout for admin pages
   AuthLayout: Centered layout for login/register
   ProtectedRoute: HOC to protect admin routes

7. SRC/PAGES/
   Purpose: Full page components
   Organized by role (customer/, admin/)
   One file per page/route
   Example: pages/customer/Home.jsx
   
   Customer pages:
   - Home: Landing page with featured products
   - Shop: Product listing with filters
   - ProductDetails: Single product view + reviews
   - Cart: Shopping cart management
   - Checkout: Order creation
   - Orders: View customer's orders
   - OrderDetails: Single order details
   - Addresses: Manage shipping addresses
   - Profile: User profile management
   
   Admin pages:
   - Dashboard: Stats overview
   - ProductsList: List all products (with filters)
   - AddProduct: Create new product
   - EditProduct: Edit existing product
   - CategoriesList: List and manage categories
   - OrdersList: View all orders
   - OrderDetails: Detailed order view with status update
   - Statistics: Advanced analytics

8. SRC/SERVICES/
   Purpose: API communication layer (Axios)
   Each file handles one resource type
   
   api.js:
   - Axios instance configuration
   - Base URL, headers, interceptors
   - Auth token management
   - Error handling
   
   auth.js:
   - login(email, password)
   - register(data)
   - logout()
   - getCurrentUser()
   
   products.js:
   - getProducts(filters) - with search, sort, pagination
   - getProduct(id)
   - createProduct(data) - admin only
   - updateProduct(id, data) - admin only
   - deleteProduct(id) - admin only
   
   Similar structure for:
   - categories.js
   - orders.js
   - addresses.js
   - reviews.js

9. SRC/UTILS/
   Purpose: Utility functions and constants
   
   constants.js: API URLs, status options, error messages
   helpers.js: formatPrice(), calculateTotal(), etc
   validators.js: Email, phone, password validation
   formatters.js: formatDate(), formatCurrency()
   errorHandler.js: Parse API errors

10. SRC/STYLES/
    Purpose: Global CSS
    
    index.css: Global styles
    tailwind.css: Tailwind directives and customizations
    variables.css: CSS variables (colors, spacing, etc)


NAMING CONVENTIONS
==================

Files:
✓ React components: PascalCase (ProductCard.jsx)
✓ Utilities/hooks: camelCase (useAuth.js, formatPrice.js)
✓ Constants: UPPER_SNAKE_CASE (API_BASE_URL)
✓ CSS classes: lowercase-kebab-case (product-card, btn-primary)

Variables:
✓ States: camelCase (isLoading, userData)
✓ Constants: UPPER_SNAKE_CASE (MAX_PRICE)
✓ Event handlers: onXxx (onClick, onSubmit)
✓ API response fields: Match backend (user_id, product_id)

Components:
✓ Page components: {Name}Page.jsx or just {Name}.jsx
✓ Layout components: {Name}Layout.jsx
✓ Feature components: {Feature}{Component}.jsx
✓ Generic UI: {Component}.jsx

Folders:
✓ Always lowercase: components/, pages/, services/
✓ Feature folders: order/, product/, admin/
✓ Plural for collections: components/, pages/, hooks/


API SERVICE ORGANIZATION
========================

Structure: services/api.js (base) + service modules

1. services/api.js
   ```javascript
   import axios from 'axios';
   
   const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';
   
   const api = axios.create({
     baseURL: API_BASE_URL,
     headers: {
       'Content-Type': 'application/json',
     },
   });
   
   // Add token to every request
   api.interceptors.request.use((config) => {
     const token = localStorage.getItem('authToken');
     if (token) {
       config.headers.Authorization = `Bearer ${token}`;
     }
     return config;
   });
   
   // Handle 401 responses
   api.interceptors.response.use(
     (response) => response,
     (error) => {
       if (error.response?.status === 401) {
         // Clear token, redirect to login
       }
       return Promise.reject(error);
     }
   );
   
   export default api;
   ```

2. services/products.js
   ```javascript
   import api from './api';
   
   export const getProducts = (params) => 
     api.get('/products', { params });
   
   export const getProduct = (id) => 
     api.get(`/products/${id}`);
   
   export const createProduct = (data) => 
     api.post('/admin/products', data);
   
   export const updateProduct = (id, data) => 
     api.put(`/admin/products/${id}`, data);
   
   export const deleteProduct = (id) => 
     api.delete(`/admin/products/${id}`);
   ```

3. Usage in components:
   ```javascript
   import { getProducts } from '../services/products';
   import { useApi } from '../hooks/useApi';
   
   function Shop() {
     const { data: products, loading, error } = useApi(
       () => getProducts({ category_id: 1 }),
       []
     );
     
     return (
       <div>
         {loading && <Loader />}
         {error && <Alert type="error" message={error} />}
         <ProductGrid products={products} />
       </div>
     );
   }
   ```


SUGGESTED HOOKS
===============

useAuth()
- Get current user
- Check if authenticated
- Check if admin
- Login/logout/register

useApi(fetcher, dependencies)
- Wrapper around useState + useEffect
- Handles loading, error, data states
- Auto-cleanup

useCart()
- Get cart items
- Add/remove items
- Calculate totals

useNotification()
- Show success/error messages
- Auto-hide after delay

useLocalStorage(key, defaultValue)
- Persist data to localStorage
- Sync with state


CONTEXT/STATE APPROACH
======================

Recommended: Context API (simple and sufficient)
Alternative: Zustand (if app grows, smaller library)
Avoid: Redux (overkill for this size)

AuthContext:
- Provider wraps entire App
- Manages: user, isAuthenticated, isAdmin, loading
- Methods: login(), logout(), register()

CartContext:
- Provider wraps App or just customer pages
- Manages: cart items, total, count
- Methods: addItem(), removeItem(), updateQuantity(), clear()

NotificationContext:
- Provider wraps App
- Manages: notifications queue
- Methods: showSuccess(), showError(), dismiss()


DIRECTORY ORGANIZATION SUMMARY
==============================

By Function (Recommended for this project):
- components/ contains all UI components
- pages/ contains all pages organized by role
- services/ contains API calls organized by resource
- context/ contains all global state
- hooks/ contains all custom hooks

Advantages:
✓ Clear separation of concerns
✓ Easy to find related code
✓ Scales well
✓ Follows React best practices

By Feature (Alternative):
- features/products/components/
- features/products/pages/
- features/products/services/
- features/products/hooks/

Use this only when project is very large


IMPORT PATH TIPS
================

Without path aliases (current setup):
import Component from '../components/UI/Button'
import { useAuth } from '../../hooks/useAuth'

With vite.config.js path aliases (recommended):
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

Then use:
import Button from '@components/UI/Button'
import { useAuth } from '@hooks/useAuth'


EMPTY PLACEHOLDER STRUCTURE
===========================

All folders and key files needed to start:

components/
├── UI/
│   └── .gitkeep
├── Common/
│   └── .gitkeep
├── Forms/
│   └── .gitkeep
├── Product/
│   └── .gitkeep
├── Order/
│   └── .gitkeep
└── Admin/
    └── .gitkeep

pages/
├── customer/
│   └── .gitkeep
├── admin/
│   └── .gitkeep
└── auth/
    └── .gitkeep

services/
└── .gitkeep

context/
└── .gitkeep

hooks/
└── .gitkeep

layouts/
└── .gitkeep

utils/
└── .gitkeep

assets/
├── images/
│   └── .gitkeep
├── icons/
│   └── .gitkeep
└── fonts/
    └── .gitkeep


PROJECT SETUP COMMANDS
======================

1. Create Vite React project:
   npm create vite@latest bagcycle-frontend -- --template react

2. Install dependencies:
   cd bagcycle-frontend
   npm install

3. Install additional packages:
   npm install axios react-router-dom

4. Install Tailwind CSS:
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p

5. Update tailwind.config.js:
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

6. Add to src/index.css:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

7. Create folder structure as shown above

8. Create .env.local:
   ```
   VITE_API_URL=http://localhost:8000/api/v1
   VITE_APP_NAME=BagCycle
   ```

9. Start development:
   npm run dev


SCALABILITY CONSIDERATIONS
==========================

✓ This structure scales well up to 50+ pages
✓ Clear separation makes it easy to add new features
✓ Services layer allows easy API changes
✓ Context API works up to medium complexity
✓ Hooks promote code reuse

If app grows very large (100+ pages):
- Consider Zustand or Context for state
- Break components into smaller feature folders
- Add feature-based organization
- Consider code splitting


KEY FILES TO CREATE FIRST
=========================

Priority 1 (Core Infrastructure):
1. .env.local - API configuration
2. vite.config.js - Path aliases
3. tailwind.config.js - Tailwind setup
4. src/main.jsx - Entry point
5. src/App.jsx - Main component

Priority 2 (State & API):
6. src/context/AuthContext.jsx
7. src/services/api.js
8. src/hooks/useAuth.js

Priority 3 (Layouts):
9. src/layouts/CustomerLayout.jsx
10. src/layouts/AdminLayout.jsx

Priority 4 (Pages):
11. src/pages/auth/Login.jsx
12. src/pages/customer/Home.jsx
13. src/pages/admin/Dashboard.jsx

Priority 5 (Components):
14. src/components/UI/Button.jsx
15. src/components/Common/Header.jsx


BEST PRACTICES
==============

✓ Keep components small and focused
✓ Use index.js files to export multiple items
✓ Move business logic to custom hooks
✓ Use services for all API calls
✓ Keep styles in components using Tailwind classes
✓ Use PropTypes for type checking (or migrate to TypeScript later)
✓ Organize imports by: React → packages → local
✓ Use meaningful commit messages
✓ Create .gitignore before first commit


NEXT STEPS
==========

1. Create folder structure
2. Set up Vite configuration
3. Set up Tailwind CSS
4. Create AuthContext and useAuth hook
5. Create API service with Axios
6. Create main layouts
7. Create auth pages (Login, Register)
8. Create customer pages (Home, Shop, Cart)
9. Create admin pages (Dashboard, Products)
10. Test API integration


SUMMARY
=======

Structure Type: Feature-based by role (customer/admin)
State Management: React Context API
API Layer: Axios service modules
Styling: Tailwind CSS
Build Tool: Vite
Scalability: Good up to 50+ pages

This structure is:
✓ Simple and beginner-friendly
✓ Follows React best practices
✓ Scalable for medium-sized apps
✓ Easy to onboard new developers
✓ Clear separation of concerns
