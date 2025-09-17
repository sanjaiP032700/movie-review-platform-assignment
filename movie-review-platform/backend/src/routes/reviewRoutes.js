const express = require('express');
const { submitReview, getReviewsByMovieId } = require('../controllers/reviewController');

const router = express.Router();

router.post('/reviews', submitReview);
router.get('/reviews/:movieId', getReviewsByMovieId);

module.exports = router;