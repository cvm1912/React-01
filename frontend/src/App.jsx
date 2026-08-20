import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import AddTodo from './Components/AddTodo'

const App = () => {
  return (
    <>
     <Navbar/>
     <Routes>
       <Route path='/' element={<h1>task list</h1>} />
       <Route path='/add' element={<AddTodo/>} />
     </Routes>
    </>
  )
}

export default App
