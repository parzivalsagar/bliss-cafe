import { Router } from "express";
import mongoose from "mongoose";
import Order from "../models/Order.js";

const router = Router();

const isValidId = (id) => mongoose.isValidObjectId(id);

router.post("/", async (req, res) => {
  const { userId, products, totalAmount, status } = req.body || {};

  if (!userId || !Array.isArray(products) || products.length === 0) {
    return res.status(400).json({
      success: false,
      message: "userId and at least one product are required.",
    });
  }

  try {
    const amount =
      totalAmount !== undefined
        ? totalAmount
        : products.reduce(
            (sum, item) => sum + Number(item.price) * Number(item.quantity || 1),
            0,
          );

    const order = await Order.create({
      userId,
      products,
      totalAmount: amount,
      status: status || "Pending",
      orderDate: new Date(),
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully.",
      data: order,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ orderDate: -1 });
    return res.status(200).json({ success: true, data: orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid order ID." });
  }

  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found." });
    }

    return res.status(200).json({ success: true, data: order });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid order ID." });
  }

  const { status } = req.body || {};

  if (!status) {
    return res.status(400).json({
      success: false,
      message: "Status is required.",
    });
  }

  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true },
    );

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Order status updated.",
      data: order,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid order ID." });
  }

  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Order deleted successfully.",
      data: order,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
