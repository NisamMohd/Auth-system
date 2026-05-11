import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

function Login() {
    const navigate = useNavigate()
    const {login} = useAuth()

    const [email, setEmail] = useState('')
    const [passwd, setPasswd] = useState('')
    const [msg, setMsg] = useState('')

    async function handleSubmit() {
        setMsg('')
        const res = await login({email, passwd})
        if(res.success){
            navigate('/dashboard')
        }else{
            setMsg(res.message)
            setEmail('')
            setPasswd('')
        }
    }
    
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
        <Navbar/>
        <div className="flex-1 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg border border-slate-200">
            <h1 className="text-2xl font-semibold text-slate-800 text-center mb-6">
                Login
            </h1>

            <div className="space-y-4">
                <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-800 outline-none focus:ring-2 focus:ring-slate-400"
                />

                <input
                type="password"
                placeholder="Password"
                value={passwd}
                onChange={(e) => setPasswd(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-800 outline-none focus:ring-2 focus:ring-slate-400"
                />

                {msg && (
                <p className="text-sm text-red-500 text-center">
                    {msg}
                </p>
                )}

                <button
                onClick={handleSubmit}
                className="w-full rounded-xl bg-slate-800 py-3 font-medium text-white transition hover:bg-slate-700"
                >
                Login
                </button>
            </div>
            </div>
        </div>
    </div>
  )
}

export default Login