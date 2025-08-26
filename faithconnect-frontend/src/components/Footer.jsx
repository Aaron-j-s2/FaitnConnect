import React from 'react'
import { FaFacebookF, FaYoutube, FaTimes } from 'react-icons/fa';

function Footer() {
  return (
    <footer className=" text-purple-600  py-12 px-5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Left Section */}
        <div className=''>
          <img src="https://i.postimg.cc/5yQ5LNqp/logo.png" alt="Logo" className="w-200  " />
          <p className="mt-4   text-purple-500 tezt-justify">
          New York Worship Center <br />
           1208 Green Ave, New York, NY
          </p>
          <p className="text-purple-500 mt-1">
            Phone: +91 9442858618
          </p>
          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-purple-800 hover:bg-purple-700 text-white">
              <FaFacebookF />
            </div>
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-purple-800 hover:bg-purple-700 text-white">
              <FaTimes />
            </div>
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-purple-800 hover:bg-purple-700 text-white">
              <FaYoutube />
            </div>
          </div>
        </div>

        {/* Column 1 */}
        <div className="space-y-3 mt-15">
          <h4 className="font-bold">• Our Mission</h4>
          <h4 className="font-bold">• Donate</h4>
          <h4 className="font-bold">• Our Beliefs</h4>
          <h4 className="font-bold">• Connect</h4>
          <h4 className="font-bold">• Our Preachers</h4>
          <h4 className="font-bold">• Services</h4>
        </div>

        {/* Column 2 */}
        <div className="space-y-3 mt-15">
          
          <h4 className="font-bold text-xl">Pages</h4>
          <h4 className="font-bold">• Latest Sermons</h4>
          <h4 className="font-bold">• Gallery</h4>
          <h4 className="font-bold">• Contacts</h4>
          <h4 className="font-bold">• Give</h4>
        </div>

        {/* Column 3 - Google Maps */}
        <div>
          <h1>Plan to vist</h1>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d251479.4974790269!2d76.13730477672603!3d9.986500064127277!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d514abec6bf%3A0xbd582caa5844192!2sKochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1754287362947!5m2!1sen!2sin"
            width="100%"
            height="280"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="text-center text-gray-400 mt-8">
        FaithConnect © 2025. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
