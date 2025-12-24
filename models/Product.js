const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: String,

    // Breadcrumb
    category: String,
    subCategory: String,

    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },

    description: String,
    image: [String], // hỗ trợ nhiều ảnh

    // --- Khuyến mãi / ưu đãi ---
    discountPercent: { type: Number, default: 0 },
    voucher: { type: String, default: "" },
    gifts: { type: [String], default: [] },
    freeShip: { type: Boolean, default: false },
    installment: { type: Boolean, default: false },

    // --- Thông số kỹ thuật ---
    specs: {
      CPU: String,
      RAM: String,
      SSD: String,
      VGA: String,
      Display: String,
      Weight: String,
      Battery: String,
      Others: String,
    },

    // --- Đánh giá ---
    rating: { type: Number, default: 5 },
    reviewsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
