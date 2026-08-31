import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import api from "../utils/api.js";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const CheckoutPage = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("India");
  const [placed, setPlaced] = useState(false);
  const [error, setError] = useState("");

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    try {
      const orderItems = cartItems.map((item) => ({
        name: item.name,
        qty: item.qty,
        size: item.size,
        image: item.image,
        price: item.price,
        product: item._id,
      }));

      await api.post(
        "/orders",
        {
          orderItems,
          shippingAddress: { address, city, postalCode, country },
          totalPrice: cartTotal,
        },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );

      setPlaced(true);
      clearCart();
      setTimeout(() => navigate("/my-orders"), 1800);
    } catch (err) {
      setError(err.response?.data?.message || "Could not place order");
    }
  };

  if (placed) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display text-4xl text-success">Order Placed! 🎉</h1>
        <p className="mt-3 text-primary/60">Taking you to your orders...</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
      {/* Step indicator */}
      <div className="md:col-span-3 flex items-center gap-3 mb-2 text-xs font-accent text-primary/50">
        <span className="text-primary font-semibold">1. Shipping</span>
        <span>―</span>
        <span>2. Review</span>
        <span>―</span>
        <span>3. Place Order</span>
      </div>

      <div className="md:col-span-2 bg-secondary border border-primary/10 rounded-card p-8">
        <h1 className="font-display text-2xl text-primary mb-6">Shipping Details</h1>
        {error && <p className="text-error text-sm mb-4">{error}</p>}

        <form onSubmit={handlePlaceOrder} className="space-y-4">
          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
            className="w-full border border-primary/15 rounded-card px-3 py-2 focus:outline-none focus:border-gold"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
              className="w-full border border-primary/15 rounded-card px-3 py-2 focus:outline-none focus:border-gold"
            />
            <input
              type="text"
              placeholder="Postal Code"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              required
              className="w-full border border-primary/15 rounded-card px-3 py-2 focus:outline-none focus:border-gold"
            />
          </div>
          <input
            type="text"
            placeholder="Country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
            className="w-full border border-primary/15 rounded-card px-3 py-2 focus:outline-none focus:border-gold"
          />

          <button
            type="submit"
            className="w-full bg-primary text-secondary py-3 rounded-card font-accent text-sm hover:bg-gold hover:text-primary transition-colors"
          >
            Place Order (Cash on Delivery)
          </button>

          <div className="flex items-center gap-2 text-xs text-primary/50 justify-center pt-2">
            <ShieldCheck size={14} className="text-gold" /> Secure checkout
          </div>
        </form>
      </div>

      {/* Order summary sidebar */}
      <div className="bg-secondary border border-primary/10 rounded-card p-6 h-fit">
        <h2 className="font-display text-lg text-primary mb-4">Order Summary</h2>
        <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
          {cartItems.map((item) => (
            <div key={`${item._id}-${item.size}`} className="flex justify-between text-sm text-primary/70">
              <span className="truncate mr-2">
                {item.name} × {item.qty}
              </span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-primary/10 pt-3 flex justify-between font-display text-lg text-primary">
          <span>Total</span>
          <span>₹{cartTotal}</span>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
