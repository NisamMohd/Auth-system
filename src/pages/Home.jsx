import React, { useState } from 'react'
import Navbar from '../components/Navbar'

function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg border border-slate-200">
          <h1 className='text-slate-700 text-center font-bold'>React + TailwindCSS</h1>
          <hr />
          <p className="text-slate-700 leading-7 text-center">
            This is React web application project, which is demo of Authenticating system
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home