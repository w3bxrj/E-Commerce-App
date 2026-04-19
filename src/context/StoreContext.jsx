import React, { createContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

export const StoreContext = createContext();

// Providers :-

export const StoreProvider = ({ children }) => {

  const getInitialCart = () => {

    try {
      const saved = localStorage.getItem('myCart');
      return saved ? JSON.parse(saved) : [];
    } catch {

      return [];
    }
  };

  const getInitialWishList = () => {

    try {

      const saved = localStorage.getItem('myWishlist');
      return saved ? JSON.parse(saved) : [];
    }

    catch {

      return [];
    }
  };

  // Cart Items - localStrg Loading

  const [cartItems, setCartItems] = useState(getInitialCart);

  // Wishlist Items: - localStrge Loading

   const [wishlistItems, setWishlistItems] = useState(getInitialWishList);

  // Cart Change --> Update localStrge
  
  useEffect(() => {

      localStorage.setItem('myCart', JSON.stringify(cartItems));

    }, [cartItems]);
    

    // WishList Change --> Update localStrge

  useEffect(() => {

    localStorage.setItem('myWishlist', JSON.stringify(wishlistItems));

  }, [wishlistItems]);

  // Product --> Cart

  const addToCart = (product, qty = 1) => {

    if (qty <= 0) 
        return;

    setCartItems(prev => {

      if (prev.some(i => i.id === product.id)) {

        toast.info('Already in cart, Quantity increased !!');

        return prev.map(i =>

          i.id === product.id ? { ...i, quantity : i.quantity + qty } : i

        );
      }

      toast.success('Added!');

      return [...prev, { ...product, quantity: qty }];  

    });
  };

  // Product !--> Cart

    const removeFromCart = (productId) => {

    setCartItems(prev => prev.filter(i => i.id !== productId));

    toast.warn('Removed');
  };


  // Qty


  const updateQuantity = (productId, newQty) => {

    if (newQty <= 0) {

      removeFromCart(productId);

      return;

    }

    setCartItems(prev =>

      prev.map(i => i.id === productId ? { ...i, quantity: newQty } : i)

    );
  };


  // Cart --> CLear

  const clearCart = () => {

    setCartItems([]);

    toast.info('Cart cleared !!');

  };


  // Product --> WishList
  
  const addToWishlist = (product) => {

    if (wishlistItems.some(i => i.id === product.id)) {

      toast.info('Already in wishlist !!');

      return;
    }

    setWishlistItems(prev => [...prev, product]);

    toast.success('Saved in WishList !!');

  };

  const isInWishlist = (productId) => {

    return wishlistItems.some(item => item.id === productId);

  };

  const toggleWishlist = (product) => {

    if (isInWishlist(product.id)) {

      removeFromWishlist(product.id);

      return;

    }

    addToWishlist(product);

  };


  // Product !--> WishList

  const removeFromWishlist = (productId) => {

    setWishlistItems(prev => prev.filter(item => item.id !== productId));

    toast.warn('Removed from WishList !!');

  };

  
  return (
    <StoreContext.Provider value={{
      cartItems,
      wishlistItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      toggleWishlist,
    }}>
      {children}
    </StoreContext.Provider>
  );

};