"use client"

import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { useCart } from "../contexts/CartContext"
import { useWishlist } from "../contexts/WishlistContext"
import ProductReviews from "../components/Product/ProductReviews"
import "./ProductDetail.css"

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState("description")

  const { user } = useAuth()
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/products/${id}/`)
      if (response.ok) {
        const data = await response.json()
        setProduct(data)
      }
    } catch (error) {
      console.error("Error fetching product:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = async () => {
    if (!user) return
    await addToCart(product.id, quantity)
  }

  const handleWishlistToggle = async () => {
    if (!user) return

    if (isInWishlist(product.id)) {
      await removeFromWishlist(product.id)
    } else {
      await addToWishlist(product.id)
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Mahsulot yuklanmoqda...</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="error-container">
        <h2>Mahsulot topilmadi</h2>
        <Link to="/products" className="btn btn-primary">
          Mahsulotlarga qaytish
        </Link>
      </div>
    )
  }

  const images = product.images || [product.image]

  return (
    <div className="product-detail">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb fade-in">
          <Link to="/">Bosh sahifa</Link>
          <span>/</span>
          <Link to="/products">Mahsulotlar</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="product-content">
          {/* Product Images */}
          <div className="product-images slide-in">
            <div className="main-image">
              <img
                src={images[selectedImage] || `/placeholder.svg?height=500&width=500&query=${product.name}`}
                alt={product.name}
              />
              {product.discount > 0 && <span className="discount-badge">-{product.discount}%</span>}
            </div>
            {images.length > 1 && (
              <div className="image-thumbnails">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`thumbnail ${selectedImage === index ? "active" : ""}`}
                  >
                    <img src={image || "/placeholder.svg"} alt={`${product.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="product-info fade-in">
            <div className="product-header">
              <span className="product-brand">{product.brand}</span>
              <h1 className="product-title">{product.name}</h1>

              <div className="product-rating">
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className={`star ${star <= (product.rating || 0) ? "filled" : ""}`}>
                      ⭐
                    </span>
                  ))}
                </div>
                <span className="rating-text">({product.reviews_count || 0} ta sharh)</span>
              </div>
            </div>

            <div className="product-price">
              <span className="current-price">${product.price}</span>
              {product.old_price && <span className="old-price">${product.old_price}</span>}
              {product.discount > 0 && <span className="savings">Tejaysiz: ${product.old_price - product.price}</span>}
            </div>

            <div className="product-details">
              <div className="detail-item">
                <span className="detail-label">Rang:</span>
                <span className="detail-value">{product.color}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">O'lcham:</span>
                <span className="detail-value">{product.size}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Material:</span>
                <span className="detail-value">{product.material}</span>
              </div>
            </div>

            <div className="product-actions">
              <div className="quantity-selector">
                <label>Miqdor:</label>
                <div className="quantity-controls">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="quantity-btn">
                    -
                  </button>
                  <span className="quantity-value">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="quantity-btn">
                    +
                  </button>
                </div>
              </div>

              <div className="action-buttons">
                <button onClick={handleAddToCart} className="btn btn-primary btn-large" disabled={!user}>
                  {user ? "Savatga qo'shish" : "Kirish kerak"}
                </button>

                {user && (
                  <button
                    onClick={handleWishlistToggle}
                    className={`btn btn-secondary wishlist-btn ${isInWishlist(product.id) ? "active" : ""}`}
                  >
                    {isInWishlist(product.id) ? "❤️ Sevimlilardan olib tashlash" : "🤍 Sevimlilarga qo'shish"}
                  </button>
                )}
              </div>
            </div>

            <div className="product-features">
              <div className="feature">
                <span className="feature-icon">🚚</span>
                <span>Bepul yetkazib berish</span>
              </div>
              <div className="feature">
                <span className="feature-icon">↩️</span>
                <span>30 kun qaytarish</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🔒</span>
                <span>Xavfsiz to'lov</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="product-tabs scale-in">
          <div className="tab-buttons">
            <button
              onClick={() => setActiveTab("description")}
              className={`tab-btn ${activeTab === "description" ? "active" : ""}`}
            >
              Tavsif
            </button>
            <button
              onClick={() => setActiveTab("specifications")}
              className={`tab-btn ${activeTab === "specifications" ? "active" : ""}`}
            >
              Xususiyatlar
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`tab-btn ${activeTab === "reviews" ? "active" : ""}`}
            >
              Sharhlar ({product.reviews_count || 0})
            </button>
          </div>

          <div className="tab-content">
            {activeTab === "description" && (
              <div className="tab-panel">
                <p>{product.description || "Bu mahsulot haqida batafsil ma'lumot mavjud emas."}</p>
              </div>
            )}

            {activeTab === "specifications" && (
              <div className="tab-panel">
                <div className="specifications">
                  <div className="spec-item">
                    <span className="spec-label">Brend:</span>
                    <span className="spec-value">{product.brand}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Rang:</span>
                    <span className="spec-value">{product.color}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">O'lcham:</span>
                    <span className="spec-value">{product.size}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Material:</span>
                    <span className="spec-value">{product.material}</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="tab-panel">
                <ProductReviews productId={product.id} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
