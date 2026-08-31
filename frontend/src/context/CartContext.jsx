import { createContext, useState, useContext } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const saveCart = (items) => {
    setCartItems(items);
    localStorage.setItem("cartItems", JSON.stringify(items));
  };

  const addToCart = (product, qty = 1, size = "M") => {
    const existingItem = cartItems.find((item) => item._id === product._id && item.size === size);

    let updatedCart;
    if (existingItem) {
      updatedCart = cartItems.map((item) =>
        item._id === product._id && item.size === size ? { ...item, qty: item.qty + qty } : item
      );
    } else {
      updatedCart = [...cartItems, { ...product, qty, size }];
    }
    saveCart(updatedCart);
  };

  const removeFromCart = (id, size) => {
    saveCart(cartItems.filter((item) => !(item._id === id && item.size === size)));
  };

  const clearCart = () => saveCart([]);

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
