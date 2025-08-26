import React, { useEffect } from 'react'
import { FaCheckCircle, FaEdit, FaTimes } from "react-icons/fa";
import { Button, Drawer, DrawerHeader, DrawerItems, Label, Textarea, TextInput } from "flowbite-react";
import { useState } from "react";
import { HiEnvelope } from "react-icons/hi2";
import UserHeader from '../components/UserHeader';
import Footer from '../../components/Footer';
import { AddprayerAPI } from '../../services/allAPIs';

function Profile() {
  const [isOpen, setIsOpen] = useState(false);
   const[token,setToken]=useState('')
 const handleClose = () => setIsOpen(false);
const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    address:"",
   prayerRequest:""
  });

 const [active, setActive] = useState(1)

const  handleAddPrayer=async()=>{
    console.log("hii");
    const reqHeader = {
                Authorization : `Bearer ${token}`
            }
        console.log(reqHeader);

        try {
          const result=await AddprayerAPI(formData,reqHeader)
          console.log(result);
          
        } catch (error) {
          console.log(error);
          
        }
     

 }

 useEffect(()=>{ 
    setToken(sessionStorage.getItem("token"))
   
    
    },[])
 
    useEffect(() => {
   if (token) {
      handleAddPrayer();
   }
 }, [token]);
 

  return (
    <div>
      <UserHeader/>
       <div>
     
      <div className=' h-50 '>
        <h5 className='text-5xl text-center pt-5 m-5'>Profile</h5>
        <h2 className='text-2xl text-center text-purple-500'>Walking in faith, living in His purpose.</h2>
        <div className='ps-15 '>
          <img src="https://th.bing.com/th/id/OIP.dzAFA0penTdNr4uOQ4i5OgHaEK?w=318&h=180&c=7&r=0&o=7&dpr=1.7&pid=1.7&rm=3" className="w-50 h-50 rounded-full border-10  border-purple-400 object-cover" alt="" />
        </div>
      </div>

     <div className='bg-purple-400 mt-5 pt-6'>
       <div className="flex text-justify justify-between items-start ps-20 pt-28 pe-20  ">
        <div>
          <h4 className="text-4xl font-bold flex items-center gap-2">
            AARON
            <FaCheckCircle className="text-blue-500" />
          </h4>
          <p className="mt-4 text-lg text-gray-800 max-w-4xl">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum dignissimos nam voluptas, architecto totam
            voluptatem qui consequatur explicabo asperiores illum dolorem non sequi ipsam vero! Dolore cum aliquid amet
            recusandae? Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse culpa ratione a voluptates natus
            magni eius consequuntur velit sint commodi ipsum fuga nulla, dignissimos officiis aut cum quos dolore alias.
          </p>
        </div>
        <button onClick={() => setIsOpen(true)} className="border border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold px-2 py-2 rounded flex items-center ">
          <FaEdit />
          Edit
        </button>
        <Drawer open={isOpen} onClose={handleClose} className='!bg-amber-50'>
          <DrawerHeader className='!text-black' title="Edit Profile" titleIcon={FaEdit} />

          <DrawerItems>
            <form action="#">
              <div className="flex justify-center mt-6 relative">
                <img
                  src="https://lh3.googleusercontent.com/a/ACg8ocLC0fp7S_pv0XWTFN43yDdOWZZ1TRYumier_JYjAkPEfG64m_c=s432-c-no"
                  alt="Profile"
                  className="w-40 h-40 rounded-full object-cover  shadow-md"
                />
                <div className="absolute bottom-2 right-[calc(50%-80px)] bg-yellow-400 rounded p-2">
                  <FaEdit className="text-white" />
                </div>
              </div>
              <div className="mb-6">
                <Label htmlFor="Usename" className="mb-2 block  !text-amber-900">
                  Username
                </Label>
                <input id="subject" className="w-full border rounded px-4 py-2" name="subject" placeholder="Let us know how we can help you" />
              </div>
              <div className="mb-6">
                <Label htmlFor="Usename" className="mb-2 block  !text-amber-900">
                  New Password
                </Label>
                <input id="subject" className="w-full border rounded px-4 py-2" name="subject" placeholder="Let us know how we can help you" />
              </div>
              <div className="mb-6">
                <Label htmlFor="Usename" className="mb-2 block  !text-amber-900">
                  Confrim Password
                </Label>
                <input id="subject" className="w-full border rounded px-4 py-2" name="subject" placeholder="Let us know how we can help you" />
              </div>
              <div className="mb-6">
                <Label htmlFor="message" className="mb-2 block  !text-amber-900">
                  Your message
                </Label>
                <textarea
                  rows="3"
                  placeholder="Bookstore user"
                  className="w-full border rounded px-4 py-2 resize-none"
                ></textarea>
              </div>

              <div className="flex justify-center gap-4 mt-6">
                <button type="button" className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600">
                  Cancel
                </button>
                <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
                  Save
                </button>
              </div>

            </form>
          </DrawerItems>
        </Drawer>
      </div>


      <div className='flex justify-center items-center mt-10'>

        <div className="inline-flex ">
        <div
          onClick={() => setActive(1)}
          className={`px-6 py-2 transition duration-300  
          ${active === 1 ? 'bg-purple-800  text-white' : 'bg-purple-200 text-gray-800 hover:bg-gray-300'}
          rounded-l-md rounded-r-none`}
        >
          Request Prayer
        </div>

        <div
          onClick={() => setActive(2)}
          className={`px-6 py-2 transition duration-300  
          ${active === 2 ? 'bg-purple-800  text-white' : 'bg-purple-200 text-gray-800 hover:bg-gray-300'}
          rounded-r-md rounded-l-none`}
        >
          Request Histroy
        </div>
      </div>



   </div>






     {
      active==2 ? 
          <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl  text-center text-white  mb-6">Past Prayer Requests</h2>

      {/* Request 1 */}
      <div className="bg-white border border-purple-500 rounded-xl p-5 shadow-md hover:shadow-lg mb-6">
        <p><span className="font-semibold">Name:</span> John Doe</p>
        <p><span className="font-semibold">Email:</span> john@example.com</p>
        <p><span className="font-semibold">Phone:</span> +91 9876543210</p>
        <p><span className="font-semibold">Place:</span> Kochi</p>
        <p><span className="font-semibold">Date:</span> 2025-08-01</p>
        <p><span className="font-semibold">Time:</span> 20:12 PM</p>
        <p><span className="font-semibold">Request:</span> Please pray for my family health.</p>

        <div className="flex items-center justify-between mt-4">
          <span className="bg-green-100 text-green-600 border border-green-500 text-sm font-semibold px-3 py-1 rounded-full">Accepted</span>
          <div className="flex gap-2">
            <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">Edit</button>
            <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
          </div>
        </div>
      </div>

      {/* Request 2 */}
      <div className="bg-white border border-purple-500 rounded-xl p-5 shadow-md hover:shadow-lg mb-6">
        <p><span className="font-semibold">Name:</span> Jane Smith</p>
        <p><span className="font-semibold">Email:</span> jane@example.com</p>
        <p><span className="font-semibold">Phone:</span> +91 9876543222</p>
      <p><span className="font-semibold">Place:</span> Kochi</p>
        <p><span className="font-semibold">Date:</span> 2025-08-01</p>
        <p><span className="font-semibold">Time:</span> 20:12 PM</p>
        <p><span className="font-semibold">Request:</span> Pray for my job interview next week.</p>

        <div className="flex items-center justify-between mt-4">
          <span className="bg-red-100 text-red-600 border border-red-500 text-sm font-semibold px-3 py-1 rounded-full">Rejected</span>
          <div className="flex gap-2">
            <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">Edit</button>
            <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
          </div>
        </div>
      </div>

      {/* Request 3 */}
      <div className="bg-white border border-purple-500 rounded-xl p-5 shadow-md hover:shadow-lg">
        <p><span className="font-semibold">Name:</span> Robert Mathew</p>
        <p><span className="font-semibold">Email:</span> robert@example.com</p>
        <p><span className="font-semibold">Phone:</span> +91 9999988888</p>
        <p><span className="font-semibold">Place:</span> Kochi</p>
        <p><span className="font-semibold">Date:</span> 2025-08-01</p>
        <p><span className="font-semibold">Time:</span> 20:12 PM</p>
        <p><span className="font-semibold">Request:</span> Healing from sickness.</p>

        <div className="flex items-center justify-between mt-4">
          <span className="bg-yellow-100 text-yellow-600 border border-yellow-500 text-sm font-semibold px-3 py-1 rounded-full">Pending</span>
          <div className="flex gap-2">
            <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">Edit</button>
            <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
          </div>
        </div>
      </div>
    </div>
      :  
     
      <div className="max-w-7xl mx-auto px-4 py-10">
  <h2 className="text-3xl  text-white text-center mb-8">Send a Prayer Request</h2>
  <div className="bg-white p-6 shadow-lg rounded-lg space-y-4 border border-purple-300">
    
    <div>
      <h5 className="block text-gray-700 font-medium">Name</h5>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        placeholder="Enter your name"
        className="w-full border-3 border-purple-300 rounded px-3 py-2 mt-1 focus:outline-none"
      />
    </div>

    <div>
      <h5 className="block text-gray-700 font-medium">Email</h5>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        placeholder="Enter your email"
        className="w-full border-3 border-purple-300 rounded px-3 py-2 mt-1 focus:outline-none"
      />
    </div>

    <div>
      <h5 className="block text-gray-700 font-medium">Phone</h5>
      <input
        type="tel"
        name="phone"
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        placeholder="+91 XXXXXXXXXX"
        className="w-full border-3 border-purple-300 rounded px-3 py-2 mt-1 focus:outline-none"
      />
    </div>

    <div className='flex gap-2'>
      <div className='w-1/2'>
        <h5 className="block text-gray-700 font-medium">Date</h5>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          className="w-full border-3 border-purple-300 rounded px-3 py-2 mt-1 focus:outline-none"
        />
      </div>

      <div className='w-1/2'>
        <h5 className="block text-gray-700 font-medium">Time</h5>
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
          className="w-full border-3 border-purple-300 rounded px-3 py-2 mt-1 focus:outline-none"
        />
      </div>
    </div>

    <div>
      <h5 className="block text-gray-700 font-medium">Address</h5>
      <input
        type="text"
        name="address"
        value={formData.address}
        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
        placeholder="1/12 ,House example"
        className="w-full border-3 border-purple-300 rounded px-3 py-2 mt-1 focus:outline-none"
      />
    </div>

    <div>
      <h5 className="block text-gray-700 font-medium">Prayer Request</h5>
      <textarea
        rows="4"
        name="prayerRequest"
        value={formData.prayerRequest}
        onChange={(e) => setFormData({ ...formData, prayerRequest: e.target.value })}
        placeholder="Write your request here..."
        className="w-full border-3 border-purple-300 rounded px-3 py-2 mt-1 focus:outline-none"
      ></textarea>
    </div>

    <div className='flex justify-between'>
      <button
        type="button"
        onClick={() => setFormData({ name:"", email:"", phone:"", date:"", time:"", address:"", prayerRequest:"" })}
        className=" bg-yellow-400 text-white py-2 px-4 rounded hover:bg-yellow-500"
      >
        Clear
      </button>

      <button
        type="button"
        onClick={handleAddPrayer}
        className=" bg-green-600 text-white py-2 px-9 rounded hover:bg-green-700"
      >
        Submit 
      </button>
    </div>
  </div>
</div>
   
     }

     </div>




     
    </div>


    <Footer/>

    </div>
  )
}

export default Profile
