-- ============================================================================
-- BagCycle Frontend - Quick Reference & File Naming Guide
-- ============================================================================

COMPLETE FOLDER TREE WITH DESCRIPTIONS
=======================================

bagcycle-frontend/
│
├── public/
│   ├── index.html ........................ Entry HTML file
│   └── favicon.ico ....................... Favicon
│
├── src/
│   ├── assets/ ........................... Static files
│   │   ├── images/ ....................... Product, hero images
│   │   ├── icons/ ........................ SVG or icon files
│   │   └── fonts/ ........................ Custom fonts
│   │
│   ├── components/ ....................... Reusable React components
│   │   ├── UI/
│   │   │   ├── Button.jsx ............... Styled button component
│   │   │   ├── Card.jsx ................. Reusable card component
│   │   │   ├── Modal.jsx ................ Modal dialog
│   │   │   ├── Alert.jsx ................ Alert/notification
│   │   │   ├── Badge.jsx ................ Badge component
│   │   │   ├── Input.jsx ................ Input with error handling
│   │   │   ├── Select.jsx ............... Dropdown select
│   │   │   ├── Textarea.jsx ............. Multi-line input
│   │   │   ├── Pagination.jsx ........... Page navigation
│   │   │   ├── Loader.jsx ............... Loading spinner
│   │   │   └── index.js ................. Export all UI components
│   │   │
│   │   ├── Common/
│   │   │   ├── Header.jsx ............... Top navigation header
│   │   │   ├── Footer.jsx ............... Page footer
│   │   │   ├── Navbar.jsx ............... Navigation bar
│   │   │   ├── Sidebar.jsx .............. Admin sidebar menu
│   │   │   ├── MobileMenu.jsx ........... Mobile navigation
│   │   │   ├── Breadcrumb.jsx ........... Breadcrumb navigation
│   │   │   └── index.js ................. Export all common
│   │   │
│   │   ├── Forms/
│   │   │   ├── LoginForm.jsx ............ Login form component
│   │   │   ├── RegisterForm.jsx ......... Registration form
│   │   │   ├── AddressForm.jsx .......... Address form
│   │   │   ├── ProductForm.jsx .......... Product creation/edit
│   │   │   ├── CheckoutForm.jsx ........ Checkout form
│   │   │   └── ReviewForm.jsx ........... Review form
│   │   │
│   │   ├── Product/
│   │   │   ├── ProductCard.jsx .......... Product grid card
│   │   │   ├── ProductGrid.jsx .......... Grid layout
│   │   │   ├── ProductImages.jsx ........ Image carousel
│   │   │   ├── ProductReviews.jsx ....... Reviews section
│   │   │   └── RelatedProducts.jsx ...... Related items
│   │   │
│   │   ├── Order/
│   │   │   ├── OrderCard.jsx ............ Order display card
│   │   │   ├── OrderList.jsx ............ Order list
│   │   │   ├── OrderTimeline.jsx ........ Order status timeline
│   │   │   └── OrderSummary.jsx ......... Order summary
│   │   │
│   │   └── Admin/
│   │       ├── StatsCard.jsx ........... Dashboard stat card
│   │       ├── DataTable.jsx ........... Reusable data table
│   │       ├── Chart.jsx ............... Chart/graph component
│   │       └── AdminHeader.jsx ......... Admin page header
│   │
│   ├── context/ .......................... Global state management
│   │   ├── AuthContext.jsx .............. User authentication state
│   │   ├── CartContext.jsx .............. Shopping cart state
│   │   ├── NotificationContext.jsx ...... Toast notifications state
│   │   └── index.js ..................... Export all contexts
│   │
│   ├── hooks/ ............................ Custom React hooks
│   │   ├── useAuth.js ................... Auth context hook
│   │   ├── useApi.js .................... Generic API fetching
│   │   ├── useCart.js ................... Cart context hook
│   │   ├── useNotification.js ........... Notification hook
│   │   ├── useLocalStorage.js ........... localStorage hook
│   │   ├── useForm.js ................... Form state hook
│   │   └── index.js ..................... Export all hooks
│   │
│   ├── layouts/ .......................... Page layout wrappers
│   │   ├── CustomerLayout.jsx ........... Main customer layout
│   │   ├── AdminLayout.jsx .............. Admin layout with sidebar
│   │   ├── AuthLayout.jsx ............... Centered auth layout
│   │   └── ProtectedRoute.jsx ........... Route protection HOC
│   │
│   ├── pages/ ............................ Full page components
│   │   ├── customer/
│   │   │   ├── Home.jsx ................. Landing/home page
│   │   │   ├── Shop.jsx ................. Product listing page
│   │   │   ├── ProductDetails.jsx ....... Single product view
│   │   │   ├── Cart.jsx ................. Shopping cart page
│   │   │   ├── Checkout.jsx ............ Order checkout page
│   │   │   ├── Orders.jsx ............... Customer orders list
│   │   │   ├── OrderDetails.jsx ......... Single order view
│   │   │   ├── Addresses.jsx ............ Address management
│   │   │   ├── Profile.jsx .............. User profile page
│   │   │   └── index.js ................. Export all customer pages
│   │   │
│   │   ├── admin/
│   │   │   ├── Dashboard.jsx ............ Admin dashboard
│   │   │   ├── Products/
│   │   │   │   ├── ProductsList.jsx ..... List all products
│   │   │   │   ├── AddProduct.jsx ....... Create product
│   │   │   │   └── EditProduct.jsx ...... Edit product
│   │   │   ├── Categories/
│   │   │   │   ├── CategoriesList.jsx ... List categories
│   │   │   │   ├── AddCategory.jsx ...... Create category
│   │   │   │   └── EditCategory.jsx ..... Edit category
│   │   │   ├── Orders/
│   │   │   │   ├── OrdersList.jsx ....... List all orders
│   │   │   │   └── OrderDetails.jsx ..... Order detail view
│   │   │   ├── Statistics.jsx ........... Analytics page
│   │   │   └── index.js ................. Export all admin pages
│   │   │
│   │   ├── auth/
│   │   │   ├── Login.jsx ................ Login page
│   │   │   ├── Register.jsx ............ Registration page
│   │   │   └── ForgotPassword.jsx ....... Password reset
│   │   │
│   │   ├── NotFound.jsx ................. 404 page
│   │   ├── Unauthorized.jsx ............ 403 access denied page
│   │   └── index.js ..................... Export all pages
│   │
│   ├── services/ ......................... API communication layer
│   │   ├── api.js ....................... Axios config & interceptors
│   │   ├── auth.js ...................... Auth API calls
│   │   ├── products.js .................. Product API calls
│   │   ├── categories.js ................ Category API calls
│   │   ├── orders.js .................... Order API calls
│   │   ├── addresses.js ................. Address API calls
│   │   ├── reviews.js ................... Review API calls
│   │   ├── payments.js .................. Payment API calls
│   │   └── index.js ..................... Export all services
│   │
│   ├── utils/ ............................ Utility functions
│   │   ├── constants.js ................. API URLs, enums, etc
│   │   ├── helpers.js ................... Helper functions
│   │   ├── validators.js ................ Form validation rules
│   │   ├── formatters.js ................ Date/price formatting
│   │   └── errorHandler.js .............. Error parsing
│   │
│   ├── styles/ ........................... Global CSS
│   │   ├── index.css .................... Global styles
│   │   ├── tailwind.css ................. Tailwind setup
│   │   └── variables.css ................ CSS variables
│   │
│   ├── App.jsx ........................... Main app component
│   ├── App.css ........................... App-level styles
│   ├── Router.jsx ........................ Route configuration
│   └── main.jsx .......................... Vite entry point
│
├── .env.local ........................... Local environment variables
├── .env.example ......................... Example env file
├── .gitignore ........................... Git ignore rules
├── index.html ........................... HTML template
├── package.json ......................... Dependencies
├── vite.config.js ....................... Vite configuration
├── tailwind.config.js ................... Tailwind configuration
├── postcss.config.js .................... PostCSS configuration
└── README.md ............................ Project documentation


