import React from 'react';
import './index.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import AboutUs from './pages/AboutUs';
import Menu from './pages/Menu';
import Contact from './pages/Contact';
import Footer from './components/Footer';


function App() {
  return (
   <>
   <BrowserRouter>
   <Header />

   <Routes>
   <Route path='/' element={<HomePage />} />
   <Route path='/bakery_landing_page' element={<HomePage />} />
   <Route path='/about' element={<AboutUs />} />
   <Route path='/menu' element={<Menu />} />
   <Route path='/contact' element={<Contact />} />
   </Routes>

   <Footer />
   </BrowserRouter>

   </>
  );
};

export default App;
