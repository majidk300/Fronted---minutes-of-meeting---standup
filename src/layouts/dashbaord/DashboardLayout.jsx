import React from 'react'
import DashboardNavbar from '../../components/dashboardComponents/DashboardNavbar'
import DashboardSidebar from '../../components/dashboardComponents/DashboardSidebar'
import { Outlet } from 'react-router-dom'

const DashboardLayout = () => {
  return (
    <div>
      <DashboardNavbar />
      <DashboardSidebar />

      <Outlet />
    </div>
  )
}

export default DashboardLayout
