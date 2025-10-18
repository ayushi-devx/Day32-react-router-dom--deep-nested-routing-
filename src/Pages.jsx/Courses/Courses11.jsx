import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Courses11() {
  return (
    <div>
      courses1.1
     <nav>
         <Link to='courses111'>courses1.1.1</Link>
         <Link to='courses112'>courses1.1.2</Link>
     </nav>
     <Outlet/>
    </div>
  )
}

export default Courses11
