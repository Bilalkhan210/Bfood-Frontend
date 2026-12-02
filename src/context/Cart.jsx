import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import axios from '../common/UserAxois';
import { useAuth } from './Auth';

export const CartContext = createContext(null);

const getCart = (response) => {
  const payload = response?.data ?? response;
  const cart = payload?.cart ?? payload?.data?.cart;

  if (!cart || !Array.isArray(cart.items)) {
    throw new Error('Invalid cart response from server.');
  }

  return cart;
};

const getErrorMessage = (error) => {
  const validationErrors = Object.values(error?.response?.data?.errors || {}).flat();
  return validationErrors[0] || error?.response?.data?.message || error.message || 'Cart request failed.';
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(Boolean(user));
  const [error, setError] = useState('');

  const requestCart = useCallback(async (request) => {
    setError('');

    try {
      const response = await request();
      const updatedCart = getCart(response);
      setCart(updatedCart);
      return updatedCart;
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      return null;
    }
  }, []);

  const refreshCart = useCallback(async () => {
    if (!user) {
      setCart(null);
      setError('');
      setLoading(false);
      return null;
    }

    setLoading(true);
    const updatedCart = await requestCart(() => axios.get('/cart'));
    setLoading(false);
    return updatedCart;
  }, [requestCart, user]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = useCallback((productId, qty = 1) => {
    if (!user) {
      setError('Please log in to add items to your cart.');
      return Promise.resolve(null);
    }

    return requestCart(() => axios.post('/cart', { product_id: productId, qty }));
  }, [requestCart, user]);

  const updateCartItem = useCallback((cartItemId, qty) => {
    return requestCart(() => axios.put(`/cart/items/${cartItemId}`, { qty }));
  }, [requestCart]);

  const removeCartItem = useCallback((cartItemId) => {
    return requestCart(() => axios.delete(`/cart/items/${cartItemId}`));
  }, [requestCart]);

  const items = cart?.items ?? [];
  const totalQuantity = items.reduce((total, item) => total + Number(item.qty || 0), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        items,
        totalQuantity,
        loading,
        error,
        refreshCart,
        addToCart,
        updateCartItem,
        removeCartItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider.');
  }

  return context;
};
