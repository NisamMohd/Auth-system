import Home from './pages/Home'
import Login from './pages/Login'
import { Routes, Route } from 'react-router-dom'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import { DashboardProvider } from './context/DashboardContext'
import Logs from './components/Logs'


function App() {

  return (
    <div>
      <DashboardProvider>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/dashboard' element={<Dashboard/>} >
          <Route index element={<Logs/>} />
          <Route path='profile' element={<Profile/>} />
          <Route path='settings' element={<Settings/>} />

        </Route>
      </Routes>
      </DashboardProvider>
    </div>
  )
}

export default App