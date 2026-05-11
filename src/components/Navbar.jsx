import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'


function Navbar() {
  const navigate = useNavigate()
  const {user} = useAuth()

  function login(){
    navigate('/login')
  }

  function register(){
    navigate('/register')
  }
  return (
    <div className=' mt-0 py-3 shadow-[0_5px_5px_rgba(0,0,0,0.25)]'>
      <nav className='font-bold text-slate-700 flex mt-2.5 mb-2.5 ml-2 gap-4 justify-between flex-wrap '>
        <h1 className='text-3xl tracking-wider me-auto'>React Advance Week</h1>
        <button 
          onClick={login}
          className='bg-blue-600 text-white inline-block px-7 py-2 rounded-full hover:bg-blue-500 shadow-[0_5px_5px_rgba(0,0,0,0.25)]'
        >Login</button>
        <button 
          className='bg-green-700 text-white inline-block px-7 py-2 rounded-full hover:bg-green-600 shadow-[0_5px_5px_rgba(0,0,0,0.25)] mr-2'
          onClick={register}
        >
          Register</button>
      </nav>
    </div>
  )
}

export default Navbar