"use client"

import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { useCart } from "../contexts/CartContext"
import CartItem from "../components/Cart/CartItem"
import CartSummary from "../components/Cart/CartSummary"
import CheckoutModal from "../components/Cart/CheckoutModal"
import "./Cart.css"

const Cart = () => {
  const [showCheckout, setShowCheckout] = useState(false)
  const [loading, setLoading] = useState(false)

  const { user } = useAuth()
  const { cartItems, getCartTotal, getCartCount, fetchCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate("/login")
      return
    }
    fetchCart()
  }, [user, navigate])

  const handleCheckout = () => {
    if (cartItems.length === 0) return
    setShowCheckout(true)
  }

  const handleOrderComplete = () => {
    setShowCheckout(false)
    navigate("/orders")
  }

  if (!user) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="auth-required">
            <h2>Savatni ko'rish uchun tizimga kiring</h2>
            <Link to="/login" className="btn btn-primary">
              Tizimga kirish
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header fade-in">
          <h1 className="page-title">Savat</h1>
          <p className="page-subtitle">{getCartCount() > 0 ? `${getCartCount()} ta mahsulot` : "Savat bo'sh"}</p>
        </div>

        {cartItems.length > 0 ? (
          <div className="cart-content">
            {/* Cart Items */}
            <div className="cart-items-section slide-in">
              <div className="cart-items-header">
                <h2>Savatdagi mahsulotlar</h2>
                <span className="items-count">{cartItems.length} ta mahsulot</span>
              </div>

              <div className="cart-items-list">
                {cartItems.map((item, index) => (
                  <CartItem key={item.id} item={item} animationDelay={index * 0.1} />
                ))}
              </div>
            </div>

            {/* Cart Summary */}
            <div className="cart-summary-section scale-in">
              <CartSummary total={getCartTotal()} itemCount={getCartCount()} onCheckout={handleCheckout} />
            </div>
          </div>
        ) : (
          <div className="empty-cart fade-in">
            <div className="empty-cart-icon">🛒</div>
            <h2>Savatingiz bo'sh</h2>
            <p>Hali hech qanday mahsulot qo'shmagansiz. Xarid qilishni boshlang!</p>
            <div className="empty-cart-actions">
              <Link to="/products" className="btn btn-primary">
                Mahsulotlarni ko'rish
              </Link>
              <Link to="/" className="btn btn-secondary">
                Bosh sahifaga qaytish
              </Link>
            </div>
          </div>
        )}

        {/* Checkout Modal */}
        {showCheckout && (
          <CheckoutModal
            cartItems={cartItems}
            total={getCartTotal()}
            onClose={() => setShowCheckout(false)}
            onOrderComplete={handleOrderComplete}
          />
        )}
      </div>
    </div>
  )
}

export default Cart
