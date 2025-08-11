"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../../contexts/AuthContext"
import AdminLayout from "../../components/Admin/AdminLayout"
import "./AdminPanel.css"

const AdminPanel = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    recentOrders: [],
    recentUsers: [],
  })
  const [loading, setLoading] = useState(true)

  const { user } = useAuth()

  useEffect(() => {
    fetchAdminStats()
  }, [])

  const fetchAdminStats = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      const response = await fetch("/api/admin/stats/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error("Error fetching admin stats:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Admin panel yuklanmoqda...</p>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="admin-dashboard">
        {/* Welcome Section */}
        <div className="admin-header fade-in">
          <div className="header-content">
            <h1>Admin Dashboard</h1>
            <p>
              Xush kelibsiz, {user?.first_name || user?.username}! Bu yerda barcha tizim ma'lumotlarini boshqarishingiz
              mumkin.
            </p>
          </div>
          <div className="header-actions">
            <Link to="/admin/products/new" className="btn btn-primary">
              Yangi mahsulot
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid slide-in">
          <div className="stat-card users-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3>{stats.totalUsers}</h3>
              <p>Jami foydalanuvchilar</p>
              <Link to="/admin/users" className="stat-link">
                Batafsil ko'rish
              </Link>
            </div>
          </div>

          <div className="stat-card products-card">
            <div className="stat-icon">📦</div>
            <div className="stat-content">
              <h3>{stats.totalProducts}</h3>
              <p>Jami mahsulotlar</p>
              <Link to="/admin/products" className="stat-link">
                Batafsil ko'rish
              </Link>
            </div>
          </div>

          <div className="stat-card orders-card">
            <div className="stat-icon">🛒</div>
            <div className="stat-content">
              <h3>{stats.totalOrders}</h3>
              <p>Jami buyurtmalar</p>
              <Link to="/admin/orders" className="stat-link">
                Batafsil ko'rish
              </Link>
            </div>
          </div>

          <div className="stat-card revenue-card">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <h3>${stats.totalRevenue.toFixed(2)}</h3>
              <p>Jami daromad</p>
              <Link to="/admin/analytics" className="stat-link">
                Batafsil ko'rish
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions scale-in">
          <h2>Tezkor harakatlar</h2>
          <div className="actions-grid">
            <Link to="/admin/products/new" className="action-card">
              <div className="action-icon">➕</div>
              <h3>Mahsulot qo'shish</h3>
              <p>Yangi mahsulot yaratish</p>
            </Link>

            <Link to="/admin/users" className="action-card">
              <div className="action-icon">👤</div>
              <h3>Foydalanuvchilar</h3>
              <p>Foydalanuvchilarni boshqarish</p>
            </Link>

            <Link to="/admin/orders" className="action-card">
              <div className="action-icon">📋</div>
              <h3>Buyurtmalar</h3>
              <p>Buyurtmalarni ko'rish</p>
            </Link>

            <Link to="/admin/analytics" className="action-card">
              <div className="action-icon">📊</div>
              <h3>Analitika</h3>
              <p>Hisobotlar va statistika</p>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="recent-activity">
          <div className="activity-section fade-in">
            <div className="section-header">
              <h2>So'nggi buyurtmalar</h2>
              <Link to="/admin/orders" className="view-all-link">
                Barchasini ko'rish
              </Link>
            </div>

            <div className="activity-list">
              {stats.recentOrders.length > 0 ? (
                stats.recentOrders.slice(0, 5).map((order, index) => (
                  <div key={order.id} className="activity-item" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="activity-info">
                      <h4>Buyurtma #{order.id}</h4>
                      <p>
                        {order.user.first_name} {order.user.last_name}
                      </p>
                      <span className="activity-date">{new Date(order.created_at).toLocaleDateString("uz-UZ")}</span>
                    </div>
                    <div className="activity-status">
                      <span className={`status-badge ${order.status}`}>{getStatusText(order.status)}</span>
                    </div>
                    <div className="activity-amount">${order.total}</div>
                  </div>
                ))
              ) : (
                <p className="no-activity">Hali buyurtmalar yo'q</p>
              )}
            </div>
          </div>

          <div className="activity-section fade-in">
            <div className="section-header">
              <h2>Yangi foydalanuvchilar</h2>
              <Link to="/admin/users" className="view-all-link">
                Barchasini ko'rish
              </Link>
            </div>

            <div className="activity-list">
              {stats.recentUsers.length > 0 ? (
                stats.recentUsers.slice(0, 5).map((user, index) => (
                  <div key={user.id} className="activity-item" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="user-avatar">
                      {user.first_name ? user.first_name[0].toUpperCase() : user.username[0].toUpperCase()}
                    </div>
                    <div className="activity-info">
                      <h4>
                        {user.first_name} {user.last_name}
                      </h4>
                      <p>{user.email}</p>
                      <span className="activity-date">{new Date(user.date_joined).toLocaleDateString("uz-UZ")}</span>
                    </div>
                    <div className="activity-status">
                      <span className={`status-badge ${user.is_active ? "active" : "inactive"}`}>
                        {user.is_active ? "Faol" : "Nofaol"}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-activity">Yangi foydalanuvchilar yo'q</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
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

export default AdminPanel
