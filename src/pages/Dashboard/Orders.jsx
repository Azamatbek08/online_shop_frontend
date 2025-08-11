"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../../contexts/AuthContext"
import DashboardLayout from "../../components/Dashboard/DashboardLayout"
import "./Orders.css"

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")

  const { user } = useAuth()

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      const response = await fetch("/api/orders/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setOrders(data)
      }
    } catch (error) {
      console.error("Error fetching orders:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredOrders = orders.filter((order) => {
    if (filter === "all") return true
    return order.status === filter
  })

  const getStatusText = (status) => {
    const statusMap = {
      pending: "Kutilmoqda",
      shipped: "Yuborilgan",
      delivered: "Yetkazilgan",
    }
    return statusMap[status] || status
  }

  const getStatusColor = (status) => {
    const colorMap = {
      pending: "orange",
      shipped: "blue",
      delivered: "green",
    }
    return colorMap[status] || "gray"
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Buyurtmalar yuklanmoqda...</p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="orders-page">
        <div className="page-header fade-in">
          <h1>Buyurtmalarim</h1>
          <p>{orders.length} ta buyurtma topildi</p>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs slide-in">
          <button onClick={() => setFilter("all")} className={`filter-tab ${filter === "all" ? "active" : ""}`}>
            Barchasi ({orders.length})
          </button>
          <button onClick={() => setFilter("pending")} className={`filter-tab ${filter === "pending" ? "active" : ""}`}>
            Kutilmoqda ({orders.filter((o) => o.status === "pending").length})
          </button>
          <button onClick={() => setFilter("shipped")} className={`filter-tab ${filter === "shipped" ? "active" : ""}`}>
            Yuborilgan ({orders.filter((o) => o.status === "shipped").length})
          </button>
          <button
            onClick={() => setFilter("delivered")}
            className={`filter-tab ${filter === "delivered" ? "active" : ""}`}
          >
            Yetkazilgan ({orders.filter((o) => o.status === "delivered").length})
          </button>
        </div>

        {/* Orders List */}
        {filteredOrders.length > 0 ? (
          <div className="orders-list">
            {filteredOrders.map((order, index) => (
              <div key={order.id} className="order-card scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="order-header">
                  <div className="order-info">
                    <h3>Buyurtma #{order.id}</h3>
                    <p className="order-date">{new Date(order.created_at).toLocaleDateString("uz-UZ")}</p>
                  </div>
                  <div className="order-status">
                    <span className={`status-badge ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>
                </div>

                <div className="order-details">
                  <div className="order-address">
                    <strong>Yetkazib berish manzili:</strong>
                    <p>{order.address}</p>
                  </div>

                  <div className="order-payment">
                    <strong>To'lov usuli:</strong>
                    <p>{order.payment_method === "card" ? "Plastik karta" : "Naqd pul"}</p>
                  </div>
                </div>

                {order.items && order.items.length > 0 && (
                  <div className="order-items">
                    <h4>Buyurtma tarkibi:</h4>
                    <div className="items-list">
                      {order.items.slice(0, 3).map((item) => (
                        <div key={item.id} className="order-item">
                          <img
                            src={item.product.image || `/placeholder.svg?height=60&width=60&query=${item.product.name}`}
                            alt={item.product.name}
                            className="item-image"
                          />
                          <div className="item-details">
                            <h5>{item.product.name}</h5>
                            <p>
                              {item.quantity} x ${item.price}
                            </p>
                          </div>
                          <div className="item-total">${(item.quantity * item.price).toFixed(2)}</div>
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <p className="more-items">va yana {order.items.length - 3} ta mahsulot...</p>
                      )}
                    </div>
                  </div>
                )}

                <div className="order-footer">
                  <div className="order-total">
                    <strong>Jami: ${order.total || "0.00"}</strong>
                  </div>
                  <div className="order-actions">
                    <button className="btn btn-secondary btn-small">Batafsil</button>
                    {order.status === "delivered" && (
                      <button className="btn btn-primary btn-small">Qayta buyurtma</button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-orders fade-in">
            <div className="no-orders-icon">📦</div>
            <h2>{filter === "all" ? "Hali buyurtmalar yo'q" : `${getStatusText(filter)} buyurtmalar topilmadi`}</h2>
            <p>Xarid qilishni boshlang va buyurtmalaringiz bu yerda ko'rinadi</p>
            <Link to="/products" className="btn btn-primary">
              Xarid qilish
            </Link>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default Orders
