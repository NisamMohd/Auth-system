import React from 'react'
import { useAuth } from '../context/AuthContext'

function Profile() {
    const {user} = useAuth()
  return (
    <div>
        <p>Full Name : {user?.fullName}</p>
        <p>Email : {user?.email}</p>
    </div>
  )
}

export default Profile