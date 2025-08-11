"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../../contexts/AuthContext"
import DashboardLayout from "../../components/Dashboard/DashboardLayout"
import "./Profile.css"

const Profile = () => {
  const [profileData, setProfileData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
  })
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("profile")
  const [message, setMessage] = useState("")

  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      setProfileData({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        city: user.city || "",
        zipCode: user.zipCode || "",
      })
    }
  }, [user])

  const handleProfileChange = (field, value) => {
    setProfileData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handlePasswordChange = (field, value) => {
    setPasswordData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleProfileSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      const response = await fetch("/api/profile/update/", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profileData),
      })

      if (response.ok) {
        setMessage("Profil muvaffaqiyatli yangilandi!")
        setTimeout(() => setMessage(""), 3000)
      } else {
        setMessage("Xatolik yuz berdi. Qayta urinib ko'ring.")
      }
    } catch (error) {
      setMessage("Xatolik yuz berdi. Qayta urinib ko'ring.")
    } finally {
      setLoading(false)
    }
  }

  const handlePasswordSubmit = async (e) => {
    e.preventDefault()

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage("Yangi parollar mos kelmaydi!")
      return
    }

    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      const response = await fetch("/api/profile/change-password/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          current_password: passwordData.currentPassword,
          new_password: passwordData.newPassword,
        }),
      })

      if (response.ok) {
        setMessage("Parol muvaffaqiyatli o'zgartirildi!")
        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        })
        setTimeout(() => setMessage(""), 3000)
      } else {
        setMessage("Joriy parol noto'g'ri yoki xatolik yuz berdi.")
      }
    } catch (error) {
      setMessage("Xatolik yuz berdi. Qayta urinib ko'ring.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="profile-page">
        <div className="page-header fade-in">
          <h1>Profil sozlamalari</h1>
          <p>Shaxsiy ma'lumotlaringizni boshqaring</p>
        </div>

        {message && <div className="message slide-in">{message}</div>}

        {/* Profile Tabs */}
        <div className="profile-tabs slide-in">
          <button
            onClick={() => setActiveTab("profile")}
            className={`tab-btn ${activeTab === "profile" ? "active" : ""}`}
          >
            Shaxsiy ma'lumotlar
          </button>
          <button
            onClick={() => setActiveTab("password")}
            className={`tab-btn ${activeTab === "password" ? "active" : ""}`}
          >
            Parolni o'zgartirish
          </button>
        </div>

        <div className="profile-content">
          {activeTab === "profile" && (
            <div className="profile-form-section scale-in">
              <form onSubmit={handleProfileSubmit} className="profile-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label>Ism</label>
                    <input
                      type="text"
                      value={profileData.first_name}
                      onChange={(e) => handleProfileChange("first_name", e.target.value)}
                      className="form-input"
                      placeholder="Ismingiz"
                    />
                  </div>

                  <div className="form-group">
                    <label>Familiya</label>
                    <input
                      type="text"
                      value={profileData.last_name}
                      onChange={(e) => handleProfileChange("last_name", e.target.value)}
                      className="form-input"
                      placeholder="Familiyangiz"
                    />
                  </div>

                  <div className="form-group full-width">
                    <label>Email</label>
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleProfileChange("email", e.target.value)}
                      className="form-input"
                      placeholder="email@example.com"
                    />
                  </div>

                  <div className="form-group">
                    <label>Telefon</label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => handleProfileChange("phone", e.target.value)}
                      className="form-input"
                      placeholder="+998 90 123 45 67"
                    />
                  </div>

                  <div className="form-group">
                    <label>Shahar</label>
                    <input
                      type="text"
                      value={profileData.city}
                      onChange={(e) => handleProfileChange("city", e.target.value)}
                      className="form-input"
                      placeholder="Shahar nomi"
                    />
                  </div>

                  <div className="form-group full-width">
                    <label>Manzil</label>
                    <input
                      type="text"
                      value={profileData.address}
                      onChange={(e) => handleProfileChange("address", e.target.value)}
                      className="form-input"
                      placeholder="To'liq manzil"
                    />
                  </div>

                  <div className="form-group">
                    <label>Pochta indeksi</label>
                    <input
                      type="text"
                      value={profileData.zipCode}
                      onChange={(e) => handleProfileChange("zipCode", e.target.value)}
                      className="form-input"
                      placeholder="100000"
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Saqlanmoqda..." : "O'zgarishlarni saqlash"}
                </button>
              </form>
            </div>
          )}

          {activeTab === "password" && (
            <div className="password-form-section scale-in">
              <form onSubmit={handlePasswordSubmit} className="password-form">
                <div className="form-group">
                  <label>Joriy parol</label>
                  <input
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={(e) => handlePasswordChange("currentPassword", e.target.value)}
                    className="form-input"
                    placeholder="Joriy parolingiz"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Yangi parol</label>
                  <input
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) => handlePasswordChange("newPassword", e.target.value)}
                    className="form-input"
                    placeholder="Yangi parol"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Yangi parolni tasdiqlang</label>
                  <input
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => handlePasswordChange("confirmPassword", e.target.value)}
                    className="form-input"
                    placeholder="Yangi parolni qayta kiriting"
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "O'zgartirilmoqda..." : "Parolni o'zgartirish"}
                </button>
              </form>

              <div className="password-tips">
                <h4>Xavfsiz parol uchun tavsiyalar:</h4>
                <ul>
                  <li>Kamida 8 ta belgi ishlatilsin</li>
                  <li>Katta va kichik harflar bo'lsin</li>
                  <li>Raqamlar va maxsus belgilar qo'shilsin</li>
                  <li>Shaxsiy ma'lumotlardan foydalanmang</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Profile
