-- ============================================================================
-- BagCycle Frontend - Custom Hooks & Context Setup
-- ============================================================================

CUSTOM HOOKS OVERVIEW
=====================

Custom hooks share logic between components.
They're regular JavaScript functions that use React hooks (useState, useEffect).
Hook names must start with "use".


FILE: src/hooks/useAuth.js
===========================

Purpose: Authentication state and methods

```javascript
import { useContext } from 'react';
import { AuthContext } from '@context/AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  
  return context;
};
```

This hook gives components access to:
- user: Current user object
- isAuthenticated: Boolean
- isAdmin: Boolean
- login(email, password): Function
- register(data): Function
- logout(): Function
- loading: Boolean


FILE: src/hooks/useApi.js
==========================

Purpose: Generic data fetching with loading/error states

```javascript
import { useEffect, useState } from 'react';

export const useApi = (fetcher, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetcher();
        if (isMounted) {
          setData(response.data?.data || response.data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'An error occurred');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false; // Cleanup
    };
  }, dependencies);

  return { data, loading, error };
};
```

Usage:
```javascript
import { useApi } from '@hooks/useApi';
import { productService } from '@services';

function ProductList() {
  const { data: products, loading, error } = useApi(
    () => productService.getProducts(),
    []
  );

  if (loading) return <Loader />;
  if (error) return <Alert message={error} />;
  
  return <ProductGrid products={products} />;
}
```


FILE: src/hooks/useCart.js
===========================

Purpose: Shopping cart state and methods

```javascript
import { useContext } from 'react';
import { CartContext } from '@context/CartContext';

export const useCart = () => {
  const context = useContext(CartContext);
  
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  
  return context;
};
```

This hook gives components access to:
- items: Array of cart items
- total: Total price
- count: Total items count
- addItem(product, quantity): Function
- removeItem(productId): Function
- updateQuantity(productId, quantity): Function
- clear(): Function


FILE: src/hooks/useNotification.js
===================================

Purpose: Show toast notifications

```javascript
import { useContext } from 'react';
import { NotificationContext } from '@context/NotificationContext';

export const useNotification = () => {
  const context = useContext(NotificationContext);
  
  if (!context) {
    throw new Error('useNotification must be used within NotificationProvider');
  }
  
  return context;
};
```

This hook gives components access to:
- showSuccess(message): Function
- showError(message): Function
- showInfo(message): Function
- dismiss(id): Function


FILE: src/hooks/useLocalStorage.js
===================================

Purpose: Persist data to localStorage and keep in sync

```javascript
import { useState, useEffect } from 'react';

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
};
```

Usage:
```javascript
const [user, setUser] = useLocalStorage('user', null);

// Read: user
// Write: setUser(newUser)
```


FILE: src/hooks/useForm.js
===========================

Purpose: Form state management (optional, nice to have)

```javascript
import { useState, useCallback } from 'react';

export const useForm = (initialValues, onSubmit) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    setValues(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  }, []);

  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
  }, []);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setIsSubmitting(false);
    }
  }, [values, onSubmit]);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    setValues,
    setErrors,
  };
};
```

Usage:
```javascript
const { values, errors, handleChange, handleSubmit } = useForm(
  { email: '', password: '' },
  async (data) => {
    await authService.login(data.email, data.password);
  }
);

return (
  <form onSubmit={handleSubmit}>
    <input name="email" value={values.email} onChange={handleChange} />
    {errors.email && <span>{errors.email}</span>}
  </form>
);
```


FILE: src/hooks/index.js
========================

Purpose: Export all hooks

```javascript
export { useAuth } from './useAuth';
export { useApi } from './useApi';
export { useCart } from './useCart';
export { useNotification } from './useNotification';
export { useLocalStorage } from './useLocalStorage';
export { useForm } from './useForm';
```

Usage:
```javascript
import { useAuth, useApi, useCart } from '@hooks';
```


CONTEXT IMPLEMENTATION
=====================

FILE: src/context/AuthContext.jsx
==================================

Purpose: Global authentication state

```javascript
import { createContext, useState, useEffect } from 'react';
import { authService } from '@services';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load user on app start
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('authToken');
      if (token) {
        try {
          const response = await authService.getCurrentUser();
          setUser(response.data?.data);
        } catch (err) {
          localStorage.removeItem('authToken');
          setError(err.message);
        }
      }
      setLoading(false);
    };

    loadUser();
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);
      const response = await authService.login(email, password);
      const { user, token } = response.data?.data;
      
      localStorage.setItem('authToken', token);
      setUser(user);
      return user;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (data) => {
    try {
      setLoading(true);
      setError(null);
      const response = await authService.register(data);
      const { user, token } = response.data?.data;
      
      localStorage.setItem('authToken', token);
      setUser(user);
      return user;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setError(null);
  };

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
```


FILE: src/context/CartContext.jsx
==================================

Purpose: Shopping cart state

```javascript
import { createContext, useState, useCallback } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  const addItem = useCallback((product, quantity = 1) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(
        item => item.product_id === product.product_id
      );

      if (existingItem) {
        return prevItems.map(item =>
          item.product_id === product.product_id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...prevItems, { ...product, quantity }];
    });
  }, []);

  const removeItem = useCallback((productId) => {
    setItems(prevItems =>
      prevItems.filter(item => item.product_id !== productId)
    );
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }

    setItems(prevItems =>
      prevItems.map(item =>
        item.product_id === productId
          ? { ...item, quantity }
          : item
      )
    );
  }, [removeItem]);

  const clear = useCallback(() => {
    setItems([]);
  }, []);

  const total = items.reduce(
    (sum, item) => sum + (item.price * item.quantity),
    0
  );

  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    items,
    total,
    count,
    addItem,
    removeItem,
    updateQuantity,
    clear,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
```


