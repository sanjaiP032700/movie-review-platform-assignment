import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ReviewCard from '../components/ReviewCard';
import api from '../services/api';

const ReviewPage = () => {
  const { movieId } = useParams();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await api.get(`/reviews/${movieId}`);
        setReviews(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [movieId]);

  const handleReviewSubmit = async (review) => {
    try {
      const response = await api.post(`/reviews/${movieId}`, review);
      setReviews((prevReviews) => [...prevReviews, response.data]);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Reviews for Movie ID: {movieId}</h1>
      {reviews.map((review) => (
        <ReviewCard key={review._id} review={review} />
      ))}
      {/* Add a form component here for submitting new reviews */}
    </div>
  );
};

export default ReviewPage;