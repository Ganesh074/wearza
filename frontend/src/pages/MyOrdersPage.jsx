import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api.js";
import { useAuth } from "../context/AuthContext.jsx";

const statusColor = {
  Processing: "text-gold",
  Shipped: "text-primary",
  Delivered: "text-success",
  Cancelled: "text-error",
};

const MyOrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/orders/myorders", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setOrders(data);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user.token]);

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-24 rounded-card skeleton" />
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-16">
        <h1 className="font-display text-3xl text-primary mb-3">No Orders Yet</h1>
        <Link to="/" className="text-gold hover:underline text-sm">
          Start shopping →
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-3xl text-primary mb-6">My Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="bg-secondary border border-primary/10 rounded-card p-5">
            <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
              <div>
                <p className="text-xs text-primary/40 font-accent">
                  Order #{order._id.slice(-8).toUpperCase()}
                </p>
                <p className="text-xs text-primary/40">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                <span className={`text-xs font-accent uppercase tracking-wider block ${statusColor[order.status] || "text-primary"}`}>
                  {order.status}
                </span>
                <span className="text-[11px] text-primary/40">
                  {order.paymentMethod || "COD"} · {order.isPaid ? "Paid" : "Payment Pending"}
                </span>
              </div>
            </div>

            <div className="space-y-1 mb-3">
              {order.orderItems.map((item, i) => (
                <div key={i} className="flex justify-between text-sm text-primary/70">
                  <span>
                    {item.name} × {item.qty} {item.size && `(${item.size})`}
                  </span>
                  <span>₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between border-t border-primary/10 pt-3 font-display text-primary">
              <span>Total</span>
              <span>₹{order.totalPrice}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrdersPage;
