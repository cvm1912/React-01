import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <>
     <Navbar/>
     <Routes>
       <Route path='/' element={<h1>task list</h1>} />
       <Route path='/add' element={<h1>add list</h1>} />
     </Routes>
    </>
  )
}

export default App
