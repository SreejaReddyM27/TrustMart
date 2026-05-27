const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  description: {
    type: String
  },

  stock: {
    type: Number,
    default: 0
  },

  salesCount: {
    type: Number,
    default: 0
  },

  originalPrice: {
    type: Number
  },

  category: {
    type: String,
    default: "General"
  },

  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Users"
  },

  image: {
    type: String
  }

});

module.exports = mongoose.model("Products", productSchema,"Products");