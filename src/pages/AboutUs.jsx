import React from 'react';
import { useNavigate } from 'react-router-dom';
import aboutImage from '../assets/images/aboutimage.jpg';

const AboutUs =() =>{
  const navigate = useNavigate();
  return (
    <>
    <section className='w-full py-20 bg-[#ffc0cb]'>
    <div className='max-w-6xl mx-auto px-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>

      <div className='flex justify-center'>
        <img 
        src={aboutImage}
        alt='About Image'
        className='w-full max-w-[420px] rounded-xl shadow-lg'
        />
      </div>

    <div>
      <h2 className='text-3xl font-bold mb-6'>About Bakeo</h2>

      <p className='mb-4 leading-relaxed'>
        Bakeo is a warm and welcoming bakery where every creation
        is crafted with care and passion. We believe good food
        brings comfort and happiness.
      </p>

      <p className='mb-4 leading-relaxed'>
         From soft breads to delightful pastries and desserts,
         our baked goods are made using quality ingredients
         and timeless recipes.
      </p>

      <p className='mb-4 leading-relaxed'>
         Whether it’s your morning treat or a special occasion,
         Bakeo is here to make every moment sweeter.
      </p>

      <button onClick={() => navigate("/menu")}
      className='mt-6 bg-[#993333] text-white px-6 py-3 rounded-full hover:bg-[#000]'>
        Explore Our Menu
      </button>
    </div>

    </div>
    </section>
    </>
  );
};

export default AboutUs;

