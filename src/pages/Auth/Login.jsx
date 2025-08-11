"use client"

import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../../contexts/AuthContext"
import "./Auth.css"

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const { login, user } = useAuth()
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
    }

    if (!formData.password) {
      newErrors.password = "Parol majburiy"
    } else if (formData.password.length < 6) {
      newErrors.password = "Parol kamida 6 ta belgidan iborat bo'lishi kerak"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)
    const result = await login(formData.username, formData.password)

    if (result.success) {
      navigate("/dashboard")
    } else {
      setErrors({ general: result.error || "Login xatolik yuz berdi" })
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

      <div className="auth-card fade-in">
        <div className="auth-header">
          <h1 className="auth-title">Xush kelibsiz!</h1>
          <p className="auth-subtitle">Hisobingizga kiring</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {errors.general && <div className="error-message slide-in">{errors.general}</div>}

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
                placeholder="Username kiriting"
              />
              <span className="input-icon">👤</span>
            </div>
            {errors.username && <span className="error-text">{errors.username}</span>}
          </div>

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
                placeholder="Parol kiriting"
              />
              <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <div className="form-options">
            <label className="checkbox-wrapper">
              <input type="checkbox" />
              <span className="checkmark"></span>
              Meni eslab qol
            </label>
            <Link to="/forgot-password" className="forgot-link">
              Parolni unutdingizmi?
            </Link>
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? (
              <>
                <div className="btn-spinner"></div>
                Kirish...
              </>
            ) : (
              "Kirish"
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Hisobingiz yo'qmi?{" "}
            <Link to="/register" className="auth-link">
              Ro'yxatdan o'ting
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

export default Login
