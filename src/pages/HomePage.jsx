import React from 'react';
import { useNavigate } from 'react-router-dom';
import cakeImage from '../assets/images/homeimg.jpg';
import Menu from './Menu';

const HomePage=() =>{
  const navigate = useNavigate();
  return (
    <>
  <section className='w-full h-[500px] flex items-center px-10'>
      <div className='w-[70%] h-full flex flex-col justify-center gap-8 px-30'>
        <h1 className='text-[#000] font-bold text-3xl'>Freshly baked goodness, <br />made with love</h1>
        <p className='text-[#000] text-sm-w-[600px]'> Bakeo offers a delightful selection of breads, pastries, croissants,
            and sweet treats<br /> crafted with quality ingredients and care.</p>
            <div className='flex items-center gap-4'>
           <button onClick={() => navigate("/menu")}
           className='bg-[#993333] text-[#fff] px-5 py-2 rounded-full hover:bg-[#000] '>
            Shop Now
            </button>
            </div>
      </div>
      <div className='w-[30%] h-full mt-10 '>
      <img src= {cakeImage} alt='baked' className='w-[450px] h-[450px] object-cover rounded-xl'/>
    </div>
    </section>
  
    <section className='w-full py-16 bg-[#ffc0cb]'>
      <div className='max-w-6xl mx-auto px-10 text-center'>
        <h2 className='text-3xl font-bold mb-10'>
          Why Choose Bakeo
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          <div className='bg-[#fff] p-6 rounded-xl shadow'>
            <h3 className='font-semibold text-lg mb-2'>Freshly Baked Daily</h3>
            <p className='text-sm text-gray-600'>
              Every item is baked fresh each morning with care.
              </p>
          </div>

          <div className='bg-[#fff] p-6 rounded-xl shadow'>
            <h3 className='font-semibold text-lg mb-2'>Premium Ingredients</h3>
            <p className='text-sm text-gray-600'>
              We use high-quality ingredients for rich taste.
            </p>
          </div>

          <div className='bg-[#fff] p-6 rounded-xl shadow'>
            <h3 className='font-semibold text-lg mb-2'>Made with Love</h3>
            <p className='text-sm text-gray-600'>
              Every recipe is crafted with passion and warmth.
            </p>
          </div>
        </div>
      </div>
    </section>

    <Menu />

    <section className='w-full bg-[#ffc0cb] py-20'>
      <div className='max-w-4xl mx-auto px-10 text-center'>
        <h2 className='font-bold text-3xl mb-4'>About Bakeo</h2>
          <p className='text-gray leading-relaxed mb-6'>
          Bakeo is a cozy bakery dedicated to creating, comforting, homemade-style baked goods<br /> 
          From soft pastries to delightful desserts, every bite is made to bring happiness.
          </p>

          <button onClick={() => navigate("/about")}
          className='bg-[#993333] text-white px-6 py-3 rounded-full hover:bg-black'>
            Read More
          </button>
      </div>
    </section>
    </>

  );
};

export default HomePage;
