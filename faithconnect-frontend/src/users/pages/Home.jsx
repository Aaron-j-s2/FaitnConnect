import React, { useState } from 'react'
import Button from '@mui/material/Button';
import UserHeader from '../components/UserHeader'
import { FaTv, FaPodcast, FaUserFriends, FaBus } from "react-icons/fa";
import { GiPrayer } from "react-icons/gi";
import { FaHandsHelping } from "react-icons/fa";
import Footer from '../../components/Footer';
import { Link } from 'react-router-dom';


function Home() {
  
  const [playVideo, setPlayVideo] = useState(false);



  return (
    <div >
      <UserHeader />
       
      <div className=" relative h-[690px] overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="https://hallelujah.axiomthemes.com/wp-content/uploads/2021/05/pexels-karolina-grabowska-5366794.mp4" type="video/mp4" />

        </video>

        <div className="relative z-10 ps-10 rounded-lg text-white bg-black/40 p-10 mt-78 me-150 ms-10 ">
          <h1 className="text-white text-2xl pb-5">New Elevation To Deeds?</h1>
          <h4 className="font-bold text-purple-600  text-6xl">A Place to Grow in <br /> Faith and Community</h4>
          <br />
          {/* <button
      type="button"
      className="focus:outline-none text-white bg-purple-500 hover:bg-purple-800 focus:ring-2 focus:ring-red-300 font-medium rounded-lg text-sm font-bold px-5 py-2.5 me-2 mb-2"
    >
      PLAN YOUR VISIT
    </button> */}
        </div>
      </div>


      {/* our */}

      <section className="w-full px-16 py-16 md:px-20 bg-white font-sans">
        <div className="flex flex-col md:flex-row items-start gap-12">
          {/* Left Content */}
          <div className="md:w-1/2 pt-22">
            <h1 className="text-purple-500 text-4xl italic  mb-2">Welcome</h1>
            <h4 className="text-4xl md:text-5xl font-extrabold text-slate-800 leading-tight mb-6">
              You Matter To God. <br /> You Matter to Us
            </h4>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              See how we view God, Jesus, the Bible, man, and many significant
              aspects of our faith. Firmly rooted in Scripture, the beliefs of
              Nazareth Church guide our decisions as a church.
            </p>
           <Link to='/about'>
           <button className="bg-purple-400 hover:bg-purple-500 transition text-white font-semibold py-3 px-6 rounded-full">
              About us
            </button>
           </Link> 
          </div>

          {/* Right Cards */}
          <div className=" w-140 h-160 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Card 1 */}
      
          <div className="bg-purple-50 shadow-md rounded-xl p-6 text-center hover:shadow-lg transition">
            <Link to='/sermons'><FaTv className="text-4xl text-center text-purple-500 mx-23 my-10 " />
              <h4 className="text-2xl font-bold text-slate-800">Latest Video Sermon</h4> </Link> 
            </div> 

            <div className="bg-purple-50 shadow-md rounded-xl p-6 text-center hover:shadow-lg transition">
              <Link to='/prayerrequest'><GiPrayer className="text-5xl text-center text-purple-500 mx-23 my-8 " />
              <h4 className="text-2xl font-bold text-slate-800">Prayer <br /> Request</h4></Link>
            </div>

            <div className="bg-purple-50 shadow-md rounded-xl p-6 text-center hover:shadow-lg transition">
              <Link to='/events'><FaUserFriends className="text-4xl text-center text-purple-500 mx-23 my-10 " />
              <h4 className="text-2xl font-bold text-slate-800"> Celebration’s Upcoming Events</h4></Link>
            </div>

            <div className="bg-purple-50 shadow-md rounded-xl p-6 text-center hover:shadow-lg transition">
               <Link to='/donation'><FaHandsHelping className="text-5xl text-center text-purple-500 mx-23 my-8 " />
              <h4 className="text-2xl font-bold text-slate-800">Give <br /> Donation</h4></Link>
            </div>

          </div>
        </div>
      </section>

      {/* sermons */}

      <section className=" bg-[url('https://th.bing.com/th/id/R.ec63dbc6cfa9be57298f2e88e420c7e6?rik=1%2bYAdDY8rogd7g&riu=http%3a%2f%2fwallpapercave.com%2fwp%2f2IiBThV.jpg&ehk=843Fc5J7uxJ6Qce40xhN0IoeRm28Y%2fjjZrxQhsdnSbs%3d&risl=&pid=ImgRaw&r=0')]  h-[750px] bg-cover">

        <div className='text-center pt-15'>
          <h2 className="text-purple-500 font-medium italic text-5xl mb-2">
            Sermon Video
          </h2>
        </div>
        {/* Image */}


        <div className='flex flex-col md:flex-row items-center justify-center gap-10 pt-20 md:p-20'>
           <div className="relative w-full max-w-3xl mx-auto rounded-lg overflow-hidden">
      {!playVideo ? (
        <div className="relative">
          <img
            src="https://images.squarespace-cdn.com/content/v1/61ff25c3004f564915cb0c75/09440d9b-0e38-438e-98cc-bad0c5332092/10-20-24-Service+Photos-24.jpg?format=1000w" // Replace with actual image path
            alt="Bible Reading"
            className="w-full h-auto object-cover"
          />
          <button
            onClick={() => setPlayVideo(true)}
            className="absolute inset-0 flex items-center justify-center bg-opacity-50"
          >
            <div className="bg-black rounded-full p-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
        </div>
      ) : (
        <div className="h-100 w-150">
          <iframe
  className="w-full h-full"
  src="https://www.youtube.com/embed/ivUb1K0B0zE?autoplay=1&controls=1&modestbranding=1&rel=0"
  title="YouTube video player"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
  allowFullScreen
></iframe>
        </div>
      )}
    </div>

          {/* Text */}
          <div className="w-full md:w-1/2">

            <h4 className=" purple-text text-4xl font-bold text-slate-800 leading-tight mb-6">
              Watch Our <br /> Latest Sermon
            </h4>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We want to welcome you to the church where you find people who worship
              Jesus and are passionate about spreading His Word. Salvation is a gift
              that you can find in Jesus by following the mission that is established
              in our church: it’s simple and wonderful, and brings His Kingdom all
              over the world.
            </p>
            <Link to='/sermons'><button className="b bg-purple-500 hover:bg-purple-700 transition text-white font-semibold py-3 px-6 rounded-full">
            Watch All
            </button></Link>
          </div>
        </div>
      </section>





      {/* event */}

      <section className="text-center py-20 px-7 bg-white">
        {/* Subheading */}
        <h2 className="text-purple-600 text-3xl italic mb-2">Upcoming Events</h2>

        {/* Main Heading */}
        <h4 className="text-4xl md:text-5xl font-elegant text-[#092c31] font-bold mb-12">
          Join Our Community
        </h4>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-16">

          {/* Card 1 */}
          <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <img
              src="https://holy-church.ancorathemes.com/wp-content/uploads/2022/08/post4-890x664.jpg"
              alt="Men’s Breakfast"
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h2 className="text-purple-600  mb-1">24 December - 11 January</h2>
              <h4 className="text-xl font-elegant font-bold text-[#092c31]">Men’s Breakfast</h4>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <img
              src="https://holy-church.ancorathemes.com/wp-content/uploads/2022/08/post5-890x664.jpg"
              alt="Ladies’ Night"
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h2 className="text-purple-600  mb-1">24 December - 17 January</h2>
              <h4 className="text-xl font-elegant font-bold text-[#092c31]">Ladies’ Night</h4>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <img
              src="https://holy-church.ancorathemes.com/wp-content/uploads/2022/08/post6-890x664.jpg"
              alt="Kenya Mission Trip"
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h2 className="text-purple-600  mb-1">23 December - 2 February</h2>
              <h4 className="text-xl font-elegant font-bold text-[#092c31]">2018 Kenya Mission Trip</h4>
            </div>
          </div>

        </div>

        {/* Button */}
        <div className="mt-12">
         <Link to='/events'>
         <a
            href="#"
            className="bg-purple-400 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-full transition"
          >
            More Events
          </a> </Link>
        </div>
      </section>


      {/* donation */}

      <section className="bg-white py-16 px-6 text-center">
        {/* Heading */}
        <div>
          <h3 className="text-purple-500 italic text-3xl mb-2">Donate</h3>
          <h4 className="text-4xl md:text-5xl font-bold text-slate-900">Support the Mission</h4>
        </div>

        {/* Content */}
        <div className="mt-12 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12">
          {/* Image */}
          <img
            src="https://nazareth.axiomthemes.com/wp-content/uploads/2018/06/post-24-copyright-1536x1068.jpg"
            alt="Hands"
            className="w-full max-w-md rounded-lg shadow-md"
          />

          {/* Text & Button */}
          <div className="text-left max-w-md">
            <p className="text-gray-500 text-lg mb-4">
              We are happy to get any support from the members of our community! Thank you so much
              for staying with us and for your help!
            </p>

            {/* Amount and Button */}
            <div className="flex items-center gap-4 mt-6">
              <h5 className="text-4xl font-bold "> Rs: 200000</h5>
              <Link to='donation'><button className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 px-6 rounded-full">
                Donate Now
              </button></Link>
            </div>

            {/* Underline bar */}
            <div />
          </div>
        </div>

        {/* Dots */}

      </section>

         


      <Footer />
    </div>
  )
}



export default Home
