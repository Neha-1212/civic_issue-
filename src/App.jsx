import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from "react";



import GpaPage from './first.jsx'
import HomePage from './second.jsx'
import Footer from './third.jsx'
import Navbar from './fourth.jsx'

import FeedbackForm from './feedback.jsx'
import ComplaintForm from './six.jsx';
import ComplaintPage from './five.jsx';

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <GpaPage/>
      <HomePage/>
      <Footer/>
      <Navbar/>
      <ComplaintPage/>
      <ComplaintForm/>
      <FeedbackForm/>
        
      
      
    </>
  )
}

export default App;
