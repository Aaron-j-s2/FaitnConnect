import React from 'react'
import Footer from '../../components/Footer'
import UserHeader from '../components/UserHeader'

function About() {
  return (
    <div>
        <UserHeader/>
      <div className="bg-[url('https://nazareth.axiomthemes.com/wp-content/uploads/2018/06/bg_abt2-copyright.jpg')] relative h-[300px] bg-cover bg-center flex items-center justify-center">
      
      <div className="relative text-center text-white z-10">
        <h4 className="text-5xl md:text-7xl font-bold">About</h4>
        <h1 className="mt-2 text-purple-600 text-3xl tracking-wide font-handwriting">
           Our Beliefs
        </h1>
      </div>
    </div>

    <div className="flex flex-col md:flex-row items-center justify-between gap-8 px-6 py-16 max-w-7xl mx-auto">
      {/* Text Section */}
      <div className="flex-1">
        <h1 className="text-purple-500 text-3xl font-handwriting mb-2">Welcome to</h1>
        <h4 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-6">
          FaithConnect
        </h4>
        <p className="text-gray-600 text-lg leading-relaxed mb-6">
          Fusce quam mauris, venenatis id nibh posuere, dignissim dapibus lacus.
          Suspendisse ac lacus volutpat, malesuada nisi in, pretium enim.
          Ut eget molestie sapien, non mollis libero. Cras volutpat mollis lorem sit
          amet rhoncus. Donec dictum dui at nulla feugiat pellentesque.
        </p>
        <p className="text-gray-600 text-lg leading-relaxed">
          Aliquam fringilla, turpis et tempor molestie, urna nunc commodo ex,
          et finibus diam magna a metus. Proin ut tempus odio. In dictum tincidunt egestas.
          Quisque egestas enim elit, in commodo sem pretium eu.
        </p>
      </div>

      {/* Image Section */}
      <div className="flex-1">
        <img
          src="https://nazareth.axiomthemes.com/wp-content/uploads/2018/06/img-4-copyright.jpg" 
          alt="Praying Woman"
          className="w-full h-auto rounded-md shadow-lg object-cover"
        />
      </div>
    </div>



    {/* Commitment Banner */}
      <section className="bg-purple-400 text-white text-center py-20">
        <h4 className="text-4xl   ">
          FaithConnect is committed to unity, liberty, and love in Jesus Christ
        </h4>
      </section>



     {/* Leadership Section */}
      <section className="py-20 px-8 lg:px-32 bg-white flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Team Members */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Member 1 */}
          <div className="bg-white shadow-lg rounded-lg text-center">
            <img src="https://nazareth.axiomthemes.com/wp-content/uploads/2018/06/team-4-copyright-400x460.jpg" alt="Jeremy Smith" className="w-full rounded-t-lg" />
            <div className="border-t-4 border-purple-500 py-4">
              <h3 className="text-xl font-bold text-gray-900">Jeremy Smith</h3>
              <p className="italic text-gray-600">Senior Pastor</p>
            </div>
          </div>

          {/* Member 2 */}
          <div className="bg-white shadow-lg rounded-lg text-center">
            <img src="https://nazareth.axiomthemes.com/wp-content/uploads/2018/06/team-5-copyright-400x460.jpg" alt="Joe Turner" className="w-full rounded-t-lg" />
            <div className="border-t-4 border-purple-500 py-4">
              <h3 className="text-xl font-bold text-gray-900">Joe Turner</h3>
              <p className="italic text-gray-600">Elder Chairman</p>
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="max-w-lg">
          <h2 className="text-purple-500 text-3xl mb-2">Our Team</h2>
          <h4 className="text-4xl font-bold text-gray-900 mb-4">Leadership</h4>
          <p className="text-gray-700 mb-6">
            Nullam vestibulum finibus ligula eget feugiat. Aliquam finibus sapien metus, dignissim consectetur lectus tristique sit amet.
          </p>
          
        </div>
      </section>


{/* Leadership Section */}
      <section className="py-20 px-8 lg:px-32 bg-white flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Team Members */}
        <div className="flex flex-col lg:flex-row gap-8">


                  {/* Text */}
        <div className="max-w-lg">
          <h2 className="text-purple-500 text-3xl mb-2">Meet Our Pastors</h2>
          <h4 className="text-4xl font-bold text-gray-900 mb-4">serving our savior</h4>
          <p className="text-gray-700 mb-6">
            Following a vision God gave him and his wife Amy for a different kind of church, he and a handful of people launched.
          </p>
          
        </div>

          {/* Member 1 */}
          <div className="bg-white shadow-lg rounded-lg text-center">
            <img src="https://nazareth.axiomthemes.com/wp-content/uploads/2018/06/team-6-copyright-400x460.jpg" alt="Jeremy Smith" className="w-full rounded-t-lg" />
            <div className="border-t-4 border-purple-500 py-4">
              <h3 className="text-xl font-bold text-gray-900">Jeremy Smith</h3>
              <p className="italic text-gray-600">Senior Priest</p>
            </div>
          </div>

          {/* Member 2 */}
          <div className="bg-white shadow-lg rounded-lg text-center">
            <img src="https://nazareth.axiomthemes.com/wp-content/uploads/2018/06/team-7-copyright-400x460.jpg" />
            <div className="border-t-4 border-purple-500 py-4">
              <h3 className="text-xl font-bold text-gray-900">Joe Turner</h3>
              <p className="italic text-gray-600">Pastor</p>
            </div>
          </div>
        </div>


      </section>
      
      




      <Footer/>
      </div>

      
  

  )
}

export default About
