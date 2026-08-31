import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const WishlistPage = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="text-center py-16">
        <Heart size={40} className="mx-auto text-primary/20 mb-4" />
        <h1 className="font-display text-3xl text-primary mb-3">Your Wishlist is Empty</h1>
        <p className="text-primary/50 text-sm mb-4">Tap the heart on any product to save it here.</p>
        <Link to="/" className="text-gold hover:underline text-sm">
          Start browsing →
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-3xl text-primary mb-6">My Wishlist</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {wishlistItems.map((product) => (
          <div
            key={product._id}
            className="bg-secondary rounded-card overflow-hidden border border-primary/10"
          >
            <Link to={`/product/${product._id}`}>
              <div className="overflow-hidden bg-canvas aspect-[3/4]">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
            </Link>
            <div className="p-4">
              <p className="font-accent text-[10px] uppercase tracking-widest text-primary/40 mb-1">
                {product.category}
              </p>
              <h3 className="font-body font-medium text-primary leading-snug truncate">{product.name}</h3>
              <p className="font-display font-semibold text-primary mt-1">₹{product.price}</p>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => addToCart(product, 1, product.size?.[0] || "M")}
                  className="flex-1 flex items-center justify-center gap-1 bg-primary text-secondary py-2 rounded-card text-xs font-accent hover:bg-gold hover:text-primary transition-colors"
                >
                  <ShoppingBag size={13} /> Add to Cart
                </button>
                <button
                  onClick={() => removeFromWishlist(product._id)}
                  className="px-3 rounded-card border border-primary/15 text-xs text-primary/50 hover:text-error hover:border-error transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
