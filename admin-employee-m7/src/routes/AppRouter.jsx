import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { lazy, Suspense } from 'react'

import Login from '../pages/Login'
import Register from '../pages/Register'

import AdminLayout from '../layouts/AdminLayout'

const AdminDashboard = lazy(() => import("../pages/admin/Dashboard"));

import Users from '../pages/admin/Users'

const Employees = lazy(() => import("../pages/admin/Employee"));

import EmployeeDetails from '../pages/admin/EmployeeDetails'
import Settings from '../pages/admin/Settings'
import Profile from '../pages/admin/Profile'

import EmployeeLayout from '../layouts/EmployeeLayout'
import EmployeeDashboard from '../pages/employee/Dashboard'
import Tasks from '../pages/employee/Tasks'

import ProtectedRoutes from '../components/routing/ProtectedRoutes'

import Unauthorized from '../pages/Unauthorized'
import RoleBasedRoute from '../components/routing/RoleBasedRoute'

import GuestRoute from '../components/routing/GuestRoute'

import NotFound from '../pages/NotFound'

import Home from '../pages/home'


const AppRouter = () => {
  return (
    <BrowserRouter>

      <Suspense fallback={<div className="p-6 text-center">Loading page...</div>}>

        <Routes>

          <Route path="/" element={<Home />} />

          <Route element={<GuestRoute />}>

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

          </Route>


          <Route path='/unauthorized' element={<Unauthorized />} />


          <Route element={<ProtectedRoutes />}>


            {/* admin */}

            <Route element={<RoleBasedRoute allowedRole="admin" />}>

              <Route path='/admin' element={<AdminLayout />}>

                <Route index element={<AdminDashboard />} />

                <Route path='users' element={<Users />} />

                <Route path='employees' element={<Employees />} />
                <Route path='employees/:empId' element={<EmployeeDetails />} />

                <Route path='settings' element={<Settings />} />
                <Route path='profile' element={<Profile />} />

              </Route>

            </Route>

            {/* employee */}

            <Route element={<RoleBasedRoute allowedRole="employee" />}>

              <Route path='/employee' element={<EmployeeLayout />}>

                <Route index element={<EmployeeDashboard />} />

                <Route path='profile' element={<Profile />} />
                <Route path='tasks' element={<Tasks />} />

              </Route>

            </Route>

          </Route>

          <Route path='*' element={< NotFound />} />

        </Routes>

      </Suspense>

    </BrowserRouter>
  )
}

export default AppRouter
