import React from 'react';

const ReviewCard = ({ review }) => {
    return (
        <div className="review-card">
            <h3>{review.movieTitle}</h3>
            <p><strong>Rating:</strong> {review.rating}</p>
            <p>{review.text}</p>
            <p><em>Reviewed by: {review.userId}</em></p>
            <p><em>Posted on: {new Date(review.timestamp).toLocaleDateString()}</em></p>
        </div>
    );
};

export default ReviewCard;