"use client"

import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../../contexts/AuthContext"
import "./AdminLayout.css"

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const menuItems = [
    {
      path: "/admin",
      icon: "🏠",
      label: "Dashboard",
    },
    {
      path: "/admin/users",
      icon: "👥",
      label: "Foydalanuvchilar",
    },
    {
      path: "/admin/products",
      icon: "📦",
      label: "Mahsulotlar",
    },
    {
      path: "/admin/orders",
      icon: "🛒",
      label: "Buyurtmalar",
    },
    {
      path: "/admin/analytics",
      icon: "📊",
      label: "Analitika",
    },
  ]

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <div className="admin-layout">
      {/* Mobile Menu Toggle */}
      <button className="mobile-menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <Link to="/admin" className="admin-logo">
            <span className="logo-icon">⚙️</span>
            <span className="logo-text">Admin Panel</span>
          </Link>
        </div>

        <div className="admin-user-info">
          <div className="admin-avatar">
            {user?.first_name ? user.first_name[0].toUpperCase() : user?.username[0].toUpperCase()}
          </div>
          <div className="admin-details">
            <h3>
              {user?.first_name} {user?.last_name}
            </h3>
            <p>Super Admin</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
              onClick={() => setSidebarOpen(false)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="back-to-store">
            <span className="nav-icon">🏪</span>
            <span className="nav-label">Do'konga qaytish</span>
          </Link>
          <button onClick={handleLogout} className="logout-btn">
            <span className="nav-icon">🚪</span>
            <span className="nav-label">Chiqish</span>
          </button>
        </div>
      </aside>

      {/* Sidebar Overlay */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}

      {/* Main Content */}
      <main className="admin-main">
        <div className="admin-container">{children}</div>
      </main>
    </div>
  )
}

export default AdminLayout
