const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/review.controller');

// Lấy review theo product
router.get('/:productId', reviewController.getReviewsByProduct);

// Thêm review
router.post('/:productId', reviewController.createReview);

// Xóa review
router.delete('/:reviewId', reviewController.deleteReview);

module.exports = router;
