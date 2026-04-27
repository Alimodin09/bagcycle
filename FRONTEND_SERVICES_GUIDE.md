-- ============================================================================
-- BagCycle Frontend - API Services Setup Guide
-- ============================================================================

COMPLETE SERVICES LAYER STRUCTURE
==================================

Each service module exports API call functions organized by resource type.
All use the shared api.js (Axios instance) to make requests.


FILE: src/services/api.js
========================

Purpose: Configured Axios instance with interceptors

```javascript
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

// Create Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: Add auth token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: Handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }

    // Parse error message
    const message = error.response?.data?.message || error.message;
    
    return Promise.reject({
      status: error.response?.status,
      message,
      data: error.response?.data,
    });
  }
);

export default api;
```


FILE: src/services/auth.js
==========================

Purpose: Authentication API calls

```javascript
import api from './api';

// User login
export const login = (email, password) => {
  return api.post('/login', { email, password });
};

// User registration
export const register = (data) => {
  return api.post('/register', data);
};

// Get current user profile
export const getCurrentUser = () => {
  return api.get('/user');
};

// Logout (clear token on frontend, backend may not need call)
export const logout = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
};

// Password reset
export const forgotPassword = (email) => {
  return api.post('/forgot-password', { email });
};

// Reset password with token
export const resetPassword = (token, password) => {
  return api.post('/reset-password', { token, password });
};
```


FILE: src/services/products.js
==============================

Purpose: Product-related API calls

```javascript
import api from './api';

// GET all products (public)
export const getProducts = (params = {}) => {
  return api.get('/products', { params });
};
// params: { search, category_id, condition, min_price, max_price, sort_by, page, per_page }

// GET single product (public)
export const getProduct = (productId) => {
  return api.get(`/products/${productId}`);
};

// POST create product (admin only)
export const createProduct = (productData) => {
  return api.post('/admin/products', productData);
};

// PUT update product (admin only)
export const updateProduct = (productId, productData) => {
  return api.put(`/admin/products/${productId}`, productData);
};

// DELETE product (admin only)
export const deleteProduct = (productId) => {
  return api.delete(`/admin/products/${productId}`);
};

// POST add images to product (admin only)
export const addProductImages = (productId, images) => {
  const formData = new FormData();
  images.forEach((image) => {
    formData.append('images[]', image);
  });
  
  return api.post(`/admin/products/${productId}/images`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

// DELETE remove image from product (admin only)
export const deleteProductImage = (productId, imageId) => {
  return api.delete(`/admin/products/${productId}/images/${imageId}`);
};
```


FILE: src/services/categories.js
================================

Purpose: Category-related API calls

```javascript
import api from './api';

// GET all categories (public)
export const getCategories = () => {
  return api.get('/categories');
};

// GET single category (public)
export const getCategory = (categoryId) => {
  return api.get(`/categories/${categoryId}`);
};

// POST create category (admin only)
export const createCategory = (categoryData) => {
  return api.post('/admin/categories', categoryData);
};

// PUT update category (admin only)
export const updateCategory = (categoryId, categoryData) => {
  return api.put(`/admin/categories/${categoryId}`, categoryData);
};

// DELETE category (admin only)
export const deleteCategory = (categoryId) => {
  return api.delete(`/admin/categories/${categoryId}`);
};
```


FILE: src/services/orders.js
=============================

Purpose: Order-related API calls

