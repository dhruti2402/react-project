import React from 'react'
import { useAuth } from '../../context/AuthContext'
import Button from './Button';
import { Navigate, replace } from 'react-router-dom';

const Header = ({title}) => {

    const {user , logout} = useAuth();

    const handleLogout = () => {
     
          logout();
          Navigate("/login", {replace : true})
    }

  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">

      <h1 className="text-xl font-bold">{title}</h1>

      <div className="flex items-center gap-4">
        
        <span className="text-gray-600">
          {user?.name}
        </span>

        <Button variant="danger" onClick={handleLogout}>
          Logout
        </Button>

      </div>

    </header>
  );
}

export default Header;
