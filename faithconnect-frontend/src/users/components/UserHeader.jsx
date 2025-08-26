import React from 'react';
import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { Link } from 'react-router-dom';



function UserHeader() {
 
  return (
    <div>

        <header className="w-full bg-white shadow pe-8  py-2 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center space-x-1">
        <img src="https://i.postimg.cc/5yQ5LNqp/logo.png" width={300} alt="" />
      </div>

     
     <div className='flex gap-8'>
     <Link to='/'> <h5 className='purple-text text-xl '>Home</h5></Link>
      <Link to='/sermons'> <h5 className='purple-text text-xl '>Sermons</h5></Link>
      <Link to='/events'><h5 className='purple-text text-xl '>Events</h5></Link>
      <Link to='/prayerrequest'><h5 className='purple-text text-xl '>Prayers</h5></Link>
      
      <Link to='/donation'><h5 className='purple-text text-xl '>Donation</h5></Link>
      <Link to='/about'><h5 className='purple-text text-xl '>About</h5></Link>

     </div>


      {/* Right Section */}
      <div className="flex items-center space-x-4">
       
       <Link to='/login'><button className=" bg-purple-500 hover:bg-black text-white font-bold py-2 px-8 rounded">
          LOGIN
        </button></Link>

        
      </div>
    </header>
      
    </div>
  )
}

export default UserHeader
