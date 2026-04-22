import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Footer from './components/Footer'
import AllRooms from './pages/AllRooms'
import RoomDetails from './pages/RoomDetails'
import MyBookings from './pages/MyBookings'
import HotelReg from './components/HotelReg'
import Layout from './components/HotelOwner/Layout'
import Dashboard from './components/HotelOwner/Dashboard'
import AddRoom from './components/HotelOwner/AddRoom'
import ListRoom from './components/HotelOwner/ListRoom'
import About from './pages/About'


const App = () => {
  const isOwnerPath = useLocation().pathname.includes("owner")
  return (
    <div>

      {!isOwnerPath && <Navbar />}
      {false && <HotelReg />}
      <div className='min-h-[70vh]'>
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/rooms' element={<AllRooms />}></Route>
          <Route path='/rooms/:id' element={<RoomDetails />} />
          <Route path='/my-bookings' element={<MyBookings />} />
          <Route path='/owner' element={<Layout />}>

          <Route>
            <Route index element={<Dashboard />} />
            <Route path='add-room' element={<AddRoom />} />
            <Route path='list-room' element={<ListRoom />} />
            <Route path="/about" element={<About />} />
           </Route> 
          </Route>
        </Routes>




      </div>
      <Footer />
    </div>
  )
}

export default App
