import Order from "../models/Order.js";

const addOrderItems = async (req, res) => {
  const { orderItems, shippingAddress, totalPrice, paymentMethod, isPaid } = req.body;

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: "No order items" });
  }

  const order = new Order({
    user: req.user._id,
    orderItems,
    shippingAddress,
    totalPrice,
    paymentMethod: paymentMethod || "COD",
    isPaid: !!isPaid,
    paidAt: isPaid ? Date.now() : undefined,
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
};

const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
};

const getAllOrders = async (req, res) => {
  const orders = await Order.find({}).populate("user", "name email").sort({ createdAt: -1 });
  res.json(orders);
};

export { addOrderItems, getMyOrders, getAllOrders };