FILE: src/context/NotificationContext.jsx
==========================================

Purpose: Toast notification state

```javascript
import { createContext, useState, useCallback } from 'react';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((message, type = 'info', duration = 3000) => {
    const id = Date.now();
    
    setNotifications(prev => [...prev, { id, message, type }]);

    if (duration) {
      setTimeout(() => {
        setNotifications(prev => prev.filter(notif => notif.id !== id));
      }, duration);
    }

    return id;
  }, []);

  const showSuccess = useCallback(
    (message) => addNotification(message, 'success'),
    [addNotification]
  );

  const showError = useCallback(
    (message) => addNotification(message, 'error'),
    [addNotification]
  );

  const showInfo = useCallback(
    (message) => addNotification(message, 'info'),
    [addNotification]
  );

  const dismiss = useCallback((id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  }, []);

  const value = {
    notifications,
    addNotification,
    showSuccess,
    showError,
    showInfo,
    dismiss,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
```


FILE: src/context/index.js
===========================

Purpose: Export all contexts

```javascript
export { AuthContext, AuthProvider } from './AuthContext';
export { CartContext, CartProvider } from './CartContext';
export { NotificationContext, NotificationProvider } from './NotificationContext';
```


USING CONTEXTS IN APP.JSX
=========================

```javascript
import { AuthProvider } from '@context/AuthContext';
import { CartProvider } from '@context/CartContext';
import { NotificationProvider } from '@context/NotificationContext';
import Router from './Router';

function App() {
  return (
    <NotificationProvider>
      <AuthProvider>
        <CartProvider>
          <Router />
        </CartProvider>
      </AuthProvider>
    </NotificationProvider>
  );
}

export default App;
```

Order matters:
1. NotificationProvider (outermost - used by Auth/Cart)
2. AuthProvider (used by protected routes)
3. CartProvider (used by cart pages)
4. Router (uses all providers)


USING HOOKS IN COMPONENTS
==========================

Example 1: Login form
```javascript
import { useAuth } from '@hooks/useAuth';
import { useNotification } from '@hooks/useNotification';

function LoginForm() {
  const { login, loading } = useAuth();
  const { showSuccess, showError } = useNotification();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      showSuccess('Logged in successfully');
      // Navigate to home
    } catch (error) {
      showError(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
    </form>
  );
}
```

Example 2: Protected admin page
```javascript
import { useAuth } from '@hooks/useAuth';
import { useApi } from '@hooks/useApi';
import { orderService } from '@services';

function AdminOrders() {
  const { isAdmin } = useAuth();
  const { data: orders, loading, error } = useApi(
    () => orderService.getAllOrders(),
    []
  );

  if (!isAdmin) {
    return <div>Access Denied</div>;
  }

  if (loading) return <Loader />;
  if (error) return <Alert message={error} />;

  return <OrderTable orders={orders} />;
}
```

Example 3: Add to cart
```javascript
import { useCart } from '@hooks/useCart';
import { useNotification } from '@hooks/useNotification';

function ProductCard({ product }) {
  const { addItem } = useCart();
  const { showSuccess } = useNotification();

  const handleAddToCart = () => {
    addItem(product, 1);
    showSuccess('Added to cart');
  };

  return (
    <div>
      <h3>{product.product_name}</h3>
      <p>${product.price}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
}
```


HOOKS VS CONTEXT
================

When to use Hooks:
✓ Share logic between components
✓ State that doesn't need global access
✓ Reusable logic (fetching, form handling)

When to use Context:
✓ Global state (authentication, cart)
✓ Avoid prop drilling
✓ State needed by many components
✓ State that changes infrequently

This project uses:
- Hooks: useApi, useForm, useLocalStorage (logic sharing)
- Context: Auth, Cart, Notification (global state)
- Combined: useAuth (hook + context) for clean access


BEST PRACTICES
==============

✓ Always provide default values to useContext
✓ Throw error if hook used outside provider
✓ Use useCallback to memoize functions in hooks
✓ Clean up side effects with cleanup functions
✓ Keep hooks focused and single-purpose
✓ Export hooks from index.js for clean imports
✓ Test hooks in isolation with React Testing Library
✓ Use TypeScript types for props (if migrating)


TESTING HOOKS
=============

With React Testing Library:
```javascript
import { render, screen } from '@testing-library/react';
import { renderHook, act } from '@testing-library/react';
import { useCart } from '@hooks/useCart';
import { CartProvider } from '@context/CartContext';

test('useCart adds item to cart', () => {
  const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>;
  const { result } = renderHook(() => useCart(), { wrapper });

  act(() => {
    result.current.addItem({ product_id: 1, price: 100 }, 1);
  });

  expect(result.current.items).toHaveLength(1);
  expect(result.current.total).toBe(100);
});
```


NEXT STEPS
==========

1. Create all hook files in src/hooks/
2. Create all context files in src/context/
3. Create hooks/index.js and context/index.js
4. Wrap App with all providers
5. Test hooks with sample components
6. Create services if not done yet
7. Build layouts that use contexts
8. Create pages that use hooks and services
