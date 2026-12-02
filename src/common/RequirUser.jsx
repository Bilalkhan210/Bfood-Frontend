import React, { useContext } from 'react'
import { AuthContext } from '../context/Auth'
import { Navigate } from 'react-router-dom' // Yehin underscore ki jagah hyphen (-) lagana hai

const RequireUser = ({ children }) => {
  const { isUserLoggedIn } = useContext(AuthContext)

  if (!isUserLoggedIn()) {
    return <Navigate to="/login" />
  }

  return children
}

export default RequireUser