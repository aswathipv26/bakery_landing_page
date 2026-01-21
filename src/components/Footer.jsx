import React from 'react'
import { FaWhatsapp,  FaInstagram, FaFacebook } from "react-icons/fa";
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <>
    <footer className='bg-[#993333] py-10 text-white'>
      <div className='max-w-6xl mx-auto px-8'>
        
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left'>

          <div>
            <h3 className='text-2xl font-bold mb-2'>
              Bakeo
            </h3>
            <p className='text-sm opacity-90'>
              Freshly baked goodness, made with love.
            </p>
          </div>

          <div>
            <h4 className='font-smeibold mb-3'>
              Quick Links
            </h4>
            <ul className='space-y-2 text-sm'>
              <li><Link to='/'>Home</Link></li>
              <li><Link to='/about'>About Us</Link></li>
              <li><Link to='/menu'>Menu</Link></li>
              <li><Link to='/contact'>Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className='font-smeibold mb-3'>
              Follow Us
              </h4>
            <div className='flex justify-center md:justify-start gap-4'>
              <Link to='/contact' className='hover:text-black transition-text-xl'>
                <FaWhatsapp />
              </Link>
               <Link to='/contact' className='hover:text-black transition-text-xl'>
                <FaInstagram />
              </Link>
               <Link to='/contact' className='hover:text-black transition-text-xl'>
                <FaFacebook  />
              </Link>
            </div>
          </div>

        </div>

        <div className='border-t border-white/30 mt-8 pt-4 text-sm text-center opacity-80'>
          &copy;{new Date().getFullYear()} Bakeo. All rights reserved
        </div>

      </div>
    </footer>
    </>
  );
};

export default Footer;
