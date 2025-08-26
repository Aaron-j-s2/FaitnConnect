import React from 'react'
import { Link } from 'react-router-dom'
import { IoIosLogOut } from "react-icons/io";
import { RiAdminFill } from "react-icons/ri";
function AdminHeader() {
  return (
    <div>
      {/* Top Bar */}
        <div className="flex justify-between items-center bg-white px-6 py-4 shadow">
          <h4 className="text-2xl flex text-purple-600 font-bold"><RiAdminFill className='text-2xl mt-1' />Admin</h4>
          <div className="flex items-center space-x-3">
        
            <Link to='/login'><button className=" bg-purple-500 hover:bg-black flex text-white font-bold py-2 px-8 rounded">
          LOG OUT <IoIosLogOut className='text-2xl font-extrabold ps-1'  />
        </button></Link>
          </div>
        </div>
    </div>
  )
}

export default AdminHeader
