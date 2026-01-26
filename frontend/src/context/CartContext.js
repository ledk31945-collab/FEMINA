import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'sonner';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState(null);

  useEffect(() => {
    const savedCart = localStorage.getItem('femina_cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('femina_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
      toast.success('تم تحديث السلة');
    } else {
      setCart([...cart, { ...product, quantity }]);
      toast.success('تمت الإضافة إلى السلة');
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
    toast.info('تم الحذف من السلة');
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(cart.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
    setCoupon(null);
    toast.info('تم تفريغ السلة');
  };

  const applyCoupon = (couponData) => {
    setCoupon(couponData);
    toast.success(`تم تطبيق الكوبون: ${couponData.code}`);
  };

  const removeCoupon = () => {
    setCoupon(null);
    toast.info('تم إزالة الكوبون');
  };

  const getSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const getDiscount = () => {
    if (!coupon) return 0;
    const subtotal = getSubtotal();
    return (subtotal * coupon.discount_percentage) / 100;
  };

  const getTotal = () => {
    return getSubtotal() - getDiscount();
  };

  const getItemsCount = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cart,
      coupon,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      applyCoupon,
      removeCoupon,
      getSubtotal,
      getDiscount,
      getTotal,
      getItemsCount
    }}>
      {children}
    </CartContext.Provider>
  );
};