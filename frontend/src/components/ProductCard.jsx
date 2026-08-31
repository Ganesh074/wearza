import { Link } from "react-router-dom";
import { Star, Heart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext.jsx";

const ProductCard = ({ product }) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const saved = isInWishlist(product._id);

  // Stops the click from also triggering the <Link> navigation to the product page
  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <Link
      to={`/product/${product._id}`}
      className="group relative block bg-secondary rounded-card overflow-hidden border border-primary/10 hover:shadow-lg transition-shadow duration-300"
    >
      <button
        onClick={handleWishlistClick}
        aria-label="Toggle wishlist"
        className="absolute top-3 right-3 z-10 bg-secondary/90 backdrop-blur w-8 h-8 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
      >
        <Heart
          size={16}
          className={saved ? "fill-gold text-gold" : "text-primary/60"}
        />
      </button>

      <div className="overflow-hidden bg-canvas aspect-[3/4]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="p-4">
        <p className="font-accent text-[10px] uppercase tracking-widest text-primary/40 mb-1">
          {product.category}
        </p>
        <h3 className="font-body font-medium text-primary leading-snug truncate">{product.name}</h3>

        {product.rating > 0 && (
          <div className="flex items-center gap-1 mt-1">
            <Star size={12} className="fill-gold text-gold" />
            <span className="text-xs text-primary/50">
              {product.rating.toFixed(1)} ({product.numReviews})
            </span>
          </div>
        )}

        <div className="flex items-center justify-between mt-2">
          <p className="font-display font-semibold text-primary">₹{product.price}</p>
          {product.size?.length > 0 && (
            <span className="text-[10px] font-accent text-primary/40">{product.size.join(" · ")}</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
