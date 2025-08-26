import React from 'react'
import UserHeader from '../components/UserHeader'



function Bible() {
  return (
    <div>
      <UserHeader/>

         <div className="bg-[url('https://cdn.pixabay.com/photo/2016/04/05/03/18/prayer-1308663_1280.jpg')] relative h-[300px] bg-cover bg-center flex items-center justify-end pe-20">
      
      <div className="relative text-right text-white z-10 pt-10">
        <h4 className="text-5xl md:text-7xl font-bold">Upcoming Events</h4>
        <h1 className="mt-2 text-purple-600 text-3xl tracking-wide font-handwriting">
          Join Our Community
        </h1>
      </div>
      </div>
    </div>
  )
}

export default Bible
