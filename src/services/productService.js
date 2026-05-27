import API from "./api";

export const getProducts = async () => {
  return await API.get("/products");
};

export const addProduct = async (data) => {
  return await API.post("/products", data);
};

export const updateProduct = async (id, data) => {
  return await API.put(`/products/${id}`, data);
};