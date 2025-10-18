import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Courses() {
  return (
    <div>
    <h2>courses</h2>
   <nav> <Link to='courses1'>courses1</Link>
    <Link to='courses2'>courses2</Link></nav>
    <Outlet/>
    </div>
  )
}

export default Courses
