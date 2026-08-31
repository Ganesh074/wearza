import express from "express";
import { addOrderItems, getMyOrders, getAllOrders } from "../controllers/orderController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").post(protect, addOrderItems).get(protect, admin, getAllOrders);
router.get("/myorders", protect, getMyOrders);

export default router;
