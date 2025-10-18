import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Courses1() {
  return (
    <div>
      courses1
     <nav>
         <Link to='courses1.1'>courses1.1</Link>
      <Link to='courses1.2'>courses1.2</Link>
     </nav>
     <Outlet/>
    </div>
  )
}

export default Courses1
