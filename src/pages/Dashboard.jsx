import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Outlet, useNavigate } from 'react-router-dom'
import { useDash } from '../context/DashboardContext'
import avatar from '../assets/avatar.webp'

function Dashboard() {
  const { user, logout } = useAuth()
  const { goToHome, goToProfile, goToSettings } = useDash()
  const navigate = useNavigate()

  
  return (
    <div className="min-h-screen bg-slate-100 flex">
      <aside className="w-64 bg-white border-r border-slate-200 p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-800 mb-5"
            onClick={() => navigate('/dashboard')}
        >
          Dashboard
        </h2>

        <nav className="space-y-2">
          <button
            onClick={goToHome}
            className="w-full rounded-xl px-4 py-3 text-left text-slate-700 transition hover:bg-slate-100"
          >
            Home
          </button>

          <button
            onClick={goToProfile}
            className="w-full rounded-xl px-4 py-3 text-left text-slate-700 transition hover:bg-slate-100"
          >
            Profile
          </button>

          <button
            onClick={goToSettings}
            className="w-full rounded-xl px-4 py-3 text-left text-slate-700 transition hover:bg-slate-100"
          >
            Settings
          </button>
        </nav>

        <div className="mt-8 pt-6 border-t border-slate-200">
          <button
            onClick={logout}
            className="w-full rounded-xl bg-slate-800 py-3 font-medium text-white transition hover:bg-slate-700"
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-8">
        <div className="mb-6 flex items-center justify-between rounded-2xl bg-white px-6 py-4 shadow-sm border border-slate-200">
          <div>
            <h1 className="text-2xl font-semibold text-slate-800">
              Welcome, {user?.username}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage your account and dashboard activity
            </p>
          </div>

          <img
            src={user?.avatar || avatar}
            alt="avatar"
            className="h-12 w-12 rounded-full object-cover border border-slate-200"
          />
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
          <Outlet />

          
        </div>
      </main>
    </div>
  )
}

export default Dashboard