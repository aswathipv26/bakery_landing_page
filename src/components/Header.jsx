import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars,  FaTimes } from "react-icons/fa";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <header className='w-full bg-white shadow px-8 py-4 flex items-center justify-between'>
      <h1 className='text-2xl font-bold text-[#993333]'>
        Bakeo
       </h1>
        <ul className='hidden md:flex gap-6 font-medium'>
          <li className='hover:text-[#993333]'><Link to='/'>Home</Link></li>
           <li className='hover:text-[#993333]'><Link to='/about'>About Us</Link></li>
            <li className='hover:text-[#993333]'><Link to='/menu'>Menu</Link></li>
             <li className='hover:text-[#993333]'><Link to='/contact'>Contact</Link></li>
        </ul>

        <div className='md:hidden'>
          {menuOpen ? (
            <FaTimes
              className="text-2xl text-[#993333] cursor-pointer"
              onClick={() => setMenuOpen(false)}
            />
          ) : (
            <FaBars
              className="text-2xl text-[#993333] cursor-pointer"
              onClick={() => setMenuOpen(true)}
            />
          )}
        </div>
    </header>
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col items-center gap-6 py-6 font-medium">
            <li onClick={() => setMenuOpen(false)}>
              <Link to="/">Home</Link>
            </li>
            <li onClick={() => setMenuOpen(false)}>
              <Link to="/about">About Us</Link>
            </li>
            <li onClick={() => setMenuOpen(false)}>
              <Link to="/menu">Menu</Link>
            </li>
            <li onClick={() => setMenuOpen(false)}>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      )}
      </>
  );
};

export default Header;