import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Dashboard() {
  return (
    <div>
      <h2>dashboard</h2>
      <nav>
        <Link to='dashboard1'>dashboard1</Link>
      <Link to='dashboard2'>dashboard2</Link>
      </nav>
      <Outlet/>
    </div>
  )
}

export default Dashboard