```javascript
import api from './api';

// GET user's orders (customer)
export const getOrders = (params = {}) => {
  return api.get('/orders', { params });
};
// params: { status, page, per_page }

// GET single order (customer)
export const getOrder = (orderId) => {
  return api.get(`/orders/${orderId}`);
};

// POST create order (customer)
export const createOrder = (orderData) => {
  return api.post('/orders', orderData);
};
// orderData: { address_id, items: [{product_id, quantity}] }

// POST cancel order (customer)
export const cancelOrder = (orderId) => {
  return api.post(`/orders/${orderId}/cancel`);
};

// ============= ADMIN ENDPOINTS =============

// GET all orders (admin)
export const getAllOrders = (params = {}) => {
  return api.get('/admin/orders', { params });
};
// params: { user_id, status, from_date, to_date, page, per_page }

// GET single order details (admin)
export const getOrderDetails = (orderId) => {
  return api.get(`/admin/orders/${orderId}`);
};

// PUT update order status (admin)
export const updateOrderStatus = (orderId, status) => {
  return api.put(`/admin/orders/${orderId}/status`, { order_status: status });
};

// POST cancel order (admin override)
export const cancelOrderAdmin = (orderId) => {
  return api.post(`/admin/orders/${orderId}/cancel`);
};

// GET order statistics (admin)
export const getOrderStatistics = () => {
  return api.get('/admin/orders/statistics/overview');
};
```


FILE: src/services/addresses.js
================================

Purpose: Address-related API calls

```javascript
import api from './api';

// GET all addresses (customer)
export const getAddresses = () => {
  return api.get('/addresses');
};

// GET single address (customer)
export const getAddress = (addressId) => {
  return api.get(`/addresses/${addressId}`);
};

// POST create address (customer)
export const createAddress = (addressData) => {
  return api.post('/addresses', addressData);
};

// PUT update address (customer)
export const updateAddress = (addressId, addressData) => {
  return api.put(`/addresses/${addressId}`, addressData);
};

// DELETE address (customer)
export const deleteAddress = (addressId) => {
  return api.delete(`/addresses/${addressId}`);
};

// POST set address as default (customer)
export const setDefaultAddress = (addressId) => {
  return api.post(`/addresses/${addressId}/set-default`);
};
```


FILE: src/services/reviews.js
==============================

Purpose: Review-related API calls

```javascript
import api from './api';

// GET reviews for product (public)
export const getReviews = (productId, params = {}) => {
  return api.get(`/products/${productId}/reviews`, { params });
};
// params: { rating, page, per_page }

// POST create review (customer)
export const createReview = (productId, reviewData) => {
  return api.post(`/products/${productId}/reviews`, reviewData);
};
// reviewData: { rating, comment }

// PUT update review (customer)
export const updateReview = (productId, reviewId, reviewData) => {
  return api.put(`/products/${productId}/reviews/${reviewId}`, reviewData);
};

// DELETE review (customer)
export const deleteReview = (productId, reviewId) => {
  return api.delete(`/products/${productId}/reviews/${reviewId}`);
};
```


FILE: src/services/index.js
============================

Purpose: Export all services for easy importing

```javascript
export * as authService from './auth';
export * as productService from './products';
export * as categoryService from './categories';
export * as orderService from './orders';
export * as addressService from './addresses';
export * as reviewService from './reviews';
```

Usage:
```javascript
import { authService, productService } from '@services';

await authService.login(email, password);
await productService.getProducts({ search: 'leather' });
```


USAGE EXAMPLES IN COMPONENTS
=============================

Example 1: Simple fetch in useEffect
```javascript
import { useEffect, useState } from 'react';
import { productService } from '@services';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await productService.getProducts();
        setProducts(response.data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {products.map(product => (
        <div key={product.product_id}>{product.product_name}</div>
      ))}
    </div>
  );
}
```

Example 2: Using custom hook (better approach)
```javascript
import { useApi } from '@hooks/useApi';
import { productService } from '@services';

function ProductList() {
  const { data: products, loading, error } = useApi(
    () => productService.getProducts(),
    []
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {products?.map(product => (
        <div key={product.product_id}>{product.product_name}</div>
      ))}
    </div>
  );
}
```

Example 3: POST with error handling
```javascript
import { useNotification } from '@hooks/useNotification';
import { productService } from '@services';

function AddProductForm() {
  const { showSuccess, showError } = useNotification();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {
    try {
      setLoading(true);
      const response = await productService.createProduct(formData);
      showSuccess('Product created successfully');
      // Redirect or refresh list
    } catch (error) {
      showError(error.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```


