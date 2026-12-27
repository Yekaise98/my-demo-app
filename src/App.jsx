import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Navbar from './Components/Navbar';
import IndiaGovt from './Components/IndiaGovt';

const App = () => {

  // const money= 1000;
  return (
    // <Router>
    //   <div>
    //     <Navbar />
    //   </div>
    //   <Routes>
    //     <Route path="/" element={<Home />} />
    //     <Route path="/about" element={<About />} />
    //     <Route path="/contact" element={<Contact />} />
    //   </Routes>
    // </Router>

    <>
    <IndiaGovt/>
    </>
  )
}

export default App