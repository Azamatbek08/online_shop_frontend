"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { useCart } from "../../contexts/CartContext"
import "./CartItem.css"

const CartItem = ({ item, animationDelay = 0 }) => {
  const [updating, setUpdating] = useState(false)
  const [removing, setRemoving] = useState(false)
  const { updateQuantity, removeFromCart } = useCart()

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity < 1) return
    setUpdating(true)
    await updateQuantity(item.id, newQuantity)
    setUpdating(false)
  }

  const handleRemove = async () => {
    setRemoving(true)
    await removeFromCart(item.id)
  }

  const itemTotal = item.product.price * item.quantity

  return (
    <div className={`cart-item fade-in ${removing ? "removing" : ""}`} style={{ animationDelay: `${animationDelay}s` }}>
      <div className="item-image">
        <Link to={`/products/${item.product.id}`}>
          <img
            src={item.product.image || `/placeholder.svg?height=120&width=120&query=${item.product.name}`}
            alt={item.product.name}
          />
        </Link>
      </div>

      <div className="item-details">
        <div className="item-info">
          <Link to={`/products/${item.product.id}`} className="item-name">
            {item.product.name}
          </Link>
          <div className="item-brand">{item.product.brand}</div>
          <div className="item-specs">
            <span>Rang: {item.product.color}</span>
            <span>O'lcham: {item.product.size}</span>
          </div>
        </div>

        <div className="item-actions">
          <div className="quantity-controls">
            <button
              onClick={() => handleQuantityChange(item.quantity - 1)}
              disabled={updating || item.quantity <= 1}
              className="quantity-btn"
            >
              -
            </button>
            <span className="quantity-value">{updating ? "..." : item.quantity}</span>
            <button
              onClick={() => handleQuantityChange(item.quantity + 1)}
              disabled={updating}
              className="quantity-btn"
            >
              +
            </button>
          </div>

          <button onClick={handleRemove} disabled={removing} className="remove-btn" title="Savatdan olib tashlash">
            {removing ? "..." : "🗑️"}
          </button>
        </div>
      </div>

      <div className="item-pricing">
        <div className="item-price">${item.product.price}</div>
        <div className="item-total">${itemTotal.toFixed(2)}</div>
      </div>
    </div>
  )
}

export default CartItem
