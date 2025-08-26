import React, { useState, useEffect } from 'react'
import Footer from '../../components/Footer'
import PriestHeader from '../components/PriestHeader';
import { getAllPrayerAPI, updatePrayerStatusAPI } from '../../services/allAPIs';

function PriestPrayer() {
  const [active, setActive] = useState(1);
  const [token, setToken] = useState('');
  const [prayerdata, setPrayerData] = useState([]);

  const handlegetAllPrayers = async () => {
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    try {
      const result = await getAllPrayerAPI(reqHeader);
      setPrayerData(result.data);
    } catch (err) {
      console.log("msg:", err);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };
      await updatePrayerStatusAPI(id, { priestRequest: status }, reqHeader);
      handlegetAllPrayers(); // refresh list
    } catch (err) {
      console.log("status update error:", err);
    }
  };

  useEffect(() => {
    setToken(sessionStorage.getItem("token"));
  }, []);

  useEffect(() => {
    if (token) {
      handlegetAllPrayers();
    }
  }, [token]);

  return (
    <div>
      <PriestHeader />

      <div className="bg-[url('https://cdn.pixabay.com/photo/2022/04/11/17/36/church-7126283_1280.jpg')] relative h-[400px] bg-cover bg-center flex items-center justify-center ">
        <div className="relative text-center text-white pb-27  pe-10 z-10">
          <h4 className="text-5xl md:text-7xl font-bold">Priest Page</h4>
          <h1 className="mt-2 text-purple-600 text-3xl tracking-wide font-handwriting">
            Make а Contribution
          </h1>
        </div>
      </div>

      <div className='mb-20'>
        <h4 className="text-3xl font-bold text-center text-purple-600 m-6">Prayer Requests</h4>

        <div className='flex justify-center items-center mt-10'>
          <div className="inline-flex ">
            <div
              onClick={() => setActive(1)}
              className={`px-6 py-2 transition duration-300  
          ${active === 1 ? 'bg-purple-800  text-white' : 'bg-purple-200 text-gray-800 hover:bg-gray-300'}
          rounded-l-md rounded-r-none`}
            >
              Request Pending
            </div>

            <div
              onClick={() => setActive(2)}
              className={`px-6 py-2 transition duration-300  
          ${active === 2 ? 'bg-purple-800  text-white' : 'bg-purple-200 text-gray-800 hover:bg-gray-300'}
          rounded-r-md rounded-l-none`}
            >
              Request History
            </div>
          </div>
        </div>

        {active === 1 ? (
          <div className="max-w-7xl mx-auto mt-10 p-6 ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-center">
              {prayerdata
                .filter((p) => !p.priestRequest || p.priestRequest === "Pending")
                .map((p, index) => (
                  <div
                    key={index}
                    className="w-full md:w-[45%] bg-purple-100 rounded-xl p-8 space-y-2 shadow-md hover:shadow-xl transition duration-300 ease-in-out"
                  >
                    <h4><span className="font-semibold">Name:</span> {p.name}</h4>
                    <h4><span className="font-semibold">Email:</span> {p.email}</h4>
                    <h4><span className="font-semibold">Phone:</span> {p.phone}</h4>
                    <h4><span className="font-semibold">Date:</span> {p.date}</h4>
                    <h4><span className="font-semibold">Place:</span> {p.address}</h4>
                    <h4><span className="font-semibold">Request:</span> {p.prayerRequest}</h4>
                    <div className="flex gap-4 pt-3">
                      <button
                        onClick={() => handleStatusUpdate(p._id, "Accepted")}
                        className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(p._id, "Rejected")}
                        className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto mt-10 p-6 ">
            <div className="flex  gap-6 justify-center flex-wrap">
              {prayerdata
                .filter((p) => p.priestRequest && p.priestRequest !== "Pending")
                .map((p, index) => (
                  <div
                    key={index}
                    className="w-full md:w-[45%] bg-purple-100 rounded-xl p-10 space-y-2 shadow-md hover:shadow-xl transition duration-300 ease-in-out"
                  >
                    <h4><span className="font-semibold">Name:</span> {p.name}</h4>
                    <h4><span className="font-semibold">Email:</span> {p.email}</h4>
                    <h4><span className="font-semibold">Phone:</span> {p.phone}</h4>
                    <h4><span className="font-semibold">Date:</span> {p.date}</h4>
                    <h4><span className="font-semibold">Place:</span> {p.address}</h4>
                    <h4><span className="font-semibold">Request:</span> {p.prayerRequest}</h4>
                    <h4
                      className={`font-semibold ${p.priestRequest === "Accepted"
                        ? "text-green-600"
                        : "text-red-500"
                        }`}
                    >
                      Status: {p.priestRequest}
                    </h4>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default PriestPrayer
