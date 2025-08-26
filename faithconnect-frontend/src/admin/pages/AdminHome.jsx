import React from 'react'
import AdminHeader from '../components/AdminHeader';
import { Link } from 'react-router-dom';
import { BarChart } from '@mui/x-charts/BarChart';
function AdminHome() {
  


  return (
    <div>
       <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <div className="w-50 bg-white shadow-md hidden md:block">
        <div className="pt-4 text-center ">
         <img src="https://i.postimg.cc/5yQ5LNqp/logo.png"    alt="" />
        </div>
        <div className="py-10 px-5 space-y-3">
         <div className="text-purple-700 text-xl font-semibold bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
    <Link to='/adminhome'> <h4> Dashboard </h4></Link>
  </div>

  <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
<Link to='/adminusers'><h4>Users</h4></Link>
  </div>

   <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
 <Link to='/adminevent'><h4>    Event</h4></Link>
  </div>

   <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
 <Link to='/admindonation'><h4>  Donation</h4></Link>
  </div>

  <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
   <Link to='/adminsermons'><h4>  Sermons</h4></Link>
    </div>

  
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Top Bar */}
        <AdminHeader/>

 <div className="py-6 px-30 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-10 justify-center justify-items-center ">


<div className="bg-purple-100 p-6   w-100 h-40 rounded-2xl shadow hover:hover:shadow-lg transition">
    <h5 className="text-gray-700 text-xl">Total Members</h5>
    <h5 className="text-5xl pt-7 text-center font-bold text-purple-800 my-auto">123</h5>
  </div>

  <div className="bg-purple-100 p-6   w-100 h-40 rounded-2xl shadow hover:hover:shadow-lg transition">
    <h5 className="text-gray-700 text-xl">Upcoming Events</h5>
    <h5 className="text-5xl pt-7 text-center font-bold text-purple-800 my-auto">5</h5>
  </div>

  <div className="bg-purple-100 p-6   w-100 h-40 rounded-2xl shadow hover:hover:shadow-lg transition">
    <h5 className="text-gray-700 text-xl">Donations Received</h5>
    <h5 className="text-5xl pt-7 text-center font-bold text-purple-800 my-auto">20000</h5>
  </div>

  <div className="bg-purple-100 p-6   w-100 h-40 rounded-2xl shadow hover:hover:shadow-lg transition">
    <h5 className="text-gray-700 text-xl">Total Sermons</h5>
    <h5 className="text-5xl pt-7 text-center font-bold text-purple-800 my-auto">26</h5>
  </div>

  

 

 
  




  </div>

    
       
      </div>
    </div>

    
    </div>
  )
}

export default AdminHome
