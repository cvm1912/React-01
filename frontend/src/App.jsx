import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import AddTodo from './Components/AddTodo'
import TaskList from './Components/TaskList'
import UpdateTodo from './Components/UpdateTodo'

const App = () => {
  return (
    <>
     <Navbar/>
     <Routes>
       <Route path='/' element={<TaskList/>} />
       <Route path='/add' element={<AddTodo/>} />
       <Route path='/update/:id' element={<UpdateTodo/>} />
     </Routes>
    </>
  )
}

export default App