FILE NAMING CONVENTIONS
=======================

React Components:
✓ PascalCase (ProductCard.jsx, LoginForm.jsx)
✓ Descriptive names (not comp.jsx)
✓ Match folder structure if possible
Examples:
  - ProductCard.jsx (UI component)
  - ProductDetails.jsx (page)
  - ProductGrid.jsx (composite component)

JavaScript/Utility Files:
✓ camelCase (formatPrice.js, validateEmail.js)
✓ Descriptive names
Examples:
  - useAuth.js (hook)
  - formatDate.js (utility)
  - errorHandler.js (utility)
  - api.js (service)

Constants:
✓ UPPER_SNAKE_CASE
✓ Group related constants
Examples:
  - API_BASE_URL
  - MAX_PRODUCT_PRICE
  - ORDER_STATUS_OPTIONS

CSS Classes:
✓ lowercase-kebab-case
✓ Utility-first with Tailwind
Examples:
  - .product-card
  - .btn-primary
  - .text-center (Tailwind)

Folders:
✓ lowercase
✓ Plural names (components/, pages/, hooks/)
✓ Descriptive names
Examples:
  - components/
  - product/ (feature subfolder)
  - Forms/ (component type)


DIRECTORY ORGANIZATION BY PURPOSE
==================================

Customer Pages (need to implement):
- pages/customer/Home.jsx ............... Landing page
- pages/customer/Shop.jsx ............... Product listing with filters
- pages/customer/ProductDetails.jsx .... Single product + reviews
- pages/customer/Cart.jsx ............... Shopping cart
- pages/customer/Checkout.jsx ........... Order creation
- pages/customer/Orders.jsx ............ Customer's orders
- pages/customer/OrderDetails.jsx ...... Single order view
- pages/customer/Addresses.jsx ......... Manage shipping addresses
- pages/customer/Profile.jsx ........... User profile management

