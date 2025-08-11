"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import { useCart } from "../contexts/CartContext"
import { useWishlist } from "../contexts/WishlistContext"
import { useAuth } from "../contexts/AuthContext"
import ProductCard from "../components/Product/ProductCard"
import ProductFilters from "../components/Product/ProductFilters"
import "./Products.css"

const Products = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [totalPages, setTotalPages] = useState(1)
  const [currentPage, setCurrentPage] = useState(1)
  const [showFilters, setShowFilters] = useState(false)

  const [searchParams, setSearchParams] = useSearchParams()
  const { user } = useAuth()
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()

  // Get filters from URL params
  const filters = {
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    brand: searchParams.get("brand") || "",
    sortBy: searchParams.get("sortBy") || "created_at",
    sortOrder: searchParams.get("sortOrder") || "desc",
  }

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [searchParams, currentPage])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        page: currentPage.toString(),
        ...filters,
      })

      const response = await fetch(`/api/products/?${params}`)
      if (response.ok) {
        const data = await response.json()
        setProducts(data.results || data)
        setTotalPages(Math.ceil((data.count || data.length) / 12))
      }
    } catch (error) {
      console.error("Error fetching products:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await fetch("/api/categories/")
      if (response.ok) {
        const data = await response.json()
        setCategories(data)
      }
    } catch (error) {
      console.error("Error fetching categories:", error)
    }
  }

  const updateFilters = (newFilters) => {
    const params = new URLSearchParams()
    Object.entries({ ...filters, ...newFilters }).forEach(([key, value]) => {
      if (value) params.set(key, value)
    })
    setSearchParams(params)
    setCurrentPage(1)
  }

  const clearFilters = () => {
    setSearchParams({})
    setCurrentPage(1)
  }

  const handleAddToCart = async (productId) => {
    if (!user) {
      // Redirect to login
      return
    }
    await addToCart(productId, 1)
  }

  const handleWishlistToggle = async (productId) => {
    if (!user) {
      // Redirect to login
      return
    }

    if (isInWishlist(productId)) {
      await removeFromWishlist(productId)
    } else {
      await addToWishlist(productId)
    }
  }

  if (loading && products.length === 0) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Mahsulotlar yuklanmoqda...</p>
      </div>
    )
  }

  return (
    <div className="products-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header fade-in">
          <h1 className="page-title">Mahsulotlar</h1>
          <p className="page-subtitle">
            {products.length > 0 ? `${products.length} ta mahsulot topildi` : "Mahsulotlar topilmadi"}
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="products-toolbar slide-in">
          <div className="search-section">
            <div className="search-wrapper">
              <input
                type="text"
                placeholder="Mahsulotlarni qidiring..."
                value={filters.search}
                onChange={(e) => updateFilters({ search: e.target.value })}
                className="search-input"
              />
              <button className="search-btn">🔍</button>
            </div>
          </div>

          <div className="toolbar-actions">
            <button className="filter-toggle" onClick={() => setShowFilters(!showFilters)}>
              🔧 Filtrlar
            </button>

            <select
              value={`${filters.sortBy}-${filters.sortOrder}`}
              onChange={(e) => {
                const [sortBy, sortOrder] = e.target.value.split("-")
                updateFilters({ sortBy, sortOrder })
              }}
              className="sort-select"
            >
              <option value="created_at-desc">Yangi mahsulotlar</option>
              <option value="price-asc">Arzon narx</option>
              <option value="price-desc">Qimmat narx</option>
              <option value="name-asc">Nomi (A-Z)</option>
              <option value="name-desc">Nomi (Z-A)</option>
            </select>
          </div>
        </div>

        <div className="products-content">
          {/* Filters Sidebar */}
          <ProductFilters
            categories={categories}
            filters={filters}
            updateFilters={updateFilters}
            clearFilters={clearFilters}
            showFilters={showFilters}
            setShowFilters={setShowFilters}
          />

          {/* Products Grid */}
          <div className="products-main">
            {loading ? (
              <div className="products-loading">
                <div className="spinner"></div>
                <p>Yuklanmoqda...</p>
              </div>
            ) : products.length > 0 ? (
              <>
                <div className="products-grid">
                  {products.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={() => handleAddToCart(product.id)}
                      onWishlistToggle={() => handleWishlistToggle(product.id)}
                      isInWishlist={isInWishlist(product.id)}
                      animationDelay={index * 0.1}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="pagination">
                    <button
                      onClick={() => setCurrentPage(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="pagination-btn"
                    >
                      ← Oldingi
                    </button>

                    <div className="pagination-numbers">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`pagination-number ${currentPage === page ? "active" : ""}`}
                        >
                          {page}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => setCurrentPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="pagination-btn"
                    >
                      Keyingi →
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="no-products">
                <div className="no-products-icon">📦</div>
                <h3>Mahsulotlar topilmadi</h3>
                <p>Qidiruv shartlaringizni o'zgartiring yoki filtrlarni tozalang</p>
                <button onClick={clearFilters} className="btn btn-primary">
                  Filtrlarni tozalash
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products
