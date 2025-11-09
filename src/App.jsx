import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Agencies from './pages/Agencies'
import Projects from './pages/Projects'
import Navbar from './components/Navbar/Navbar'
import FullScreenNav from './components/Navbar/FullScreenNav'

const App = () => {
  return (
    <div className='overflow-x-hidden' >
      <Navbar />
      <FullScreenNav />
     <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/agencies' element={<Agencies/>} />
      <Route path='/projects' element={<Projects/>} />
     </Routes>
    </div>
  )
}

export default App
