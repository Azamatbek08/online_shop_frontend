"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../../contexts/AuthContext"
import { useCart } from "../../contexts/CartContext"
import { useWishlist } from "../../contexts/WishlistContext"
import DashboardLayout from "../../components/Dashboard/DashboardLayout"
import "./Dashboard.css"

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    totalSpent: 0,
    recentOrders: [],
  })
  const [loading, setLoading] = useState(true)

  const { user } = useAuth()
  const { getCartCount } = useCart()
  const { wishlistItems } = useWishlist()

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      const response = await fetch("/api/dashboard/stats/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error("Error fetching dashboard stats:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Dashboard yuklanmoqda...</p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="dashboard-content">
        {/* Welcome Section */}
        <div className="welcome-section fade-in">
          <div className="welcome-text">
            <h1>Xush kelibsiz, {user?.first_name || user?.username}!</h1>
            <p>Bu yerda hisobingiz va buyurtmalaringizni boshqarishingiz mumkin</p>
          </div>
          <div className="welcome-avatar">
            <div className="avatar">
              {user?.first_name ? user.first_name[0].toUpperCase() : user?.username[0].toUpperCase()}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid slide-in">
          <div className="stat-card">
            <div className="stat-icon orders-icon">📦</div>
            <div className="stat-content">
              <h3>{stats.totalOrders}</h3>
              <p>Jami buyurtmalar</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon pending-icon">⏳</div>
            <div className="stat-content">
              <h3>{stats.pendingOrders}</h3>
              <p>Kutilayotgan buyurtmalar</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon cart-icon">🛒</div>
            <div className="stat-content">
              <h3>{getCartCount()}</h3>
              <p>Savatdagi mahsulotlar</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon wishlist-icon">❤️</div>
            <div className="stat-content">
              <h3>{wishlistItems.length}</h3>
              <p>Sevimli mahsulotlar</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions scale-in">
          <h2>Tezkor harakatlar</h2>
          <div className="actions-grid">
            <Link to="/products" className="action-card">
              <div className="action-icon">🛍️</div>
              <h3>Xarid qilish</h3>
              <p>Yangi mahsulotlarni ko'ring</p>
            </Link>

            <Link to="/orders" className="action-card">
              <div className="action-icon">📋</div>
              <h3>Buyurtmalar</h3>
              <p>Buyurtmalar tarixini ko'ring</p>
            </Link>

            <Link to="/wishlist" className="action-card">
              <div className="action-icon">💝</div>
              <h3>Sevimlilar</h3>
              <p>Sevimli mahsulotlaringiz</p>
            </Link>

            <Link to="/profile" className="action-card">
              <div className="action-icon">⚙️</div>
              <h3>Sozlamalar</h3>
              <p>Profilingizni tahrirlang</p>
            </Link>
          </div>
        </div>

        {/* Recent Orders */}
        {stats.recentOrders.length > 0 && (
          <div className="recent-orders fade-in">
            <div className="section-header">
              <h2>So'nggi buyurtmalar</h2>
              <Link to="/orders" className="view-all-link">
                Barchasini ko'rish
              </Link>
            </div>

            <div className="orders-list">
              {stats.recentOrders.slice(0, 3).map((order, index) => (
                <div key={order.id} className="order-item" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="order-info">
                    <div className="order-id">Buyurtma #{order.id}</div>
                    <div className="order-date">{new Date(order.created_at).toLocaleDateString("uz-UZ")}</div>
                  </div>
                  <div className="order-status">
                    <span className={`status-badge ${order.status}`}>{getStatusText(order.status)}</span>
                  </div>
                  <div className="order-total">${order.total}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Account Summary */}
        <div className="account-summary slide-in">
          <h2>Hisob xulosasi</h2>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-label">Jami sarflangan:</span>
              <span className="summary-value">${stats.totalSpent.toFixed(2)}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">A'zo bo'lgan sana:</span>
              <span className="summary-value">{new Date(user?.date_joined).toLocaleDateString("uz-UZ")}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Email:</span>
              <span className="summary-value">{user?.email}</span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

const getStatusText = (status) => {
  const statusMap = {
    pending: "Kutilmoqda",
    shipped: "Yuborilgan",
    delivered: "Yetkazilgan",
  }
  return statusMap[status] || status
}

export default Dashboard
