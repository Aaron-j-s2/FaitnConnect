import React, { useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { getSingledonation, updateDonationRaiseAPI } from '../../services/allAPIs';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

function ViewDonation() {
  const { id } = useParams();
  const [donation, setDonation] = useState({});
  const [amount, setAmount] = useState("");
  const [token, setToken] = useState("");


  const handlegetAdonation = async () => {
    const reqHeader = { Authorization: `Bearer ${token}` };
    try {
      const result = await getSingledonation(id, reqHeader); 
      setDonation(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDonate = async () => {

   console.log('hello');
   
    const reqHeader = { Authorization: `Bearer ${token}` };
    try {
      const result = await updateDonationRaiseAPI(id, { amount }, reqHeader);
      console.log('h22');
      
      setDonation(result.data); 
      setAmount(""); 
      toast.success("Thank you for your donation ");
    } catch (error) {
      console.log(error);
      toast.error("Failed to donate, please try again");
    }
  };

  useEffect(() => {
    setToken(sessionStorage.getItem("token"));   
  }, []);

 useEffect(() => {
  if (token) {
    handlegetAdonation();
  }
}, [token]);

  return (
    <div>
      <UserHeader />
      <div className="flex flex-col md:flex-row p-6 mt-10">
        {/* Left: Image */}
        <div className="md:w-1/2 mb-6 md:mb-0 md:mr-8">
          <img
            className="w-full rounded object-cover "
            src="https://i.pinimg.com/originals/1d/a3/2c/1da32c03591a9c26aede86107552667c.jpg"
            alt="Community"
          />
        </div>

        {/* Right: Details */}
        <div className="md:w-1/2 flex flex-col ">
          <h4 className='text-4xl font-extrabold '>{donation.title}</h4>
          <div className="flex justify-between items-center mb- pt-7">
            <span className="font-semibold text-xl">
              Raised: <span className="text-green-600">Rs:{donation.raised}</span>
            </span>
            <span className="font-semibold text-xl">
              Goal: <span className="text-blue-600">Rs:{donation.goal}</span>
            </span>
          </div>

          <p className="text-gray-500 mb-3 pt-5">{donation.description}</p>


            <form className="space-y-6 max-w-xl ">
  {/* Name */}
  <div className="flex items-center justify-between">
    <label htmlFor="name" className="w-32 text-xl font-bold">Name:</label>
    <input
      id="name"
      name="name"
      type="text"
      className="flex-1 h-10 bg-purple-100 border border-purple-600 rounded px-2 text-xl focus:outline-none"
      required
    />
  </div>

  {/* Email */}
  <div className="flex items-center justify-between">
    <label htmlFor="email" className="w-32 text-xl font-bold">Phone :</label>
    <input
      id="email"
      name="email"
      type="email"
      className="flex-1 h-10 bg-purple-100 border border-purple-600 rounded px-2 text-xl focus:outline-none"
      required
    />
  </div>

  {/* Description */}
  <div className="flex items-start justify-between">
    <label htmlFor="description" className="w-32 text-xl font-bold mt-2">Description:</label>
    <textarea
      id="description"
      name="description"
      className="flex-1 h-24 bg-purple-100 border border-purple-600 rounded p-2 text-xl focus:outline-none"
      required
    />
  </div>

  {/* Donation Amount + Donate Button */}
  <div className="flex items-center justify-between">
    <label htmlFor="amount" className="w-32 text-xl font-bold">Donation:</label>
    <div className="flex gap-4 flex-1">
      <input
        id="amount"
        name="amount"
        type="number"
         onChange={(e) => setAmount(e.target.value)}
        className="w-40 bg-purple-100 border border-purple-600 rounded px-2 text-xl focus:outline-none"
        required
      />
      <button
        type="submit" onClick={handleDonate}
        className="bg-purple-500 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded transition-colors"
      >
        DONATE
      </button>
    </div>
  </div>
</form>

         
        </div>

        
      
      </div>
      <Footer/>
    </div>
  )
}

export default ViewDonation
