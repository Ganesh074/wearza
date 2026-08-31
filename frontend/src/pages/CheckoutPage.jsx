import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, CreditCard, Smartphone, Truck } from "lucide-react";
import api from "../utils/api.js";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const CheckoutPage = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1 = Shipping, 2 = Payment, 3 = Done

  // Shipping form state
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("India");

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState("Card"); // Card | UPI | COD
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [upiId, setUpiId] = useState("");
  const [processing, setProcessing] = useState(false);

  const [error, setError] = useState("");

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  // Formats "4111111111111111" -> "4111 1111 1111 1111" as the user types
  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const placeOrder = async (isPaid) => {
    setError("");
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
          paymentMethod,
          isPaid,
        },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );

      clearCart();
      setStep(3);
      setTimeout(() => navigate("/my-orders"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Could not place order");
      setProcessing(false);
    }
  };

  // This is the "dummy payment gateway" - it never contacts a real bank.
  // It just simulates the loading delay + basic validation a real gateway does.
  const handlePayment = async (e) => {
    e.preventDefault();
    setError("");

    if (paymentMethod === "Card") {
      const digitsOnly = cardNumber.replace(/\s/g, "");
      if (digitsOnly.length !== 16) return setError("Enter a valid 16-digit card number");
      if (cardExpiry.length !== 5) return setError("Enter a valid expiry date (MM/YY)");
      if (cardCvv.length !== 3) return setError("Enter a valid 3-digit CVV");
    }
    if (paymentMethod === "UPI") {
      if (!upiId.includes("@")) return setError("Enter a valid UPI ID (e.g. name@bank)");
    }

    setProcessing(true);
    // Simulate a real gateway's processing delay
    setTimeout(() => {
      placeOrder(paymentMethod !== "COD"); // Card/UPI = "paid", COD = pay on delivery
    }, 1600);
  };

  if (step === 3) {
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
      <div className="md:col-span-3 flex items-center gap-3 mb-2 text-xs font-accent">
        <span className={step >= 1 ? "text-primary font-semibold" : "text-primary/40"}>1. Shipping</span>
        <span className="text-primary/30">―</span>
        <span className={step >= 2 ? "text-primary font-semibold" : "text-primary/40"}>2. Payment</span>
        <span className="text-primary/30">―</span>
        <span className="text-primary/40">3. Confirmation</span>
      </div>

      <div className="md:col-span-2 bg-secondary border border-primary/10 rounded-card p-8">
        {error && <p className="text-error text-sm mb-4">{error}</p>}

        {/* STEP 1: Shipping */}
        {step === 1 && (
          <>
            <h1 className="font-display text-2xl text-primary mb-6">Shipping Details</h1>
            <form onSubmit={handleShippingSubmit} className="space-y-4">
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
                Continue to Payment
              </button>
            </form>
          </>
        )}

        {/* STEP 2: Payment */}
        {step === 2 && (
          <>
            <h1 className="font-display text-2xl text-primary mb-2">Payment</h1>
            <p className="text-xs text-primary/40 mb-6">
              🧪 Demo payment - no real card is charged, this is for portfolio/testing purposes only.
            </p>

            {/* Payment method tabs */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {[
                { id: "Card", label: "Card", icon: CreditCard },
                { id: "UPI", label: "UPI", icon: Smartphone },
                { id: "COD", label: "Cash on Delivery", icon: Truck },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPaymentMethod(id)}
                  className={`flex flex-col items-center gap-1 py-3 rounded-card border text-xs font-accent transition-colors ${
                    paymentMethod === id
                      ? "bg-primary text-secondary border-primary"
                      : "border-primary/15 text-primary/60 hover:border-gold"
                  }`}
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </div>

            <form onSubmit={handlePayment} className="space-y-4">
              {paymentMethod === "Card" && (
                <>
                  <input
                    type="text"
                    placeholder="Card Number"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    maxLength={19}
                    required
                    className="w-full border border-primary/15 rounded-card px-3 py-2 focus:outline-none focus:border-gold font-mono"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                      maxLength={5}
                      required
                      className="w-full border border-primary/15 rounded-card px-3 py-2 focus:outline-none focus:border-gold font-mono"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                      maxLength={3}
                      required
                      className="w-full border border-primary/15 rounded-card px-3 py-2 focus:outline-none focus:border-gold font-mono"
                    />
                  </div>
                  <p className="text-[11px] text-primary/40">
                    Test card: use any 16 digits, e.g. 4111 1111 1111 1111
                  </p>
                </>
              )}

              {paymentMethod === "UPI" && (
                <>
                  <input
                    type="text"
                    placeholder="yourname@bank"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    required
                    className="w-full border border-primary/15 rounded-card px-3 py-2 focus:outline-none focus:border-gold"
                  />
                  <p className="text-[11px] text-primary/40">Test UPI ID: test@wearza</p>
                </>
              )}

              {paymentMethod === "COD" && (
                <p className="text-sm text-primary/60 bg-canvas rounded-card p-4">
                  You'll pay ₹{cartTotal} in cash when your order is delivered.
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3 rounded-card border border-primary/15 text-sm font-accent text-primary/60 hover:border-primary transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={processing}
                  className="flex-1 bg-primary text-secondary py-3 rounded-card font-accent text-sm hover:bg-gold hover:text-primary transition-colors disabled:opacity-60"
                >
                  {processing
                    ? "Processing Payment..."
                    : paymentMethod === "COD"
                    ? "Place Order"
                    : `Pay ₹${cartTotal}`}
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs text-primary/50 justify-center pt-2">
                <ShieldCheck size={14} className="text-gold" /> Secure checkout (demo mode)
              </div>
            </form>
          </>
        )}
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
