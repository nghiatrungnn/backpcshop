const Review = require("../models/Review");
const Product = require("../models/Product");

// Lấy review theo product
exports.getReviewsByProduct = async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId })
      .populate("userId", "name email");

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Lỗi lấy review" });
  }
};

// Thêm review
exports.createReview = async (req, res) => {
  try {
    const review = new Review(req.body);
    await review.save();

    // Cập nhật rating trung bình
    const reviews = await Review.find({ productId: review.productId });

    const avg =
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await Product.findByIdAndUpdate(review.productId, {
      rating: avg,
      reviewsCount: reviews.length,
    });

    res.json({ message: "Đã thêm đánh giá" });
  } catch (err) {
    res.status(500).json({ message: "Lỗi thêm review" });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.reviewId);
    res.json({ message: "Đã xóa review" });
  } catch (err) {
    res.status(500).json({ message: "Lỗi xóa review" });
  }
};

