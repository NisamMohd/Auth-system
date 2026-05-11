import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'


function Register() {
    const navigate = useNavigate()
    
    const {register, isUserExist} = useAuth()

    const [fname, setFname] = useState('')
    const [uname, setUname] = useState('')
    const [email, setEmail] = useState('')
    const [passwd, setPasswd] = useState('')

    const [msg, setMsg] = useState('')
    async function handleSubmit(){
            const emailRegex =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            setMsg('')
            if(!fname || !uname || !email || !passwd){
                setMsg('All fields are required')
                return
            }

            if(fname.length < 2){
                setMsg('Required 2+ charectors')
                setFname('')
                return
            }

            if(uname.length < 3 || uname.length > 20){
                setMsg('username must be 3-20 charectors')
                setUname('')
                return
            }

            if(!emailRegex.test(email)){
                setMsg('Email format should be example@email.com')
                setEmail('')
                return
            }

            if(passwd.length < 6){
                setMsg('Password required 6+ charectors')
                setPasswd('')
                return
            }

            const userExist = await isUserExist({email,uname})

            if(userExist.emailExist){
                setMsg('Email alredy exists...')
                setEmail('')
                return
            }

            if (userExist.unameExist){
                setMsg('Username alredy exists...')
                setUname('')
                return
            }

            const res = await register({
                username: uname,
                email: email,
                password: passwd,
                fullName: fname
            })

            if(!res.success){
                setMsg('Registration failed..try gain...')
                setEmail('')
                setFname('')
                setPasswd('')
                setUname('')
                return
            }

            
            navigate('/login')


    }
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
        <Navbar />

        <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg border border-slate-200">
            <h1 className="text-2xl font-semibold text-slate-800 text-center mb-6">
            Create account
            </h1>

            <div className="space-y-4">
            <input
                type="text"
                placeholder="Full Name"
                value={fname}
                onChange={(e) => setFname(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-800 outline-none focus:ring-2 focus:ring-slate-400"
            />

            <input
                type="text"
                placeholder="Username"
                value={uname}
                onChange={(e) => setUname(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-800 outline-none focus:ring-2 focus:ring-slate-400"
            />

            <input
                type="email"
                placeholder="example@email.com"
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
                Register
            </button>
            </div>
        </div>
        </div>
    </div>
  )
}

export default Register