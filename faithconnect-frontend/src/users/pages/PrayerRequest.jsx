import React, { useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { IoMdSend } from "react-icons/io";
import { Link } from 'react-router-dom';




function PrayerRequest() {

  const [selectedDate, setSelectedDate] = useState(null);

 
   

  return (
    <div>
      <UserHeader />

      {/* Hero Section */}
      <div className="bg-[url('https://holy-church.ancorathemes.com/wp-content/uploads/2022/09/ben-white-ReEqHw2GyeI-unsplash-1.jpg')] relative h-[300px] bg-cover bg-center flex items-center justify-end pe-20">
        <div className="relative text-right text-white z-10">
          <h4 className="text-5xl md:text-7xl font-bold">Prayer Request</h4>
          <h1 className="mt-2 text-purple-600 text-3xl tracking-wide font-handwriting">
            Join Our Community
          </h1>
        </div>
      </div>

      {/* Section 1 */}
      <div className='flex'>
        <div className='w-1/2 m-20'>
          <img src="https://athos.axiomthemes.com/wp-content/uploads/2020/04/post4-copyright.jpg" alt="" width={2000} />
        </div>
        <div className='w-1/2 pt-30 text-justify pe-10'>
          <h4 className='text-4xl font-bold pb-10 text-purple-700'>Prayers</h4>
          <h4 className='text-xl pb-4'>
            The most important condition that unites religions: parents need to be loved and parents need to be taken care of. Treat the same as you would treat your children: with care and understanding. To honor father and mother means to be respectful in words and actions, as well as to pay tribute to their position. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Cumque quidem, qui amet ipsa adipisci a veritatis animi quos iure explicabo officia, hic nostrum nam asperiores ullam? Laboriosam beatae reiciendis necessitatibus?
          </h4>
           
           <Link to='/profile'><button className=  'bg-purple-500 hover:bg-purple-700 py-2 flex font-bold px-3 rounded text-white text-xl'>
            Send Request<IoMdSend className='text-2xl mt-1' />
           </button></Link>
        </div>
      </div>

      {/* Section 2 */}
      <div className='max-w-fit m-20'>
        <img src="https://athos.axiomthemes.com/wp-content/uploads/2020/04/service2-copyright.jpg" alt="" />
      </div>

    

      <Footer />
    </div>
  )
}

export default PrayerRequest