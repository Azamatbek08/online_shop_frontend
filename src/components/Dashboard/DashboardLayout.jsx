"use client"

import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { useAuth } from "../../contexts/AuthContext"
import "./DashboardLayout.css"

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const { user } = useAuth()

  const menuItems = [
    {
      path: "/dashboard",
      icon: "🏠",
      label: "Dashboard",
    },
    {
      path: "/orders",
      icon: "📦",
      label: "Buyurtmalar",
    },
    {
      path: "/wishlist",
      icon: "❤️",
      label: "Sevimlilar",
    },
    {
      path: "/profile",
      icon: "👤",
      label: "Profil",
    },
  ]

  return (
    <div className="dashboard-layout">
      {/* Mobile Menu Toggle */}
      <button className="mobile-menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="user-info">
            <div className="user-avatar">
              {user?.first_name ? user.first_name[0].toUpperCase() : user?.username[0].toUpperCase()}
            </div>
            <div className="user-details">
              <h3>
                {user?.first_name} {user?.last_name}
              </h3>
              <p>{user?.email}</p>
            </div>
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
        </div>
      </aside>

      {/* Sidebar Overlay */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="container">{children}</div>
      </main>
    </div>
  )
}

export default DashboardLayout
