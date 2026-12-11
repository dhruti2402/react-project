import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const GuestRoute = () => {

    const {user} = useAuth();
    const location = useLocation();

    if (user) {

        const from = location.state?.from;

        const dashboard = user.role === "admin" ? "/admin" : "/employee"
        
        return <Navigate to = {from || dashboard} replace/>
        
    }

  return <Outlet/>

}

export default GuestRoute
