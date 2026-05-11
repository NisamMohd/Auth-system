import React, { createContext, useContext } from 'react'
import { useNavigate } from 'react-router-dom'

const DashboardContext = createContext()

export function DashboardProvider({children}) {
const navigate = useNavigate()
  function goToHome(){
    navigate('/')
  }
  function goToProfile(){
    navigate('/dashboard/profile')
  }
  function goToSettings(){
    navigate('/dashboard/settings')
  }
  return (
    <DashboardContext.Provider
        value={{
            goToHome,
            goToProfile,
            goToSettings
        }}>
            {children}
        </DashboardContext.Provider>
  )
}

export function useDash(){
    return useContext(DashboardContext)
}