
import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Courses from './Pages.jsx/Courses/Courses'
import Courses1 from './Pages.jsx/Courses/Courses1'
import Courses2 from './Pages.jsx/Courses/Courses2'
import Dashboard from './Pages.jsx/Dashboard/Dashboard'
import Dashboard1 from './Pages.jsx/Dashboard/Dashboard1'
import Dashboard2 from './Pages.jsx/Dashboard/Dashboard2'
import Students from './Pages.jsx/Students/Students'
import Students1 from './Pages.jsx/Students/Students1'
import Students2 from './Pages.jsx/Students/Students2'
import Courses11 from './Pages.jsx/Courses/Courses11'
import Courses12 from './Pages.jsx/Courses/Courses12'
import Courses111 from './Pages.jsx/Courses/Courses111'
import Courses112 from './Pages.jsx/Courses/Courses112'

function App() {

  return (
    <>
    <Link to='/courses'>Courses</Link>
    <Link to='/dashboard'>Dashboard</Link>
    <Link to='/students'>Students</Link>
      <Routes>
        <Route path='/courses' element={<Courses/>}>
          
          <Route path='courses1' element={<Courses1/>}>
            <Route path='courses1.1' element={<Courses11/>}>
              <Route path='courses111' element={<Courses111/>}/>
              <Route path='courses112' element={<Courses112/>}/>
            </Route>
            <Route path='courses1.2' element={<Courses12/>}/>
          </Route>
          <Route path='courses2' element={<Courses2/>}/>

        </Route>
        <Route path='/dashboard' element={<Dashboard/>}>
          <Route path='dashboard1' element={<Dashboard1/>}/>
          <Route path='dashboard2' element={<Dashboard2/>}/>

        </Route>
        <Route path='/students' element={<Students/>}>
          <Route path='students1' element={<Students1/>}/>
          <Route path='students2' element={<Students2/>}/>
          
        </Route>
      </Routes>
    </>
  )
}

export default App