Admin Pages (need to implement):
- pages/admin/Dashboard.jsx ............ Overview with stats
- pages/admin/Products/ProductsList.jsx List all products
- pages/admin/Products/AddProduct.jsx .. Create new product
- pages/admin/Products/EditProduct.jsx. Edit existing product
- pages/admin/Categories/CategoriesList Categories list
- pages/admin/Orders/OrdersList.jsx ... All orders management
- pages/admin/Statistics.jsx ........... Advanced analytics

Auth Pages (need to implement):
- pages/auth/Login.jsx ................. Login form
- pages/auth/Register.jsx .............. Registration form
- pages/auth/ForgotPassword.jsx ........ Password reset

Common Components (need to implement):
- components/Common/Header.jsx ......... Top navigation
- components/Common/Footer.jsx ......... Page footer
- components/Common/Navbar.jsx ......... Navigation bar
- components/Common/Sidebar.jsx ........ Admin sidebar

UI Components (need to implement):
- components/UI/Button.jsx ............ Styled button
- components/UI/Card.jsx .............. Card container
- components/UI/Input.jsx ............. Form input
- components/UI/Modal.jsx ............. Modal dialog
- components/UI/Alert.jsx ............. Alert message
- components/UI/Loader.jsx ............ Loading spinner

Forms (need to implement):
- components/Forms/LoginForm.jsx ....... Login form
- components/Forms/RegisterForm.jsx ... Register form
- components/Forms/AddressForm.jsx .... Address form
- components/Forms/ProductForm.jsx .... Product form
- components/Forms/ReviewForm.jsx ..... Review form

Product Components (need to implement):
- components/Product/ProductCard.jsx .. Grid card
- components/Product/ProductGrid.jsx .. Grid layout
- components/Product/ProductImages.jsx Image gallery
- components/Product/ProductReviews.jsx Reviews section

Order Components (need to implement):
- components/Order/OrderCard.jsx ....... Order card
- components/Order/OrderList.jsx ....... Orders list
- components/Order/OrderTimeline.jsx .. Status timeline

Admin Components (need to implement):
- components/Admin/StatsCard.jsx ....... Dashboard stat
- components/Admin/DataTable.jsx ....... Data table
- components/Admin/Chart.jsx ........... Chart/graph


