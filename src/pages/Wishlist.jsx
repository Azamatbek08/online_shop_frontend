"use client"

import { Link } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { useWishlist } from "../contexts/WishlistContext"
import { useCart } from "../contexts/CartContext"
import ProductCard from "../components/Product/ProductCard"
import "./Wishlist.css"

const Wishlist = () => {
  const { user } = useAuth()
  const { wishlistItems, loading, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  const handleAddToCart = async (productId) => {
    if (!user) return
    await addToCart(productId, 1)
  }

  const handleRemoveFromWishlist = async (productId) => {
    await removeFromWishlist(productId)
  }

  if (!user) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <div className="auth-required fade-in">
            <div className="auth-icon">🔒</div>
            <h2>Kirish talab qilinadi</h2>
            <p>Sevimli mahsulotlaringizni ko'rish uchun hisobingizga kiring</p>
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-primary">
                Kirish
              </Link>
              <Link to="/register" className="btn btn-secondary">
                Ro'yxatdan o'tish
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Sevimli mahsulotlar yuklanmoqda...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header fade-in">
          <h1>Sevimli mahsulotlar</h1>
          <p>{wishlistItems.length} ta mahsulot saqlangan</p>
        </div>

        {wishlistItems.length > 0 ? (
          <>
            {/* Wishlist Actions */}
            <div className="wishlist-actions slide-in">
              <div className="actions-left">
                <span className="items-count">{wishlistItems.length} ta mahsulot</span>
              </div>
              <div className="actions-right">
                <Link to="/products" className="btn btn-secondary">
                  Davom etish
                </Link>
              </div>
            </div>

            {/* Wishlist Grid */}
            <div className="wishlist-grid scale-in">
              {wishlistItems.map((item, index) => (
                <div key={item.id} className="wishlist-item" style={{ animationDelay: `${index * 0.1}s` }}>
                  <ProductCard
                    product={item.product}
                    onAddToCart={() => handleAddToCart(item.product.id)}
                    onWishlistToggle={() => handleRemoveFromWishlist(item.product.id)}
                    isInWishlist={true}
                    animationDelay={index * 0.1}
                  />

                  {/* Additional Wishlist Actions */}
                  <div className="wishlist-item-actions">
                    <button onClick={() => handleAddToCart(item.product.id)} className="btn btn-primary btn-small">
                      Savatga qo'shish
                    </button>
                    <button
                      onClick={() => handleRemoveFromWishlist(item.product.id)}
                      className="btn btn-outline btn-small"
                    >
                      Olib tashlash
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Wishlist Summary */}
            <div className="wishlist-summary fade-in">
              <div className="summary-content">
                <h3>Sevimlilar xulosasi</h3>
                <div className="summary-stats">
                  <div className="stat-item">
                    <span className="stat-label">Jami mahsulotlar:</span>
                    <span className="stat-value">{wishlistItems.length}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Umumiy qiymat:</span>
                    <span className="stat-value">
                      $
                      {wishlistItems
                        .reduce((total, item) => total + Number.parseFloat(item.product.price), 0)
                        .toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="summary-actions">
                  <button
                    onClick={() => {
                      wishlistItems.forEach((item) => handleAddToCart(item.product.id))
                    }}
                    className="btn btn-primary"
                  >
                    Barchasini savatga qo'shish
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="empty-wishlist fade-in">
            <div className="empty-icon">💔</div>
            <h2>Sevimli mahsulotlar yo'q</h2>
            <p>Hali birorta mahsulotni sevimlilarga qo'shmagansiz</p>
            <div className="empty-actions">
              <Link to="/products" className="btn btn-primary">
                Mahsulotlarni ko'rish
              </Link>
            </div>

            {/* Suggestions */}
            <div className="wishlist-tips">
              <h3>Sevimlilar haqida maslahatlar:</h3>
              <ul>
                <li>Mahsulot kartasidagi yurak belgisini bosing</li>
                <li>Keyinroq xarid qilish uchun mahsulotlarni saqlang</li>
                <li>Narx o'zgarishlarini kuzatib boring</li>
                <li>Do'stlaringiz bilan sevimli mahsulotlaringizni bo'lishing</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Wishlist
