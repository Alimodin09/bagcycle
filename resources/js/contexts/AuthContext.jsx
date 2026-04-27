import { createContext, useEffect, useMemo, useState } from 'react';
import * as authService from '../services/authService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('authToken'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      const storedToken = localStorage.getItem('authToken');
      const storedUser = localStorage.getItem('user');

      if (!storedToken) {
        if (isMounted) {
          setLoading(false);
        }
        return;
      }

      // Show cached user quickly while verifying with API.
      if (storedUser && isMounted) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          localStorage.removeItem('user');
        }
      }

      try {
        const response = await authService.getUser();
        const apiUser = response.user;

        if (isMounted) {
          setUser(apiUser);
          setToken(storedToken);
        }

        localStorage.setItem('user', JSON.stringify(apiUser));
      } catch {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');

        if (isMounted) {
          setUser(null);
          setToken(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogin = async (payload) => {
    const response = await authService.login(payload);

    localStorage.setItem('authToken', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));

    setToken(response.token);
    setUser(response.user);

    return response;
  };

  const handleRegister = async (payload) => {
    const response = await authService.register(payload);

    localStorage.setItem('authToken', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));

    setToken(response.token);
    setUser(response.user);

    return response;
  };

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch {
      // Ignore API errors and still clear local session.
    } finally {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      setToken(null);
      setUser(null);
    }
  };

  const value = useMemo(() => {
    const role = user?.role ?? 'customer';

    return {
      user,
      token,
      loading,
      isAuthenticated: Boolean(token),
      isAdmin: role === 'admin',
      login: handleLogin,
      register: handleRegister,
      logout: handleLogout,
    };
  }, [user, token, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