SERVICES ORGANIZATION
=====================

Each service file handles one resource:

services/api.js
└─ Axios instance
   ├─ Base configuration
   ├─ Request interceptor (add token)
   └─ Response interceptor (handle 401)

services/auth.js
├─ login(email, password)
├─ register(data)
├─ getCurrentUser()
├─ logout()
└─ forgotPassword(email)

services/products.js
├─ getProducts(params)          [public]
├─ getProduct(id)               [public]
├─ createProduct(data)          [admin]
├─ updateProduct(id, data)      [admin]
├─ deleteProduct(id)            [admin]
├─ addProductImages(id, images) [admin]
└─ deleteProductImage(id, img)  [admin]

services/categories.js
├─ getCategories()              [public]
├─ getCategory(id)              [public]
├─ createCategory(data)         [admin]
├─ updateCategory(id, data)     [admin]
└─ deleteCategory(id)           [admin]

services/orders.js
├─ getOrders(params)            [customer]
├─ getOrder(id)                 [customer]
├─ createOrder(data)            [customer]
├─ cancelOrder(id)              [customer]
├─ getAllOrders(params)         [admin]
├─ updateOrderStatus(id, status) [admin]
├─ cancelOrderAdmin(id)         [admin]
└─ getOrderStatistics()         [admin]

services/addresses.js
├─ getAddresses()               [customer]
├─ getAddress(id)              [customer]
├─ createAddress(data)         [customer]
├─ updateAddress(id, data)     [customer]
├─ deleteAddress(id)           [customer]
└─ setDefaultAddress(id)       [customer]

services/reviews.js
├─ getReviews(productId)        [public]
├─ createReview(productId, data) [customer]
├─ updateReview(productId, id, data) [customer]
└─ deleteReview(productId, id)  [customer]


HOOKS ORGANIZATION
===================

Custom hooks for common logic:

useAuth()
└─ Access AuthContext
   ├─ user
   ├─ isAuthenticated
   ├─ isAdmin
   ├─ login()
   ├─ register()
   └─ logout()

useApi(fetcher, dependencies)
└─ Generic data fetching
   ├─ data
   ├─ loading
   └─ error

useCart()
└─ Access CartContext
   ├─ items
   ├─ total
   ├─ count
   ├─ addItem()
   ├─ removeItem()
   ├─ updateQuantity()
   └─ clear()

useNotification()
└─ Show toast messages
   ├─ showSuccess()
   ├─ showError()
   ├─ showInfo()
   └─ dismiss()

useLocalStorage(key, initial)
└─ Persist to localStorage
   ├─ Read value
   └─ Write value

useForm(initial, onSubmit)
└─ Form state management
   ├─ values
   ├─ errors
   ├─ handleChange()
   ├─ handleSubmit()
   └─ resetForm()


CONTEXT ORGANIZATION
====================

Global state with React Context:

AuthContext
├─ Provider: Wraps entire App
├─ State: user, loading, error
├─ Methods: login(), register(), logout()
└─ Hook: useAuth()

CartContext
├─ Provider: Wraps App or customer pages
├─ State: items, total, count
├─ Methods: addItem(), removeItem(), updateQuantity()
└─ Hook: useCart()

NotificationContext
├─ Provider: Wraps entire App
├─ State: notifications queue
├─ Methods: showSuccess(), showError(), dismiss()
└─ Hook: useNotification()


LAYOUT ORGANIZATION
===================

Different layouts for different page types:

CustomerLayout
├─ Header (navigation)
├─ Main content area
├─ Footer
└─ Used by: Home, Shop, Cart, Orders pages

AdminLayout
├─ Sidebar (menu)
├─ Header (breadcrumb, user)
├─ Main content area
└─ Used by: Dashboard, Products, Orders admin pages

AuthLayout
├─ Centered container
├─ Form content
└─ Used by: Login, Register pages

ProtectedRoute
├─ HOC component
├─ Checks isAuthenticated
├─ Checks isAdmin (if needed)
├─ Redirects to login if not auth
└─ Used by: Admin routes, protected customer routes


ROUTING STRUCTURE
=================

