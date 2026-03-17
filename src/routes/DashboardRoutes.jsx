import React from 'react'
import { Route, Routes } from 'react-router-dom'
import DashboardLayout from '../layouts/dashbaord/DashboardLayout'
import DashboardPage from '../pages/DashboardPage'

const DashboardRoutes = () => {
  return (
    
    <Routes>

        <Route element={<DashboardLayout />}>
        
        <Route path='/dashbaord' element={<DashboardPage />} />

        </Route>

    </Routes>
  )
}

export default DashboardRoutes
