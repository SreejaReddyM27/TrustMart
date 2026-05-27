const Orders = require("../models/Orders");
const Products = require("../models/Products");

const getOrders = async (req, res) => {
  try {
    const orders = await Orders.find().populate({
      path: "products.product",
      model: "Products",
      populate: {
        path: "vendor",
        model: "Users"
      }
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addOrder = async (req, res) => {
  try {
    const order = await Orders.create(req.body);
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const existingOrder = await Orders.findById(id);
    if (!existingOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    const oldStatus = existingOrder.status;

    // Deduct stock if the order status transitions to "Delivered" or "Completed" for the first time
    const isTransitioningToDeliveredOrCompleted = 
      (status === "Delivered" || status === "Completed") && 
      (oldStatus !== "Delivered" && oldStatus !== "Completed");

    if (isTransitioningToDeliveredOrCompleted) {
      // Loop through each product in the order, decrement stock, and increment salesCount atomically
      for (const item of existingOrder.products) {
        if (item.product) {
          await Products.findByIdAndUpdate(
            item.product,
            { $inc: { stock: -item.quantity, salesCount: item.quantity } }
          );
        }
      }
    }

    existingOrder.status = status;
    const updatedOrder = await existingOrder.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getOrders,
  addOrder,
  updateOrderStatus
};