import React from 'react'
import {  Routes, Route } from 'react-router-dom'
import Home from '../Components/HOME/Home'
import ViewReservations from '../Components/ViewReservations/ViewReservations'
const AppRoutes = () => {
  return (
   
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/view-reservations" element={<ViewReservations />} />
      </Routes>
    
  )
}

export default AppRoutes

