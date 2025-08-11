"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../../contexts/AuthContext"
import { useCart } from "../../contexts/CartContext"
import { useWishlist } from "../../contexts/WishlistContext"
import "./Header.css"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const { user, logout } = useAuth()
  const { getCartCount } = useCart()
  const { wishlistItems } = useWishlist()
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`)
      setSearchQuery("")
    }
  }

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo">
            <span className="logo-icon">🛍️</span>
            <span className="logo-text">MarketPlace</span>
          </Link>

          {/* Search Bar */}
          <form className="search-form" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Mahsulotlarni qidiring..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn">
              🔍
            </button>
          </form>

          {/* Navigation */}
          <nav className={`nav ${isMenuOpen ? "nav-open" : ""}`}>
            <Link to="/products" className="nav-link">
              Mahsulotlar
            </Link>

            {user ? (
              <>
                <Link to="/wishlist" className="nav-link icon-link">
                  ❤️
                  {wishlistItems.length > 0 && <span className="badge">{wishlistItems.length}</span>}
                </Link>
                <Link to="/cart" className="nav-link icon-link">
                  🛒{getCartCount() > 0 && <span className="badge">{getCartCount()}</span>}
                </Link>
                <div className="user-menu">
                  <button className="user-btn">👤 {user.username}</button>
                  <div className="user-dropdown">
                    <Link to="/dashboard" className="dropdown-link">
                      Dashboard
                    </Link>
                    <Link to="/orders" className="dropdown-link">
                      Buyurtmalar
                    </Link>
                    <Link to="/profile" className="dropdown-link">
                      Profil
                    </Link>
                    {user.is_superadmin && (
                      <Link to="/admin" className="dropdown-link">
                        Admin Panel
                      </Link>
                    )}
                    <button onClick={handleLogout} className="dropdown-link logout-btn">
                      Chiqish
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">
                  Kirish
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Ro'yxatdan o'tish
                </Link>
              </>
            )}
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
