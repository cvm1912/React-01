import React from 'react'
import '../style/AddTodo.css'

const AddTodo = () => {
  return (
    <div className='container'>
      <h1>Add New Todo</h1>
      <form>
        <labe>Title</labe>
        <input type="text" placeholder='title' name='title'/>

         <labe>Description</labe>
        <textarea type="text" placeholder='description' name='title'/>

        <button type='submit'>Add Todo</button>

      </form>
    </div>
  )
}

export default AddTodo
