"use client"

import { useAuth } from "../../contexts/AuthContext"
import { Navigate } from "react-router-dom"

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Yuklanmoqda...</p>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (adminOnly && !user.is_superadmin) {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute
