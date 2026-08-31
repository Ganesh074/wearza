import { Link, useNavigate } from "react-router-dom";
import { Truck } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const FREE_SHIPPING_THRESHOLD = 1999;

const CartPage = () => {
  const { cartItems, removeFromCart, cartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => navigate(user ? "/checkout" : "/login");

  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - cartTotal, 0);
  const progressPct = Math.min((cartTotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-16">
        <h1 className="font-display text-4xl text-primary mb-4">Your Cart is Empty</h1>
        <Link to="/" className="font-accent text-sm text-gold hover:underline">
          Continue shopping →
        </Link>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <h1 className="font-display text-3xl text-primary mb-6">Your Cart</h1>

        <div className="space-y-3">
          {cartItems.map((item) => (
            <div
              key={`${item._id}-${item.size}`}
              className="flex items-center gap-4 bg-secondary border border-primary/10 rounded-card p-3"
            >
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-card" />
              <div className="flex-1">
                <p className="font-medium text-primary">{item.name}</p>
                <p className="text-xs text-primary/50 mt-1">
                  Size: {item.size} · Qty: {item.qty}
                </p>
              </div>
              <p className="font-display text-primary">₹{item.price * item.qty}</p>
              <button
                onClick={() => removeFromCart(item._id, item.size)}
                className="text-xs font-accent uppercase text-primary/40 hover:text-error transition-colors"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-secondary border border-primary/10 rounded-card p-6 h-fit">
        {/* Free shipping progress bar */}
        <div className="mb-5">
          <div className="flex items-center gap-2 text-xs text-primary/70 mb-2">
            <Truck size={14} className="text-gold" />
            {remaining > 0 ? (
              <span>Add ₹{remaining} more for FREE shipping</span>
            ) : (
              <span className="text-success font-medium">You've unlocked free shipping!</span>
            )}
          </div>
          <div className="h-1.5 bg-canvas rounded-full overflow-hidden">
            <div
              className="h-full bg-gold transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Coupon (visual only - no backend coupon system yet) */}
        <div className="mb-5">
          <label className="font-accent text-xs uppercase tracking-widest text-primary/50 mb-2 block">
            Coupon Code
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter code"
              className="flex-1 border border-primary/15 rounded-card px-3 py-2 text-sm focus:outline-none focus:border-gold"
            />
            <button className="bg-primary/5 text-primary px-4 rounded-card text-sm font-accent border border-primary/10">
              Apply
            </button>
          </div>
        </div>

        <div className="border-t border-primary/10 pt-4 space-y-2 text-sm">
          <div className="flex justify-between text-primary/70">
            <span>Subtotal</span>
            <span>₹{cartTotal}</span>
          </div>
          <div className="flex justify-between text-primary/70">
            <span>Shipping</span>
            <span>{remaining > 0 ? "Calculated at checkout" : "Free"}</span>
          </div>
          <div className="flex justify-between font-display text-lg text-primary pt-2 border-t border-primary/10">
            <span>Total</span>
            <span>₹{cartTotal}</span>
          </div>
        </div>

        <button
          onClick={handleCheckout}
          className="mt-6 w-full bg-primary text-secondary py-3 rounded-card font-accent text-sm hover:bg-gold hover:text-primary transition-colors"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;
