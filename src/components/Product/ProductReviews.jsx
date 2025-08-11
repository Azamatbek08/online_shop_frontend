"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../../contexts/AuthContext"
import "./ProductReviews.css"

const ProductReviews = ({ productId }) => {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newReview, setNewReview] = useState({
    rating: 5,
    comment: "",
  })
  const [submitting, setSubmitting] = useState(false)

  const { user } = useAuth()

  useEffect(() => {
    fetchReviews()
  }, [productId])

  const fetchReviews = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/products/${productId}/reviews/`)
      if (response.ok) {
        const data = await response.json()
        setReviews(data)
      }
    } catch (error) {
      console.error("Error fetching reviews:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitReview = async (e) => {
    e.preventDefault()
    if (!user) return

    try {
      setSubmitting(true)
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/products/${productId}/reviews/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newReview),
      })

      if (response.ok) {
        await fetchReviews()
        setNewReview({ rating: 5, comment: "" })
        setShowReviewForm(false)
      }
    } catch (error) {
      console.error("Error submitting review:", error)
    } finally {
      setSubmitting(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("uz-UZ", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  if (loading) {
    return (
      <div className="reviews-loading">
        <div className="spinner"></div>
        <p>Sharhlar yuklanmoqda...</p>
      </div>
    )
  }

  return (
    <div className="product-reviews">
      <div className="reviews-header">
        <h3>Mijozlar sharhlari ({reviews.length})</h3>
        {user && (
          <button onClick={() => setShowReviewForm(!showReviewForm)} className="btn btn-secondary">
            {showReviewForm ? "Bekor qilish" : "Sharh yozish"}
          </button>
        )}
      </div>

      {/* Review Form */}
      {showReviewForm && user && (
        <form onSubmit={handleSubmitReview} className="review-form fade-in">
          <div className="form-group">
            <label className="form-label">Baho</label>
            <div className="rating-input">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setNewReview({ ...newReview, rating: star })}
                  className={`star-btn ${star <= newReview.rating ? "active" : ""}`}
                >
                  ⭐
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Sharh</label>
            <textarea
              value={newReview.comment}
              onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
              placeholder="Mahsulot haqida fikringizni yozing..."
              className="form-textarea"
              rows="4"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Yuborilmoqda..." : "Sharh yuborish"}
          </button>
        </form>
      )}

      {/* Reviews List */}
      <div className="reviews-list">
        {reviews.length > 0 ? (
          reviews.map((review, index) => (
            <div key={review.id} className="review-item slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    {review.user.first_name ? review.user.first_name[0].toUpperCase() : "U"}
                  </div>
                  <div className="reviewer-details">
                    <h4 className="reviewer-name">
                      {review.user.first_name} {review.user.last_name}
                    </h4>
                    <div className="review-rating">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span key={star} className={`star ${star <= review.rating ? "filled" : ""}`}>
                          ⭐
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="review-date">{formatDate(review.created_at)}</div>
              </div>
              <div className="review-content">
                <p>{review.comment}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="no-reviews">
            <div className="no-reviews-icon">💬</div>
            <h4>Hali sharhlar yo'q</h4>
            <p>Bu mahsulot haqida birinchi sharh yozuvchi bo'ling!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductReviews
