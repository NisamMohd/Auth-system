import React, { useState } from "react"
import axios from "axios"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

function Settings() {
  const { user, setUser, logout } = useAuth()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState(user?.fullName || "")
  const [username, setUsername] = useState(user?.username || "")
  const [password, setPassword] = useState("")
  const [msg, setMsg] = useState("")

  async function handleUpdate() {
    try {
      setMsg("")

      if (!user) return

      if (username !== user.username) {
        const res = await axios.get(
          `http://localhost:3001/users?username=${username}`
        )

        if (res.data.length > 0) {
          setMsg("Username already exists")
          return
        }
      }

      const updatedUser = {
        ...user,
        fullName,
        username,
      }

      await axios.put(
        `http://localhost:3001/users/${user.id}`,
        updatedUser
      )

      setUser(updatedUser)
      localStorage.setItem("user", JSON.stringify(updatedUser))

      setMsg("Profile updated successfully")
    } catch (error) {
      console.log(error)
      setMsg("Update failed")
    }
  }

  async function handlePasswordChange() {
    try {
      setMsg("")

      if (!password.trim()) {
        setMsg("Enter new password")
        return
      }

      const updatedUser = {
        ...user,
        password,
      }

      await axios.put(
        `http://localhost:3001/users/${user.id}`,
        updatedUser
      )

      setUser(updatedUser)
      localStorage.setItem("user", JSON.stringify(updatedUser))
      setPassword("")
      setMsg("Password changed successfully")
    } catch (error) {
      console.log(error)
      setMsg("Password update failed")
    }
  }

  async function handleDelete() {
    try {
      await axios.delete(`http://localhost:3001/users/${user.id}`)
      await axios.delete(`http://localhost:3001/logs/${user.id}`)
      logout()
      navigate("/")
    } catch (error) {
      console.log(error)
      setMsg("Failed to delete account")
    }
  }

  return (
  <div className="flex justify-center py-6">
    <div className="w-full max-w-xl rounded-2xl bg-white p-8 shadow-sm border border-slate-200">
      <h2 className="text-2xl font-semibold text-slate-800 mb-6">
        Settings
      </h2>

      {msg && (
        <p className="mb-5 text-sm text-center text-slate-600">
          {msg}
        </p>
      )}

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Full Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-800 outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Username
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-800 outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        <button
          onClick={handleUpdate}
          className="w-full rounded-xl bg-slate-800 py-3 font-medium text-white transition hover:bg-slate-700"
        >
          Update Profile
        </button>
      </div>

      <hr className="my-8 border-slate-200" />

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            New Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-800 outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        <button
          onClick={handlePasswordChange}
          className="w-full rounded-xl bg-slate-800 py-3 font-medium text-white transition hover:bg-slate-700"
        >
          Change Password
        </button>
      </div>

      <hr className="my-8 border-slate-200" />

      <button
        onClick={handleDelete}
        className="w-full rounded-xl border border-red-200 py-3 font-medium text-red-600 transition hover:bg-red-50"
      >
        Delete Account
      </button>
    </div>
  </div>
)
}

export default Settings