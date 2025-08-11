"use client"

import { useState } from "react"
import { useAuth } from "../../contexts/AuthContext"
import "./CheckoutModal.css"

const CheckoutModal = ({ cartItems, total, onClose, onOrderComplete }) => {
  const [step, setStep] = useState(1) // 1: Address, 2: Payment, 3: Confirmation
  const [loading, setLoading] = useState(false)
  const [orderData, setOrderData] = useState({
    address: "",
    city: "",
    zipCode: "",
    phone: "",
    paymentMethod: "card",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  })

  const { user } = useAuth()

  const handleInputChange = (field, value) => {
    setOrderData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const validateStep = (currentStep) => {
    switch (currentStep) {
      case 1:
        return orderData.address && orderData.city && orderData.zipCode && orderData.phone
      case 2:
        if (orderData.paymentMethod === "card") {
          return orderData.cardNumber && orderData.expiryDate && orderData.cvv
        }
        return true
      default:
        return true
    }
  }

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1)
    }
  }

  const handlePlaceOrder = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      const response = await fetch("/api/orders/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          address: `${orderData.address}, ${orderData.city}, ${orderData.zipCode}`,
          payment_method: orderData.paymentMethod,
          phone: orderData.phone,
        }),
      })

      if (response.ok) {
        onOrderComplete()
      }
    } catch (error) {
      console.error("Error placing order:", error)
    } finally {
      setLoading(false)
    }
  }

  const shipping = total > 50 ? 0 : 5.99
  const tax = total * 0.08
  const finalTotal = total + shipping + tax

  return (
    <div className="checkout-modal-overlay">
      <div className="checkout-modal">
        <div className="modal-header">
          <h2>Buyurtma berish</h2>
          <button onClick={onClose} className="close-btn">
            ✕
          </button>
        </div>

        <div className="checkout-steps">
          <div className={`step ${step >= 1 ? "active" : ""} ${step > 1 ? "completed" : ""}`}>
            <span className="step-number">1</span>
            <span className="step-label">Manzil</span>
          </div>
          <div className={`step ${step >= 2 ? "active" : ""} ${step > 2 ? "completed" : ""}`}>
            <span className="step-number">2</span>
            <span className="step-label">To'lov</span>
          </div>
          <div className={`step ${step >= 3 ? "active" : ""}`}>
            <span className="step-number">3</span>
            <span className="step-label">Tasdiqlash</span>
          </div>
        </div>

        <div className="modal-content">
          {step === 1 && (
            <div className="step-content fade-in">
              <h3>Yetkazib berish manzili</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>To'liq manzil *</label>
                  <input
                    type="text"
                    value={orderData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    placeholder="Ko'cha, uy raqami"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Shahar *</label>
                  <input
                    type="text"
                    value={orderData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    placeholder="Shahar nomi"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Pochta indeksi *</label>
                  <input
                    type="text"
                    value={orderData.zipCode}
                    onChange={(e) => handleInputChange("zipCode", e.target.value)}
                    placeholder="100000"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Telefon raqami *</label>
                  <input
                    type="tel"
                    value={orderData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="form-input"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="step-content fade-in">
              <h3>To'lov usuli</h3>
              <div className="payment-methods">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={orderData.paymentMethod === "card"}
                    onChange={(e) => handleInputChange("paymentMethod", e.target.value)}
                  />
                  <span className="payment-label">
                    <span className="payment-icon">💳</span>
                    Plastik karta
                  </span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={orderData.paymentMethod === "cash"}
                    onChange={(e) => handleInputChange("paymentMethod", e.target.value)}
                  />
                  <span className="payment-label">
                    <span className="payment-icon">💵</span>
                    Naqd pul
                  </span>
                </label>
              </div>

              {orderData.paymentMethod === "card" && (
                <div className="card-details">
                  <div className="form-group">
                    <label>Karta raqami *</label>
                    <input
                      type="text"
                      value={orderData.cardNumber}
                      onChange={(e) => handleInputChange("cardNumber", e.target.value)}
                      placeholder="1234 5678 9012 3456"
                      className="form-input"
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Amal qilish muddati *</label>
                      <input
                        type="text"
                        value={orderData.expiryDate}
                        onChange={(e) => handleInputChange("expiryDate", e.target.value)}
                        placeholder="MM/YY"
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label>CVV *</label>
                      <input
                        type="text"
                        value={orderData.cvv}
                        onChange={(e) => handleInputChange("cvv", e.target.value)}
                        placeholder="123"
                        className="form-input"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="step-content fade-in">
              <h3>Buyurtmani tasdiqlash</h3>
              <div className="order-summary">
                <div className="summary-section">
                  <h4>Yetkazib berish manzili</h4>
                  <p>
                    {orderData.address}, {orderData.city}, {orderData.zipCode}
                  </p>
                  <p>Tel: {orderData.phone}</p>
                </div>

                <div className="summary-section">
                  <h4>To'lov usuli</h4>
                  <p>{orderData.paymentMethod === "card" ? "Plastik karta" : "Naqd pul"}</p>
                </div>

                <div className="summary-section">
                  <h4>Buyurtma tafsilotlari</h4>
                  <div className="order-items">
                    {cartItems.slice(0, 3).map((item) => (
                      <div key={item.id} className="order-item">
                        <span>
                          {item.product.name} x {item.quantity}
                        </span>
                        <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                    {cartItems.length > 3 && <p>va yana {cartItems.length - 3} ta mahsulot...</p>}
                  </div>
                </div>

                <div className="final-total">
                  <div className="total-row">
                    <span>Jami:</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="modal-actions">
          {step > 1 && (
            <button onClick={() => setStep(step - 1)} className="btn btn-secondary">
              Orqaga
            </button>
          )}

          {step < 3 ? (
            <button onClick={handleNext} disabled={!validateStep(step)} className="btn btn-primary">
              Davom etish
            </button>
          ) : (
            <button onClick={handlePlaceOrder} disabled={loading} className="btn btn-primary">
              {loading ? "Buyurtma berilmoqda..." : "Buyurtma berish"}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default CheckoutModal