API RESPONSE FORMAT (from Backend)
==================================

Success Response:
```json
{
  "success": true,
  "data": { ... or [...] },
  "message": "Description",
  "pagination": {
    "total": 100,
    "per_page": 15,
    "current_page": 1,
    "last_page": 7
  }
}
```

Error Response:
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (dev only)"
}
```

So in components, access data with:
```javascript
const response = await productService.getProducts();
const products = response.data.data; // Access nested data
```


ENVIRONMENT VARIABLES
=====================

Create .env.local in project root:
```
VITE_API_URL=http://localhost:8000/api/v1
VITE_APP_NAME=BagCycle
VITE_APP_VERSION=1.0.0
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

For production:
```
VITE_API_URL=https://api.bagcycle.com/api/v1
```


ERROR HANDLING STRATEGY
=======================

In api.js interceptor:
1. Check for 401 (unauthorized) → redirect to login
2. Parse error message from backend
3. Return structured error object

In components:
1. Catch error from service call
2. Show user-friendly message
3. Log error for debugging
4. Provide recovery action

Example:
```javascript
try {
  await productService.createProduct(data);
  showSuccess('Product created');
} catch (error) {
  if (error.status === 400) {
    showError('Please check your input');
  } else if (error.status === 403) {
    showError('You do not have permission');
  } else {
    showError('Something went wrong');
  }
  console.error('Error creating product:', error);
}
```


TESTING SERVICES
================

Use Postman or Thunder Client to test endpoints:

1. Set base URL: http://localhost:8000/api/v1

2. Test public endpoint (no auth):
   GET /categories
   → Should return 200

3. Get auth token:
   POST /login
   Body: { "email": "user@test.com", "password": "password" }
   → Copy token from response

4. Test protected endpoint (with auth):
   GET /orders
   Header: Authorization: Bearer {token}
   → Should return 200

5. Test admin endpoint:
   GET /admin/orders
   Header: Authorization: Bearer {admin_token}
   → Should return 200 if admin, 403 if not


COMMON SERVICE PATTERNS
=======================

Pattern 1: List with filters
```javascript
export const getProducts = (params = {}) => {
  return api.get('/products', { params });
};

// Usage:
await getProducts({ 
  search: 'leather',
  category_id: 1,
  min_price: 1000,
  max_price: 5000
});
```

Pattern 2: Create with nested data
```javascript
export const createOrder = (orderData) => {
  return api.post('/orders', orderData);
};

// Usage:
await createOrder({
  address_id: 1,
  items: [
    { product_id: 1, quantity: 2 },
    { product_id: 3, quantity: 1 }
  ]
});
```

Pattern 3: Upload files
```javascript
export const addProductImages = (productId, images) => {
  const formData = new FormData();
  images.forEach(image => {
    formData.append('images[]', image);
  });
  
  return api.post(`/admin/products/${productId}/images`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

// Usage:
const fileInput = document.getElementById('images');
await addProductImages(productId, fileInput.files);
```

Pattern 4: Custom actions
```javascript
export const cancelOrder = (orderId) => {
  return api.post(`/orders/${orderId}/cancel`);
};

export const setDefaultAddress = (addressId) => {
  return api.post(`/addresses/${addressId}/set-default`);
};
```


SECURITY CONSIDERATIONS
=======================

✓ Token stored in localStorage (accessible via console)
✓ Better: Use httpOnly cookies (requires backend support)
✓ Clear token on 401 response
✓ Don't store sensitive data in state
✓ Validate input before sending
✓ Use HTTPS in production
✓ Implement CSRF protection if needed


NEXT: Custom Hooks
===================

After setting up services, create custom hooks:
1. useAuth() - Authentication and user state
2. useApi() - Generic data fetching
3. useCart() - Shopping cart state
4. useNotification() - Toast notifications

These hooks provide cleaner component code.
