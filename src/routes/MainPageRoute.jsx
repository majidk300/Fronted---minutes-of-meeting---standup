import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Signin from '../features/Signin'
import Signup from '../features/Signup'
import HomePage from '../pages/HomePage'
import Error404 from '../components/error/Error404'

const MainPageRoute = () => {
  return (
    <Routes>

        <Route element={<MainLayout />}>
          <Route path='/' element={<HomePage />}></Route>
          <Route path="/login" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />

          {/* Error route */}
          {/* <Route path='*' element={<Error404 />} /> */}
          
        </Route>

    </Routes>

  )
}

export default MainPageRoute
