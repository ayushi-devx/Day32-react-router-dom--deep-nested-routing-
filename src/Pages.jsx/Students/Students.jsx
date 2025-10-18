import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Students() {
  return (
    <div>
      <h2>students</h2>
      <nav>
        <Link to='students1'>students1</Link>
      <Link to='students2'>studenrs2</Link>
      </nav>
      <Outlet/>
    </div>
  )
}

export default Students
