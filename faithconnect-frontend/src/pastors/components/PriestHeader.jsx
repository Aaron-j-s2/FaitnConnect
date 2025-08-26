import React from 'react'
import { Link } from 'react-router-dom'
import { IoIosLogOut } from "react-icons/io";

function PriestHeader() {
  return (
    <div>
      <header className="w-full bg-white shadow pe-8 py-2 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center space-x-1">
        <img src="https://i.postimg.cc/5yQ5LNqp/logo.png" width={300} alt="" />
      </div>

     
     <div className='flex gap-8'>
    

     </div>


      {/* Right Section */}
      <div className="flex items-center space-x-4">
       
       <Link to='/login'><button className=" bg-purple-500 hover:bg-black flex text-white font-bold py-2 px-8 rounded">
          LOG OUT <IoIosLogOut className='text-2xl font-extrabold ps-1'  />
        </button></Link>

        
      </div>
    </header>
    </div>
  )
}

export default PriestHeader
