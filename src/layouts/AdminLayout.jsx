import React, { useContext } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { 
  FaHome, 
  FaThLarge, 
  FaUtensils, 
  FaShoppingBag, 
  FaSignOutAlt 
} from 'react-icons/fa'
import { AdminAuthContext } from '../context/AdminAuth' // <-- Path apne folder ke hisab se check kar lein

const AdminLayout = ({ children }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { logout } = useContext(AdminAuthContext) // <-- Context se logout function nikal liya

  // LocalStorage se admin ka data nikalna
  const adminData = JSON.parse(localStorage.getItem('xfoodie-admin'))
  const adminName = adminData?.name || 'Admin'

  const handleLogout = () => {
    // 1. Context ka logout function call karein (state clear karne ke liye)
    if (logout) {
      logout()
    } else {
      // Fallback agar context available na ho
      localStorage.removeItem('xfoodie-admin')
    }
    
    // 2. Login page par redirect kar dein
    navigate('/admin/login')
  }

  // Sidebar links configuration with React Icons
  const navLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <FaHome className="w-4 h-4" /> },
    { name: 'Categories', path: '/admin/category', icon: <FaThLarge className="w-4 h-4" /> },
    { name: 'Dishes', path: '/admin/dishes', icon: <FaUtensils className="w-4 h-4" /> },
    { name: 'Orders', path: '/admin/orders', icon: <FaShoppingBag className="w-4 h-4" /> },
  ]

  return (
    <div className="min-h-screen flex bg-gray-100">
      
      {/* 1. Sidebar */}
      <aside className="w-64 bg-[#1e293b] text-white flex flex-col shadow-md">
        {/* Brand / Logo Header */}
        <div className="h-16 flex items-center px-6 bg-[#0f172a]">
          <span className="text-xl font-bold tracking-wider text-white">
            B<span className="text-orange-500">FOOD</span>
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-slate-800 text-white' 
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* 2. Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm">
          {/* Welcome Message */}
          <div className="text-sm font-medium text-gray-800">
            Welcome, <span className="font-semibold">{adminName}</span>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-md transition duration-150 shadow-sm"
          >
            <FaSignOutAlt className="w-4 h-4" />
            Logout
          </button>
        </header>

        {/* Dynamic Page Content Area */}
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>

    </div>
  )
}

export default AdminLayout