import React, { useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom'
import { getAllDonationAPI } from '../../services/allAPIs'


function Donation() {
 const[token,setToken]=useState('')
     const[donationdata,setDonationdata]=useState('')


const handlegetAllDonation=async()=>{
        const reqHeader = {
        Authorization: `Bearer ${token}`,
  };
  console.log(reqHeader);
  
  try {
      const result=await getAllDonationAPI(reqHeader)
      console.log(result);
      setDonationdata(result.data)
    } catch (error) {
      console.log(error);
      
    }
     }



  useEffect(()=>{ 
     setToken(sessionStorage.getItem("token"))
    },[])

    useEffect(()=>{ 
     if(token){
      handlegetAllDonation()
     }
    },[token])

  return (


    <div>
        <UserHeader/>

         <div className="bg-[url('https://gracechurch.ancorathemes.com/wp-content/uploads/2022/09/home4-image7-copyright.jpg')] relative h-[300px] bg-cover bg-center flex items-center justify-center ">
      
      <div className="relative text-center text-white z-10">
        <h4 className="text-5xl md:text-7xl font-bold">Donation</h4>
        <h1 className="mt-2 text-purple-600 text-3xl tracking-wide font-handwriting">
          Make а Contribution
        </h1>
      </div>
    </div>
      

     <div className='m-5'>

       {donationdata.length > 0 ? (
    donationdata.map((item) => (
         <section className="bg-white py-6 px-6 ">
          <div className="mt-12   flex flex-col md:flex-row  gap-20">
        {/* Image */}
        <div className='w-1/3 items-center justify-center'>
            <img
         src={item.image ?item.image :'https://static.vecteezy.com/system/resources/previews/004/927/515/original/love-charity-or-giving-donation-via-volunteer-team-worked-together-to-help-and-collect-donations-for-poster-or-banner-in-flat-design-illustration-vector.jpg' }
          alt="Hands"
          className=" max-w-md rounded-lg shadow-md " width={500} height={400}
        />
        </div>
       

        {/* Text & Button */}
        <div className=" className='w-1/2 pt-10">
            <h4 className='text-4xl font-extrabold text-purple-600 pb-6'>{item.title}</h4>
          <h4 className="  text-lg mb-4">
           {item.description}


          </h4>

          

          
         {/* Amount and Button */}
          <h4 className='font-bold'>Total Cost:</h4>
          <div className="flex items-center justify-between gap-60 mt-">
               <h4 className="text-3xl font-bold"> Rs.{item.goal}</h4>
           <Link to={`/viewDonation/${item._id}`}> <button className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 px-6 rounded-full me-3 ">
              Donate Now
            </button></Link>
          </div>

          <div />
        </div>
      </div>
      </section>))) :"" }
     
     
      


      
    

    
     </div>


     
     
    <Footer/>
        
    </div>
  )
}

export default Donation
