import React from 'react'
import {BrowserRouter,Routes , Route} from "react-router-dom"
import Signup from './Component/Signup'
import Login from './Component/Login'
import Otp from './Component/OTP'
import Home from './Component/Home'
const App = () => {


  return (
    <div>

      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup/>}/>
         <Route path="/login" element={<Login/>}/>
         <Route path="/otp" element={<Otp/>}/>
         <Route path="/home" element={<Home/>}/>
        </Routes>

      </BrowserRouter>
      
    </div>
  )
}

export default App
