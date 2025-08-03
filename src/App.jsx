

import Home from './pages/Home/Home'
import {  Route,  Routes, useNavigate } from 'react-router-dom'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
import React, { useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './Firebase';



const App = () => {

   const navigate = useNavigate()

   useEffect(() => {
     onAuthStateChanged(auth, (user) => {
       if (user) {
         console.log('Logged In')
         navigate('/')
       } else {
         console.log('Log out')
         navigate('/login')
      }
    })
   }, [])
  

  return (
    <div>
      <ToastContainer theme='dark'/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
         <Route path='/login' element={<Login/>}></Route>
          <Route path='/player/:id' element={<Player/>}></Route>
      </Routes>
    </div>
  )
}

export default App