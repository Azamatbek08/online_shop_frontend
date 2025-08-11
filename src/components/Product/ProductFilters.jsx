"use client"

import { useState } from "react"
import "./ProductFilters.css"

const ProductFilters = ({ categories, filters, updateFilters, clearFilters, showFilters, setShowFilters }) => {
  const [priceRange, setPriceRange] = useState({
    min: filters.minPrice || "",
    max: filters.maxPrice || "",
  })

  const handlePriceChange = (field, value) => {
    const newRange = { ...priceRange, [field]: value }
    setPriceRange(newRange)
    updateFilters({
      minPrice: newRange.min,
      maxPrice: newRange.max,
    })
  }

  const brands = ["Nike", "Adidas", "Samsung", "Apple", "Sony", "LG", "Zara", "H&M"] // This would come from API

  return (
    <>
      {/* Mobile Filter Overlay */}
      {showFilters && (
        <div className="filter-overlay" onClick={() => setShowFilters(false)}>
          <div className="filter-modal" onClick={(e) => e.stopPropagation()}>
            <div className="filter-header">
              <h3>Filtrlar</h3>
              <button onClick={() => setShowFilters(false)} className="close-btn">
                ✕
              </button>
            </div>
            <FilterContent
              categories={categories}
              filters={filters}
              updateFilters={updateFilters}
              clearFilters={clearFilters}
              brands={brands}
              priceRange={priceRange}
              handlePriceChange={handlePriceChange}
            />
          </div>
        </div>
      )}

      {/* Desktop Filters Sidebar */}
      <div className="filters-sidebar">
        <div className="filters-header">
          <h3>Filtrlar</h3>
          <button onClick={clearFilters} className="clear-filters-btn">
            Tozalash
          </button>
        </div>
        <FilterContent
          categories={categories}
          filters={filters}
          updateFilters={updateFilters}
          clearFilters={clearFilters}
          brands={brands}
          priceRange={priceRange}
          handlePriceChange={handlePriceChange}
        />
      </div>
    </>
  )
}

const FilterContent = ({ categories, filters, updateFilters, clearFilters, brands, priceRange, handlePriceChange }) => {
  return (
    <div className="filters-content">
      {/* Categories */}
      <div className="filter-section">
        <h4 className="filter-title">Kategoriyalar</h4>
        <div className="filter-options">
          {categories.map((category) => (
            <label key={category.id} className="filter-option">
              <input
                type="radio"
                name="category"
                value={category.id}
                checked={filters.category === category.id.toString()}
                onChange={(e) => updateFilters({ category: e.target.value })}
              />
              <span className="checkmark"></span>
              <span className="option-text">{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="filter-section">
        <h4 className="filter-title">Narx oralig'i</h4>
        <div className="price-inputs">
          <input
            type="number"
            placeholder="Min"
            value={priceRange.min}
            onChange={(e) => handlePriceChange("min", e.target.value)}
            className="price-input"
          />
          <span className="price-separator">-</span>
          <input
            type="number"
            placeholder="Max"
            value={priceRange.max}
            onChange={(e) => handlePriceChange("max", e.target.value)}
            className="price-input"
          />
        </div>
      </div>

      {/* Brands */}
      <div className="filter-section">
        <h4 className="filter-title">Brendlar</h4>
        <div className="filter-options">
          {brands.map((brand) => (
            <label key={brand} className="filter-option">
              <input
                type="radio"
                name="brand"
                value={brand}
                checked={filters.brand === brand}
                onChange={(e) => updateFilters({ brand: e.target.value })}
              />
              <span className="checkmark"></span>
              <span className="option-text">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Quick Filters */}
      <div className="filter-section">
        <h4 className="filter-title">Tezkor filtrlar</h4>
        <div className="quick-filters">
          <button
            onClick={() => updateFilters({ sortBy: "price", sortOrder: "asc" })}
            className={`quick-filter-btn ${filters.sortBy === "price" && filters.sortOrder === "asc" ? "active" : ""}`}
          >
            Arzon narx
          </button>
          <button
            onClick={() => updateFilters({ discount: "true" })}
            className={`quick-filter-btn ${filters.discount === "true" ? "active" : ""}`}
          >
            Chegirmali
          </button>
          <button
            onClick={() => updateFilters({ rating: "4" })}
            className={`quick-filter-btn ${filters.rating === "4" ? "active" : ""}`}
          >
            4+ yulduz
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductFilters
