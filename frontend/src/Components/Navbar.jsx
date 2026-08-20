import React from 'react'
import {Link} from 'react-router-dom'
import '../style/Navbar.css'

const Navbar = () => {
  return (
    <div className='navbar'>
        <div className='left'>
            <h1>Navbar</h1>
        </div>

        <div className='right'>
            <ul>
              <l1><Link to='/'>List</Link></l1>
              <l1><Link to='/add'>Add Task</Link></l1>
            </ul>
        </div>

       

    </div>
  )
}

export default Navbar
