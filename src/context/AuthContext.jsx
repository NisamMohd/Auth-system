import axios from 'axios'
import React, { createContext, useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import avatar from '../assets/avatar.webp'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(true)

  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user")
    return stored ? JSON.parse(stored) : null
  })

  async function appendLog(type, userId) {
    try {
      const res = await axios.get(
        `http://localhost:3001/logs/${userId}`
      )

      const logData = res.data

      const updatedLog = {
        ...logData,
        [type]: [...logData[type], new Date().toISOString()]
      }

      await axios.put(
        `http://localhost:3001/logs/${userId}`,
        updatedLog
      )
    } catch (error) {
      console.error("log update failed", error)
    }
  }

  async function login(credentials) {
    setIsLoading(true)

    try {
      const res = await axios.get(
        `http://localhost:3001/users?email=${credentials.email}&password=${credentials.passwd}`
      )

      const data = res.data

      if (data.length > 0) {
        const loggedUser = data[0]

        setUser(loggedUser)
        localStorage.setItem("user", JSON.stringify(loggedUser))

        await appendLog("login", loggedUser.id)

        return { success: true }
      }

      return {
        success: false,
        message: "Invalid Credentials"
      }
    } finally {
      setIsLoading(false)
    }
  }

  async function register(userData) {
    setIsLoading(true)
    const emailRegex =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    try {
      const res = await axios.post(
        "http://localhost:3001/users",
        {
          ...userData,
          avatar,
          createdAt: new Date().toISOString()
        }
      )

      const newUser = res.data

      await axios.post(
        "http://localhost:3001/logs",
        {
          id: newUser.id,
          login: [],
          logout: []
        }
      )

      return { success: true }
    } finally {
      setIsLoading(false)
    }
  }

  async function logout() {
    if (user) {
      await appendLog("logout", user.id)
    }

    setUser(null)
    localStorage.removeItem("user")
    navigate('/')
  }

  function isAuthenticated() {
    return user !== null
  }

  async function isUserExist(credentials) {
    const [emailres, unameres] = await Promise.all([
      axios.get(`http://localhost:3001/users?email=${credentials.email}`),
      axios.get(`http://localhost:3001/users?username=${credentials.uname}`)
    ])

    const emailData = emailres.data
    const unameData = unameres.data

    return {
      unameExist: unameData.length > 0,
      emailExist: emailData.length > 0
    }

    
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated,
        isUserExist
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}