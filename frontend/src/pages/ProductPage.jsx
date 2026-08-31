import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Truck, ShieldCheck, RotateCcw, Heart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext.jsx";
import api from "../utils/api.js";
import { useCart } from "../context/CartContext.jsx";
import ProductCard from "../components/ProductCard.jsx";

const ProductPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
      if (data.size?.length) setSize(data.size[0]);
      setQty(1);

      // Real "similar products" - same category, excluding this one
      const { data: sameCategory } = await api.get(`/products?category=${data.category}&limit=8`);
      setSimilar(sameCategory.products.filter((p) => p._id !== data._id).slice(0, 4));
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return <div className="aspect-square rounded-card skeleton max-w-md" />;

  const handleAddToCart = () => {
    addToCart(product, qty, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="overflow-hidden rounded-card border border-primary/10">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div>
          <p className="font-accent text-xs uppercase tracking-widest text-gold mb-2">
            {product.category}
          </p>
          <h1 className="font-display text-5xl md:text-6xl text-primary leading-none">{product.name}</h1>

          {product.rating > 0 && (
            <div className="flex items-center gap-1 mt-2">
              <Star size={14} className="fill-gold text-gold" />
              <span className="text-sm text-primary/60">
                {product.rating.toFixed(1)} ({product.numReviews} reviews)
              </span>
            </div>
          )}

          <p className="font-display text-2xl text-primary mt-4">₹{product.price}</p>
          <p className="mt-4 text-primary/70 leading-relaxed">{product.description}</p>

          {product.color && (
            <p className="mt-4 text-sm text-primary/60">
              Color: <span className="font-medium text-primary">{product.color}</span>
            </p>
          )}

          {product.size?.length > 0 && (
            <div className="mt-4">
              <label className="block font-accent text-xs uppercase tracking-widest text-primary/50 mb-2">
                Size
              </label>
              <div className="flex gap-2">
                {product.size.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`w-10 h-10 rounded-card border text-sm transition-colors ${
                      size === s ? "bg-primary text-secondary border-primary" : "border-primary/15 hover:border-gold"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center gap-3">
            <label className="font-accent text-xs uppercase tracking-widest text-primary/50">Qty</label>
            <div className="flex items-center border border-primary/15 rounded-card overflow-hidden">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-9 h-9 hover:bg-canvas transition-colors"
              >
                −
              </button>
              <span className="w-10 text-center">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                className="w-9 h-9 hover:bg-canvas transition-colors"
              >
                +
              </button>
            </div>
            <span className="text-xs text-primary/40">{product.stock} in stock</span>
          </div>

          <div className="mt-8 flex gap-3">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 md:flex-none bg-primary text-secondary px-10 py-3 rounded-card font-accent text-sm hover:bg-gold hover:text-primary transition-colors disabled:opacity-40"
            >
              {product.stock === 0 ? "Out of Stock" : added ? "Added to Cart ✓" : "Add to Cart"}
            </button>

            <button
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
              className="w-12 h-12 flex items-center justify-center rounded-card border border-primary/15 hover:border-gold transition-colors"
            >
              <Heart
                size={18}
                className={isInWishlist(product._id) ? "fill-gold text-gold" : "text-primary/50"}
              />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-primary/60">
            <div className="flex items-center gap-2">
              <Truck size={16} className="text-gold" /> Free shipping over ₹1999
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw size={16} className="text-gold" /> 7-day easy returns
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-gold" /> Secure checkout
            </div>
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display text-2xl text-primary mb-4">You Might Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {similar.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductPage;
