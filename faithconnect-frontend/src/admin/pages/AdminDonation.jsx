import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { addDonationAPI } from '../../services/allAPIs';

function AdminDonation() {

    
      const [active, setActive] = useState(1);
        const [token, setToken] = useState([])
      const [formData, setFormData] = useState({
    title: "",
    goal: "",
    description: "",
    image:""

  });



     


      const handlesubmit=async()=>{


        const reqHeader = {
                Authorization : `Bearer ${token}`
            }
         console.log(formData);
         
             try{
                const result = await addDonationAPI(formData,reqHeader)
                console.log(result);   
 
                 toast.success("Book Added Successfully", {
                            position: "top-center",
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: false,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                            theme: "light",
                            // transition: Bounce,
                          })

                          
            }
            catch(err){
                console.log(err);
                
            }


      }
    
      useEffect(()=>{ 
   setToken(sessionStorage.getItem("token")) 
   },[])
  
   console.log(token);
   

  return (
    <div>

         <div>
       <div className="min-h-screen flex ">
      {/* Sidebar */}
      <div className="w-50 bg-white shadow-md hidden md:block">
        <div className="pt-4 text-center ">
         <img src="https://i.postimg.cc/5yQ5LNqp/logo.png"    alt="" />
        </div>
        <div className="py-10 px-5 space-y-3">
         <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
    <Link to='/adminhome'> <h4> Dashboard </h4></Link>
  </div>

  <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
<Link to='/adminusers'><h4>Users</h4></Link>
  </div>

   <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
 <Link to='/adminevent'><h4>    Event</h4></Link>
  </div>

   <div className="text-purple-700 text-xl font-semibold bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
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

<div className='flex justify-center items-center mt-10'>

        <div className="inline-flex ">
        <div
          onClick={() => setActive(1)}
          className={`px-6 py-2 transition duration-300  
          ${active === 1 ? 'bg-purple-800  text-white' : 'bg-purple-200 text-gray-800 hover:bg-gray-300'}
          rounded-l-md rounded-r-none`}
        >
          Post Donation
        </div>

        <div
          onClick={() => setActive(2)}
          className={`px-6 py-2 transition duration-300  
          ${active === 2 ? 'bg-purple-800  text-white' : 'bg-purple-200 text-gray-800 hover:bg-gray-300'}
          rounded-r-md rounded-l-none`}
        >
          view Donation
        </div>
      </div>



   </div>

    {
        active==1 ? <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-6 mt-6">
            <h4 className="text-xl font-bold text-purple-700 mb-4">Create Donation Request</h4>
            <div className="space-y-4">
              <div>
                <label className="block font-medium text-gray-700">Title</label>
                <input
  type="text"
  name="title"
  value={formData.title}
  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
  required
  className="w-full border p-2 rounded"
/>
              </div>
              <div>
                <label className="block font-medium text-gray-700">Goal Amount (₹)</label>
               <input
  type="number"
  name="goal"
  value={formData.goal}
  onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
  required
  className="w-full border p-2 rounded"
/>
              </div>
              <div>
                <label className="block font-medium text-gray-700">Image URL</label>
                <input type="text" onChange={(e) =>setFormData({ ...formData, image: e.target.value })} name="image" required className="w-full border p-2 rounded" />
              </div>
              <div>
                <label className="block font-medium text-gray-700">Description</label>
                <textarea
  name="description"
  rows="4"
  value={formData.description}
  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
  required
  className="w-full border p-2 rounded"
/>
              </div>
              <div className="text-right">
                <button  onClick={handlesubmit} className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
                  Submit
                </button>
              </div>
            </div>
          </div> :   <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-6">
            {/* Donation 1 */}
            <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition">
              <img src="https://i.pinimg.com/originals/1d/a3/2c/1da32c03591a9c26aede86107552667c.jpg" alt="Flood Relief" className="w-full h-60 object-cover rounded-lg mb-3" />
              <h4 className="text-lg font-bold text-purple-700">Flood Relief Support</h4>
              <p className="text-sm text-gray-600 mt-1">Help us support families affected by the recent floods.</p>
              <div className="mt-3">
                <div className="flex justify-between text-sm text-gray-700 font-semibold">
                  <span>Goal: ₹10000</span>
                  <span>Raised: ₹7500</span>
                </div>
                 <button className='bg-red-500 hover:bg-red-600 px-4 py-2 m-2 rounded text-white '>Delete</button>
              </div>
            </div>

            {/* Donation 2 */}
            <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition">
              <img src="https://www.provide-education.co.uk/wp-content/uploads/2020/11/Screen-Shot-2020-11-16-at-14.44.03-1080x675.png" alt="Church Roof" className="w-full h-60 object-cover rounded-lg mb-3" />
              <h4 className="text-lg font-bold text-purple-700">Church Roof Renovation</h4>
              <p className="text-sm text-gray-600 mt-1">We are raising funds to repair the damaged roof of the church.</p>
              <div className="mt-3">
                <div className="flex justify-between text-sm text-gray-700 font-semibold">
                  <span>Goal: ₹15000</span>
                  <span>Raised: ₹11000</span>
                </div>
                <button className='bg-red-500 hover:bg-red-600 px-4 py-2 m-2 rounded text-white '>Delete</button>
              </div>
            </div>
          </div>
      }

         
 

    
       
      </div>
    </div>
    </div>
      <ToastContainer />
    </div>
  )
}

export default AdminDonation
