import React from 'react';

const Contact= () =>{
  return (
   <>
   <section className='w-full py-20 bg-[pink]'>
    <div className='max-w-5xl mx-auto px-8'>
      <h2 className='text-3xl font-bold text-center mb-6'>
        Contact Us
      </h2>
       <p className='text-center text-gray mb-12'>
        We'd love to hear from you. Reach out for orders, feedbacks and queries.
        </p>

    <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>

      <div className='space-y-4 p-8'>
        <h3 className='text-xl font-semi-bold'>Get in Touch</h3>
        <p>Email: bakeo@gmail.com</p>
        <p>Phone: +9194******99</p>
        <p>Location: Kerala, India</p>

      </div>

      <div className='bg-[#fff] p-8 rounded-xl shadow'>
        <form className='space-y-5'>
          <input 
          type='text'
          placeholder='Your Name'
          className='w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#993333]'
          />

          <input 
          type='email'
          placeholder='Your Email'
          className='w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#993333]'
          />

          <textarea
          rows='4'
          placeholder='Your Message'
          className='w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#993333]'
          >

          </textarea>

          <button type='submit' className='bg-[#993333] text-white px-6 py-3 rounded-full hover:bg-black transition'>
            Send Message
          </button>
         
        </form>
      </div>
      
    </div>
    </div>
   
   </section>
   </>

  );
};

export default Contact;