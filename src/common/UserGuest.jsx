import  React from 'react'
import {AuthContext} from '../context/Auth'
import { Navigate } from 'react-router-dom'
import { useContext } from 'react'

const UserGuest = ({children}) => {
    const {isUserLoggedIn} = useContext(AuthContext)

    if(isUserLoggedIn()){
        return <Navigate to="/account/myorder" />
    }
    return children
}

export default UserGuest