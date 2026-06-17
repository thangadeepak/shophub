import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const API_BASE = 'http://localhost:5001/api';

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('shophub_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [token, setToken] = useState(() => {
    return localStorage.getItem('shophub_token') || null;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('shophub_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('shophub_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [currentTab, setCurrentTab] = useState('home');

  // Sync to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('shophub_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('shophub_user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('shophub_token', token);
    } else {
      localStorage.removeItem('shophub_token');
    }
  }, [token]);

  useEffect(() => {
    localStorage.setItem('shophub_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('shophub_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Toast helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Auth Operations
  const login = async (email, password) => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        if (res.status === 401 && data.unverified) {
          showToast(data.message, 'warning');
          return { success: false, unverified: true };
        }
        throw new Error(data.message || 'Login failed');
      }

      setUser({
        _id: data._id,
        name: data.name,
        email: data.email,
        isAdmin: data.isAdmin,
        isVendor: data.isVendor,
      });
      setToken(data.token);
      showToast('Logged in successfully!');
      return { success: true };
    } catch (err) {
      showToast(err.message, 'error');
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async (credential) => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/users/google-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || 'Google login failed');
      }

      setUser({
        _id: data._id,
        name: data.name,
        email: data.email,
        isAdmin: data.isAdmin,
        isVendor: data.isVendor,
      });
      setToken(data.token);
      showToast('Logged in with Google successfully!');
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const sendOTP = async (email) => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/users/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to send OTP');
      }
      showToast(data.message || 'OTP sent successfully!');
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async (email, otp) => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/users/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'OTP verification failed');
      }
      setUser({
        _id: data._id,
        name: data.name,
        email: data.email,
        isAdmin: data.isAdmin,
        isVendor: data.isVendor,
      });
      setToken(data.token);
      showToast('Logged in successfully via OTP!');
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      showToast(data.message || 'Registration initiated! OTP sent.');
      return { success: true, otpSent: true };
    } catch (err) {
      showToast(err.message, 'error');
      return { success: false, otpSent: false };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setCart([]);
    setWishlist([]);
    showToast('Logged out successfully!');
  };

  // Product Operations
  const fetchProducts = async (search = '', category = '', sort = '') => {
    try {
      setLoading(true);
      let url = `${API_BASE}/products?`;
      if (search) url += `search=${encodeURIComponent(search)}&`;
      if (category) url += `category=${encodeURIComponent(category)}&`;
      if (sort) url += `sort=${encodeURIComponent(sort)}&`;

      const res = await fetch(url);
      const data = await res.json();
      if (res.ok) {
        setProducts(data);
      } else {
        throw new Error(data.message || 'Failed to fetch products');
      }
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchProductById = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/products/${id}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Product not found');
      }
      return data;
    } catch (err) {
      showToast(err.message, 'error');
      return null;
    }
  };

  // Cart Operations
  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.product === product._id);
      if (exists) {
        const newQty = Math.min(product.countInStock, exists.qty + qty);
        showToast(`Updated quantity of ${product.name} in cart`);
        return prev.map((item) =>
          item.product === product._id ? { ...item, qty: newQty } : item
        );
      }
      showToast(`Added ${product.name} to cart`);
      return [...prev, {
        product: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        countInStock: product.countInStock,
        qty,
      }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.product !== productId));
    showToast('Item removed from cart');
  };

  const updateCartQty = (productId, qty) => {
    setCart((prev) =>
      prev.map((item) => (item.product === productId ? { ...item, qty } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist Operations
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item._id === product._id);
      if (exists) {
        showToast(`Removed ${product.name} from wishlist`, 'info');
        return prev.filter((item) => item._id !== product._id);
      } else {
        showToast(`Added ${product.name} to wishlist`);
        return [...prev, product];
      }
    });
  };

  // Order Operations
  const placeOrder = async (shippingAddress, paymentMethod) => {
    try {
      if (!token) throw new Error('You must be logged in to place an order');
      setLoading(true);

      const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
      const orderItems = cart.map((item) => ({
        name: item.name,
        qty: item.qty,
        image: item.image,
        price: item.price,
        product: item.product,
      }));

      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          orderItems,
          shippingAddress,
          paymentMethod,
          totalPrice,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to place order');
      }

      showToast('Order placed successfully!');
      clearCart();
      return data;
    } catch (err) {
      showToast(err.message, 'error');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchMyOrders = async () => {
    try {
      if (!token) return [];
      const res = await fetch(`${API_BASE}/orders/myorders`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      return data;
    } catch (err) {
      showToast(err.message, 'error');
      return [];
    }
  };

  const fetchOrderById = async (id) => {
    try {
      if (!token) return null;
      const res = await fetch(`${API_BASE}/orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      return data;
    } catch (err) {
      showToast(err.message, 'error');
      return null;
    }
  };

  // Admin Operations
  const fetchOrdersAdmin = async () => {
    try {
      if (!token) return [];
      const res = await fetch(`${API_BASE}/orders`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      return data;
    } catch (err) {
      showToast(err.message, 'error');
      return [];
    }
  };

  const updateOrderStatusAdmin = async (orderId, status) => {
    try {
      if (!token) return false;
      const res = await fetch(`${API_BASE}/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      showToast(`Order status updated to ${status}`);
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    }
  };

  const fetchDashboardStats = async () => {
    try {
      if (!token) return null;
      const res = await fetch(`${API_BASE}/orders/dashboard/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      return data;
    } catch (err) {
      showToast(err.message, 'error');
      return null;
    }
  };

  const addProductAdmin = async (productData) => {
    try {
      if (!token) return null;
      const res = await fetch(`${API_BASE}/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      showToast('Product added successfully!');
      return data;
    } catch (err) {
      showToast(err.message, 'error');
      return null;
    }
  };

  const updateProductAdmin = async (productId, productData) => {
    try {
      if (!token) return null;
      const res = await fetch(`${API_BASE}/products/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      showToast('Product updated successfully!');
      return data;
    } catch (err) {
      showToast(err.message, 'error');
      return null;
    }
  };

  const deleteProductAdmin = async (productId) => {
    try {
      if (!token) return false;
      const res = await fetch(`${API_BASE}/products/${productId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      showToast('Product deleted successfully!');
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    }
  };

  const getUsersAdmin = async () => {
    try {
      if (!token) return [];
      const res = await fetch(`${API_BASE}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      return data;
    } catch (err) {
      showToast(err.message, 'error');
      return [];
    }
  };

  const toggleBlockUserAdmin = async (userId) => {
    try {
      if (!token) return null;
      const res = await fetch(`${API_BASE}/users/${userId}/block`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      showToast(data.isBlocked ? 'User blocked' : 'User unblocked');
      return data;
    } catch (err) {
      showToast(err.message, 'error');
      return null;
    }
  };

  const uploadImageAdmin = async (file) => {
    try {
      if (!token) throw new Error('Auth token missing');
      const formData = new FormData();
      formData.append('image', file);

      const res = await fetch(`${API_BASE}/upload`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      return data.image; // Returns path e.g. "/uploads/..."
    } catch (err) {
      showToast(err.message, 'error');
      return '';
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        token,
        cart,
        wishlist,
        products,
        loading,
        toast,
        showToast,
        login,
        loginWithGoogle,
        sendOTP,
        verifyOTP,
        register,
        logout,
        fetchProducts,
        fetchProductById,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        toggleWishlist,
        placeOrder,
        fetchMyOrders,
        fetchOrderById,
        fetchOrdersAdmin,
        updateOrderStatusAdmin,
        fetchDashboardStats,
        addProductAdmin,
        updateProductAdmin,
        deleteProductAdmin,
        getUsersAdmin,
        toggleBlockUserAdmin,
        uploadImageAdmin,
        currentTab,
        setCurrentTab,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
