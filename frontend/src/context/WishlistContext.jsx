// context/WishlistContext.jsx
// Works just like CartContext - a shared "notebook" that remembers
// which products the user has hearted, saved in the browser so it
// stays even after refreshing the page.

import { createContext, useState, useContext } from "react";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState(() => {
    const saved = localStorage.getItem("wishlistItems");
    return saved ? JSON.parse(saved) : [];
  });

  const save = (items) => {
    setWishlistItems(items);
    localStorage.setItem("wishlistItems", JSON.stringify(items));
  };

  const isInWishlist = (id) => wishlistItems.some((item) => item._id === id);

  const toggleWishlist = (product) => {
    if (isInWishlist(product._id)) {
      save(wishlistItems.filter((item) => item._id !== product._id));
    } else {
      save([...wishlistItems, product]);
    }
  };

  const removeFromWishlist = (id) => {
    save(wishlistItems.filter((item) => item._id !== id));
  };

  return (
    <WishlistContext.Provider
      value={{ wishlistItems, toggleWishlist, isInWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
