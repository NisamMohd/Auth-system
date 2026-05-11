import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'


function Logs() {
    const {user} = useAuth()
    const [logs, setLogs] = useState(null)
    const [msg, setMsg] = useState('')

    useEffect(() =>{
        setMsg('')
        async function fetchlogs(){
            try{
                    const res = await axios.get(`http://localhost:3001/logs/${user?.id}`)
                    setLogs(res.data)
                }catch(err){
                    setMsg(err.message)
            }
        }
        if(user?.id){
        fetchlogs()
        
    }},[user])
  return (
    <>
    <h1 className='text-xl font-semibold text-slate-800'>Logs</h1>
          <hr />
          <div className='flex justify-between'>
            <div>
               <h1 className='text-xl font-semibold text-slate-800'>Login</h1>
               {logs?.login.map((time,index) => (
                  <ul>
                    <li key={index}>login recorded: {time}</li>
                  </ul>
               ))}
            </div>
            <div>
               <h1 className='text-xl font-semibold text-slate-800'>logout</h1>
               {logs?.logout.map((time,index) => (
                <ul>
                  <li key={index}>logout recorded: {time}</li>
                </ul>
               ))}
            </div>
          </div>
          </>
  )
}

export default Logs