Public Routes:
✓ / - Home
✓ /shop - Shop/Products listing
✓ /login - Login page
✓ /register - Register page

Customer Routes (Protected):
✓ /cart - Shopping cart
✓ /checkout - Checkout page
✓ /orders - Customer's orders
✓ /orders/:id - Order details
✓ /addresses - Manage addresses
✓ /profile - User profile

Admin Routes (Protected + isAdmin):
✓ /admin/dashboard - Dashboard
✓ /admin/products - Products list
✓ /admin/products/create - Create product
✓ /admin/products/:id/edit - Edit product
✓ /admin/categories - Categories list
✓ /admin/orders - Orders list
✓ /admin/orders/:id - Order details
✓ /admin/statistics - Analytics

Error Routes:
✓ /unauthorized - 403 page
✓ /* - 404 page


IMPORT PATHS
============

Without aliases:
import Button from '../../../components/UI/Button'
import { useAuth } from '../hooks/useAuth'

With aliases (recommended):
import Button from '@components/UI/Button'
import { useAuth } from '@hooks/useAuth'
import { loginPage } from '@pages/auth/Login'
import { api } from '@services/api'

Aliases configured in vite.config.js:
@ = src/
@components = src/components/
@pages = src/pages/
@services = src/services/
@hooks = src/hooks/
@context = src/context/
@layouts = src/layouts/
@utils = src/utils/
@assets = src/assets/


COMPONENT STRUCTURE PATTERN
===========================

Typical React component structure:

```javascript
// Imports (React → packages → local)
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@hooks/useAuth'
import Button from '@components/UI/Button'

// Component definition
export default function ComponentName() {
  // Hooks
  const navigate = useNavigate()
  const { user } = useAuth()
  
  // State
  const [state, setState] = useState('')
  
  // Effects
  useEffect(() => {
    // side effects
  }, [])
  
  // Handlers
  const handleClick = () => {
    // handle action
  }
  
  // Render
  return (
    <div className="container">
      {/* JSX */}
    </div>
  )
}
```


ERROR HANDLING PATTERN
======================

API calls should handle errors:

```javascript
try {
  const response = await productService.getProducts()
  // Use response.data.data
} catch (error) {
  if (error.status === 401) {
    // Redirect to login
  } else if (error.status === 403) {
    // Show access denied
  } else {
    // Show generic error
  }
}
```


STYLING PATTERN
===============

Use Tailwind CSS classes:

```javascript
// Good: Utility-first
<div className="flex gap-4 p-6 rounded-lg border border-gray-300">
  <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
    Click me
  </button>
</div>

// Avoid: Custom CSS
<div style={{ display: 'flex', gap: '16px' }}>
  <button style={{ backgroundColor: 'blue' }}>
    Click me
  </button>
</div>
```


PACKAGE ORGANIZATION
====================

key dependencies in package.json:

{
  "dependencies": {
    "react": "^18.x",
    "react-dom": "^18.x",
    "react-router-dom": "^6.x",
    "axios": "^1.x"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.x",
    "vite": "^5.x",
    "tailwindcss": "^3.x",
    "postcss": "^8.x",
    "autoprefixer": "^10.x"
  }
}


PRODUCTION BUILD
================

Optimize for production:

```bash
npm run build        # Creates dist/ folder
npm run preview      # Preview production build locally
```

dist/ folder contains:
- Minified JavaScript
- Optimized CSS
- Compressed assets
- HTML files

Ready to deploy to:
- Netlify
- Vercel
- GitHub Pages
- Traditional web hosting


QUICK START SUMMARY
===================

1. Create Vite project
   npm create vite@latest bagcycle-frontend -- --template react

2. Install dependencies
   npm install axios react-router-dom
   npm install -D tailwindcss postcss autoprefixer

3. Create folder structure (as shown above)

4. Setup configuration
   - tailwind.config.js
   - vite.config.js
   - .env.local

5. Create services (API layer)

6. Create hooks & context (state management)

7. Create layouts (page templates)

8. Create pages (full page components)

9. Create components (reusable UI)

10. Test with backend running

READY TO BUILD! 🚀
