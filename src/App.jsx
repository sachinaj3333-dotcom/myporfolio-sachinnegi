import { useEffect, useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import './App.css';
import 'aos/dist/aos.css';
import { Route, Routes, useLocation } from 'react-router';
import About from './Pages/About.jsx';
import Home from './Pages/Home.jsx';
import Navbar from './Components/Navbar.jsx';
import Skills from './Pages/Skills.jsx';
import Aos from 'aos';

function App() {

  const location = useLocation();

  useEffect(() => {
    Aos.init({
      once: false,
      duration: 800,
    });
  }, []);

  useEffect(()=>{
    window.scrollTo({ top: 0, left: 0, behavior: "instant"});
    Aos.refreshHard();
  },[location.pathname]);


  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/skills' element={<Skills />} />
      </Routes>
    </>
  )
}

export default App
