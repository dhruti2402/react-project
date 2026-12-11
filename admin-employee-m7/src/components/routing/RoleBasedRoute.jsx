import React from 'react'
import { Navigate,Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const RoleBasedRoute = ({allowedRole}) => {

    const {user} = useAuth();


    if(user?.role !== allowedRole){
        return < Navigate  to='/unauthorized'/>
    }


  return <Outlet />
}

export default RoleBasedRoute
