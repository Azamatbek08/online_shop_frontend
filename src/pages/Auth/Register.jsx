"use client"

import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../../contexts/AuthContext"
import "./Auth.css"

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    first_name: "",
    last_name: "",
    password: "",
    confirmPassword: "",
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const { register, user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      navigate("/dashboard")
    }
  }, [user, navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.username.trim()) {
      newErrors.username = "Username majburiy"
    } else if (formData.username.length < 3) {
      newErrors.username = "Username kamida 3 ta belgidan iborat bo'lishi kerak"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email majburiy"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email formati noto'g'ri"
    }

    if (!formData.first_name.trim()) {
      newErrors.first_name = "Ism majburiy"
    }

    if (!formData.last_name.trim()) {
      newErrors.last_name = "Familiya majburiy"
    }

    if (!formData.password) {
      newErrors.password = "Parol majburiy"
    } else if (formData.password.length < 8) {
      newErrors.password = "Parol kamida 8 ta belgidan iborat bo'lishi kerak"
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = "Parol katta, kichik harf va raqam bo'lishi kerak"
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Parolni tasdiqlash majburiy"
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Parollar mos kelmaydi"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)
    const { confirmPassword, ...userData } = formData
    const result = await register(userData)

    if (result.success) {
      navigate("/dashboard")
    } else {
      setErrors({ general: result.error || "Ro'yxatdan o'tishda xatolik yuz berdi" })
    }
    setLoading(false)
  }

  return (
    <div className="auth-container">
      <div className="auth-background">
        <div className="auth-shape shape-1"></div>
        <div className="auth-shape shape-2"></div>
        <div className="auth-shape shape-3"></div>
      </div>

      <div className="auth-card register-card fade-in">
        <div className="auth-header">
          <h1 className="auth-title">Ro'yxatdan o'ting</h1>
          <p className="auth-subtitle">Yangi hisob yarating</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {errors.general && <div className="error-message slide-in">{errors.general}</div>}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="first_name" className="form-label">
                Ism
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="first_name"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  className={`form-input ${errors.first_name ? "error" : ""}`}
                  placeholder="Ismingiz"
                />
                <span className="input-icon">👤</span>
              </div>
              {errors.first_name && <span className="error-text">{errors.first_name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="last_name" className="form-label">
                Familiya
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="last_name"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  className={`form-input ${errors.last_name ? "error" : ""}`}
                  placeholder="Familiyangiz"
                />
                <span className="input-icon">👤</span>
              </div>
              {errors.last_name && <span className="error-text">{errors.last_name}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="username" className="form-label">
              Username
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className={`form-input ${errors.username ? "error" : ""}`}
                placeholder="Username tanlang"
              />
              <span className="input-icon">@</span>
            </div>
            {errors.username && <span className="error-text">{errors.username}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <div className="input-wrapper">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`form-input ${errors.email ? "error" : ""}`}
                placeholder="email@example.com"
              />
              <span className="input-icon">✉️</span>
            </div>
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Parol
              </label>
              <div className="input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`form-input ${errors.password ? "error" : ""}`}
                  placeholder="Parol yarating"
                />
                <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">
                Parolni tasdiqlang
              </label>
              <div className="input-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`form-input ${errors.confirmPassword ? "error" : ""}`}
                  placeholder="Parolni qayta kiriting"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </button>
              </div>
              {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
            </div>
          </div>

          <div className="form-options">
            <label className="checkbox-wrapper">
              <input type="checkbox" required />
              <span className="checkmark"></span>
              <Link to="/terms" className="terms-link">
                Foydalanish shartlari
              </Link>
              ga roziman
            </label>
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? (
              <>
                <div className="btn-spinner"></div>
                Ro'yxatdan o'tish...
              </>
            ) : (
              "Ro'yxatdan o'tish"
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Hisobingiz bormi?{" "}
            <Link to="/login" className="auth-link">
              Kirish
            </Link>
          </p>
        </div>

        <div className="social-login">
          <div className="divider">
            <span>yoki</span>
          </div>
          <div className="social-buttons">
            <button className="social-btn google-btn">
              <span className="social-icon">🔍</span>
              Google bilan
            </button>
            <button className="social-btn facebook-btn">
              <span className="social-icon">📘</span>
              Facebook bilan
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
