import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import { Link } from 'react-router-dom'
import { getAllUsersAPI } from '../../services/allAPIs';

function AdminUser() {

  const[token,setToken]=useState('')
   const[userdetails,setUserDetails]=useState('')

  const handlegetAllusers=async()=>{
         const reqHeader = {
    Authorization: `Bearer ${token}`
  };
  console.log(reqHeader);
  
    try {
            const result=await getAllUsersAPI(reqHeader)
          console.log(result);
          setUserDetails(result.data)

      
      
    } catch (error) {
      console.log(error);
      
    }
  }
console.log(token);


    useEffect(()=>{ 
     setToken(sessionStorage.getItem("token"))
    
     
     },[])
  
     useEffect(() => {
    if (token) {
      handlegetAllusers();
    }
  }, [token]);

  return (
    <div>
     
      <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <div className="w-50 bg-white shadow-md hidden md:block">
        <div className="pt-4 text-center ">
         <img src="https://i.postimg.cc/5yQ5LNqp/logo.png"    alt="" />
        </div>
        <div className="py-10 px-5 space-y-3">
         <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
    <Link to='/adminhome'> <h4> Dashboard </h4></Link>
  </div>

  <div className="text-purple-700 text-xl font-semibold bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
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

       <div className="min-h-screen bg-purple-50 p-6">
      <h2 className="text-3xl text-center  text-purple-800 mb-6">Users-List</h2>

  
        
        
{
  userdetails.length > 0 ? (
       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {userdetails.map(item => (<div className="bg-white rounded-2xl shadow p-5 hover:shadow-lg transition group cursor-pointer">
          <div className="flex items-center gap-4">
             <img
              src={item.profile? item.profile: `https://cdn.pixabay.com/photo/2020/07/01/12/58/icon-5359553_1280.png`}
              alt={item.name}
              className="w-16 h-16 rounded-full border-2 border-purple-500"
            />
            <div>
              <h4 className="text-lg font-bold text-gray-800">{item.username}</h4>
              
            </div>
          </div>
          <div className="mt-4 space-y-1 text-sm text-gray-700">
            <p><span className="font-semibold">Email:</span> {item.email}</p>
            <p><span className="font-semibold">Bio:</span> {item.bio}</p>
            <p><span className="font-semibold">Role:</span> {item.role}</p>
            
          </div>
          <div className="mt-4 ">
            <button className="w-full bg-purple-500  text-white py-2 rounded-lg font-semibold hover:bg-purple-600 transition">
              Delete User
            </button>
          </div>
        </div>))} </div>) :"no users"}
      

    
        

     
    </div>
    
       
      </div>
    </div>
      
    </div>
  )
}

export default AdminUser
