"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import "./Home.css"

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHomeData()
  }, [])

  const fetchHomeData = async () => {
    try {
      // Fetch featured products and categories
      const [productsRes, categoriesRes] = await Promise.all([
        fetch("/api/products/featured/"),
        fetch("/api/categories/"),
      ])

      if (productsRes.ok && categoriesRes.ok) {
        const products = await productsRes.json()
        const cats = await categoriesRes.json()
        setFeaturedProducts(products.slice(0, 8))
        setCategories(cats.slice(0, 6))
      }
    } catch (error) {
      console.error("Error fetching home data:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Yuklanmoqda...</p>
      </div>
    )
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-shape shape-1"></div>
          <div className="hero-shape shape-2"></div>
          <div className="hero-shape shape-3"></div>
        </div>
        <div className="container">
          <div className="hero-content fade-in">
            <h1 className="hero-title">
              Eng yaxshi mahsulotlar
              <span className="gradient-text"> bir joyda!</span>
            </h1>
            <p className="hero-subtitle">
              Minglab sifatli mahsulotlar, tez yetkazib berish va eng qulay narxlar. Bizning onlayn do'konimizda
              xaridingizni boshlang!
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary btn-large">
                Xarid qilishni boshlash
              </Link>
              <Link to="/categories" className="btn btn-secondary btn-large">
                Kategoriyalar
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title slide-in">Mashhur kategoriyalar</h2>
            <p className="section-subtitle">Eng ko'p sotilayotgan kategoriyalarni ko'ring</p>
          </div>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="category-card scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="category-icon">📦</div>
                <h3 className="category-name">{category.name}</h3>
                <p className="category-count">{category.products_count || 0} mahsulot</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title slide-in">Tavsiya etilgan mahsulotlar</h2>
            <p className="section-subtitle">Eng yaxshi va mashhur mahsulotlar</p>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product, index) => (
              <div key={product.id} className="product-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="product-image">
                  <img
                    src={product.image || `/placeholder.svg?height=200&width=200&query=${product.name}`}
                    alt={product.name}
                  />
                  {product.discount > 0 && <span className="discount-badge">-{product.discount}%</span>}
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-brand">{product.brand}</p>
                  <div className="product-price">
                    <span className="current-price">${product.price}</span>
                    {product.old_price && <span className="old-price">${product.old_price}</span>}
                  </div>
                  <Link to={`/products/${product.id}`} className="btn btn-primary btn-small">
                    Ko'rish
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="section-footer">
            <Link to="/products" className="btn btn-secondary">
              Barcha mahsulotlarni ko'rish
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card slide-in">
              <div className="feature-icon">🚚</div>
              <h3 className="feature-title">Tez yetkazib berish</h3>
              <p className="feature-description">24 soat ichida yetkazib beramiz</p>
            </div>
            <div className="feature-card slide-in" style={{ animationDelay: "0.2s" }}>
              <div className="feature-icon">🔒</div>
              <h3 className="feature-title">Xavfsiz to'lov</h3>
              <p className="feature-description">100% xavfsiz va himoyalangan</p>
            </div>
            <div className="feature-card slide-in" style={{ animationDelay: "0.4s" }}>
              <div className="feature-icon">↩️</div>
              <h3 className="feature-title">Qaytarish kafolati</h3>
              <p className="feature-description">30 kun ichida qaytarish mumkin</p>
            </div>
            <div className="feature-card slide-in" style={{ animationDelay: "0.6s" }}>
              <div className="feature-icon">🎧</div>
              <h3 className="feature-title">24/7 qo'llab-quvvatlash</h3>
              <p className="feature-description">Har doim sizning xizmatingizda</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
