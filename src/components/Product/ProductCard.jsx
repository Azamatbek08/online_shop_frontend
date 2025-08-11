"use client"

import { Link } from "react-router-dom"
import { useAuth } from "../../contexts/AuthContext"
import "./ProductCard.css"

const ProductCard = ({ product, onAddToCart, onWishlistToggle, isInWishlist, animationDelay = 0 }) => {
  const { user } = useAuth()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    onAddToCart()
  }

  const handleWishlistToggle = (e) => {
    e.preventDefault()
    e.stopPropagation()
    onWishlistToggle()
  }

  return (
    <div className="product-card fade-in" style={{ animationDelay: `${animationDelay}s` }}>
      <Link to={`/products/${product.id}`} className="product-link">
        <div className="product-image">
          <img
            src={product.image || `/placeholder.svg?height=250&width=250&query=${product.name}`}
            alt={product.name}
            loading="lazy"
          />
          {product.discount > 0 && <span className="discount-badge">-{product.discount}%</span>}

          {user && (
            <button
              onClick={handleWishlistToggle}
              className={`wishlist-btn ${isInWishlist ? "active" : ""}`}
              title={isInWishlist ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish"}
            >
              {isInWishlist ? "❤️" : "🤍"}
            </button>
          )}

          <div className="product-overlay">
            <button onClick={handleAddToCart} className="quick-add-btn" disabled={!user}>
              {user ? "Savatga qo'shish" : "Kirish kerak"}
            </button>
          </div>
        </div>

        <div className="product-info">
          <div className="product-brand">{product.brand}</div>
          <h3 className="product-name">{product.name}</h3>

          <div className="product-details">
            <span className="product-color">Rang: {product.color}</span>
            <span className="product-size">O'lcham: {product.size}</span>
          </div>

          <div className="product-price">
            <span className="current-price">${product.price}</span>
            {product.old_price && <span className="old-price">${product.old_price}</span>}
          </div>

          <div className="product-rating">
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className={`star ${star <= (product.rating || 0) ? "filled" : ""}`}>
                  ⭐
                </span>
              ))}
            </div>
            <span className="rating-count">({product.reviews_count || 0})</span>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default ProductCard
