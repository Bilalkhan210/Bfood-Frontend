import React, { useContext } from 'react'
import { AdminAuthContext } from '../context/AdminAuth'
import { Navigate } from 'react-router-dom' // Yehin underscore ki jagah hyphen (-) lagana hai

const RequireAdmin = ({ children }) => {
  const { isAdminLoggedIn } = useContext(AdminAuthContext)

  if (!isAdminLoggedIn()) {
    return <Navigate to="/admin/login" />
  }

  return children
}

export default RequireAdmin