import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from './Home'
import About from './About';
import NotFound from './NotFound';
import NavBar from './NavBar';
// import EmployeeList from './EmployeeList';
// import employees from '../assets/employees';

function MyRoute() {

  return (
    <>
      <BrowserRouter> 
        <NavBar></NavBar>
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="*" element={<NotFound />}/>
          <Route path="/about" element={<About />}/>
          <Route path="/home" element={<Navigate to={"/"}/>}/>
        </Routes>
        {/* <EmployeeList employees={ employees } /> */}
      </BrowserRouter>
    </>
  )
}

export default MyRoute
