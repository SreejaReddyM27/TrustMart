import API from "./api";

export const placeOrder = async (data) => {
  return await API.post("/orders", data);
};

export const getOrders = async () => {
  return await API.get("/orders");
};

export const updateOrderStatus = async (orderId, status) => {
  return await API.put(`/orders/${orderId}`, { status });
};