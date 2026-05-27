const Products = require("../models/Products");

const getProducts = async (req, res) => {
  try {
    const products = await Products.find().populate("vendor");
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addProduct = async (req, res) => {

  const product = await Products.create(req.body);

  res.json(product);

};

const updateProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Products.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  addProduct,
  updateProduct
};