import React from 'react';
import cupcake from '../assets/images/cupcake.jpg';
import pudding from '../assets/images/pudding.jpg';
import donut from '../assets/images/donut.jpg';
import croissant from '../assets/images/croissant.jpg';
import pastry from '../assets/images/pastry.jpg';

const menuItems = [
  {
   name: "Cup Cake",
   desc: "Soft and fluffy cupcakes topped with creamy frosting",
   price: "₹120",
   image: cupcake,
  },
  {
   name: "Pudding",
   desc: "Smooth caramel pudding with rice flavour",
   price: "₹150",
   image: pudding,
  },
  {
    name: "Donut",
    desc: "Freshly glazed donut with a soft center",
    price: "₹90",
    image: donut,
  },
  {
    name: "Croissant",
    desc: "Buttery and flaky French-style croissant",
    price: "₹160",
    image: croissant,
  },
  {
   name: "Pastry",
   desc: "Light layered pastry filled with sweetness",
   price: "₹180",
   image: pastry,
  },
];

const Menu =() =>{
  return (
   <>
    <section className='w-full py-20 bg-[#fff]'>
      <div className='max-w-7xl mx-auto px-10'>
        <h2 className='font-bold text-3xl text-center mb-12'>Our Signature Items</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8'>
          {menuItems.map((item, index) => (
            <div
            key={index}
            className='bg-[#fff7f3] rounded-2xl p-4 text-center shadow hover:shadow-lg transition'
            >
              <img 
              src={item.image}
              alt={item.name}
              className='w-[160px] h-[160px] mx-auto object-cover rounded-full mb-4'
              />
              <h3 className='font-semibold text-lg'>{item.name}</h3>
              <p className='text-sm text-gray my-2'>{item.desc}</p>
              <p className='font-bold text-[#993333] mb-3'>{item.price}</p>
              <button className='bg-[#993333] text-white px-4 py-2 rounded-full hover:bg-black transition'>
                Order Now
              </button>

            </div>

          ))}
        </div>
      </div>
    </section>
   </>
  );
};

export default Menu;