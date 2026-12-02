import  React from 'react'
import {AdminAuthContext} from '../context/AdminAuth'
import { Navigate } from 'react-router-dom'
import { useContext } from 'react'

const AdminGuest = ({children}) => {
    const {isAdminLoggedIn} = useContext(AdminAuthContext)

    if(isAdminLoggedIn()){
        return <Navigate to="/admin/dashboard" />
    }
    return children
}

export default AdminGuest