import React, { useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import { TurtleIcon } from 'lucide-react';
import Footer from '../../components/Footer';
import { getAllsermonsUserAPI } from '../../services/allAPIs';


function Live() {
  const[sermondata,setSermonData]=useState('')
  const[token,setToken]=useState('')
 
    
 const handlegetAllsermons=async()=>{
    console.log(token);
    
    const reqHeader = {
                Authorization : `Bearer ${token}`
            }
        console.log(reqHeader);
        
    try {
      const result = await getAllsermonsUserAPI(reqHeader);
      console.log(result);
      setSermonData(result.data)
      
    }
    catch(err){
      console.log("msg:",err);
      
    }

  }
   console.log(sermondata);
   
useEffect(()=>{ 
   setToken(sessionStorage.getItem("token"))
  
   
   },[])

   useEffect(() => {
  if (token) {
    handlegetAllsermons();
  }
}, [token]);


  return (
    <div>
      <UserHeader/>

         <div className="bg-[url('https://holy-church.ancorathemes.com/wp-content/uploads/2022/08/74_1-1-min.jpg')] relative h-[300px] bg-cover bg-center flex items-center justify-start ps-20">
      
      <div className="relative text-right text-white z-10 pt-10">
        <h4 className="text-5xl md:text-7xl font-bold">Sermons</h4>
        <h1 className="mt-2 text-purple-600 text-3xl tracking-wide font-handwriting">
          Join Our Community
        </h1>
      </div>
      </div>


        {/* Sermon Cards */}
      <div className="bg-white min-h-screen px-6 py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sermondata.length > 0 ? (
            sermondata.map((item) => (
              <div key={item._id} className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition">
                <div className="relative">
                  <img
                    src={item.coverImage || 'https://via.placeholder.com/400x250'}
                    alt={item.title}
                    className="rounded-xl w-full h-64 object-cover"
                  />
                  {item.videoLink && (
                    <div className="absolute bottom-3 right-3 flex space-x-2">
                      <a
                        href={item.videoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-purple-400 p-2 rounded-full text-white"
                      >
                        🎥
                      </a>
                    </div>
                  )}
                </div>
                <p className="text-sm font-semibold text-purple-600 mt-4">{new Date(item.date).toLocaleDateString()}</p>
                <h4 className="font-semibold text-xl mt-1">{item.title}</h4>
                <p className="text-gray-600 mt-2">{item.description}</p>
              </div>
            ))
          ) : (
            <p className="text-center col-span-full text-gray-600">No sermons available.</p>
          )}
        </div>
      </div>
 

<Footer/>
    </div>
  )
}

export default Live
