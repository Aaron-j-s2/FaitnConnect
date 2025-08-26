import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import { Link } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';
import { deleteEventAPI, getAlleventsAPI, posteventsAPI } from '../../services/allAPIs';


function AdminEvent() {
     const [active, setActive] = useState(1);
     const[token,setToken]=useState('')
     const[eventdata,setEventdata]=useState('')

          const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [updateEvent, setUpdateEvent] = useState({title: "",
      date: "",
      time: "",
      posterURL: "",
      description: ""})

  // form states
    const [formData, setFormData] = useState({
      title: "",
      date: "",
      time: "",
      posterURL: "",
      description: ""
    });
console.log(formData);


const handleSumbit=async()=>{
  const reqHeader = {
    Authorization: `Bearer ${token}`,
  };

  const reqbody = { title: formData.title, date: formData.date, time: formData.time, posterURL: formData.posterURL || "", description: formData.description || "" };

  try {
    const result = await posteventsAPI(reqbody,reqHeader);
    console.log(result);

    toast.success("Event Added Successfully", {
      position: "top-center",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });

    handlegetAllevents()

    

  } catch (err) {
    console.log(err);
    toast.error("Error adding event", { position: "top-center" });
  }

}

const handlegetAllevents=async()=>{

  const reqHeader = {
    Authorization: `Bearer ${token}`,
  };

  try {
      const result=await getAlleventsAPI(reqHeader)
    console.log(result);
    setEventdata(result.data)
  } catch (error) {
    console.log(error);
    
  }
    
}

  const handleDelete = async (id) => {
  const reqHeader = {
    Authorization: `Bearer ${token}`
  };
  try {
    const result = await deleteEventAPI(id, reqHeader);
    console.log(result);
    
    if (result.status === 200) {
      alert("Sermon deleted successfully ❌");
      handlegetAllevents(); // refresh list
    }
  } catch (err) {
    console.error("Error deleting sermon:", err);
  }
};

const handleUpdateEvent = async () => {
  const reqHeader = {
    Authorization: `Bearer ${token}`,
  };

  const payload = {
    title: updateEvent.title,
    date: updateEvent.date,
    time: updateEvent.time,
    posterURL: updateEvent.posterURL,
    description: updateEvent.description,
  };

  try {
    const result = await updateEventAPI(_id, payload, reqHeader);
    console.log("Updated Event:", result);

    toast.success("Event updated successfully!", { position: "top-center" });
    closeModal();
    handlegetAllevents(); // refresh list
  } catch (err) {
    console.log(err);
    toast.error("Error updating event", { position: "top-center" });
  }
};

  const handleEdit = (event) => {
    
    setIsEditModalOpen(true)
  }

  const closeModal = () => {
    setIsEditModalOpen(false)
   
  }

  useEffect(()=>{ 
     setToken(sessionStorage.getItem("token"))
    },[])

    useEffect(()=>{ 
     if(token){
      handlegetAllevents()
     }
    },[token])
    
  return (
    <div>

        <div>
     
      <div className="min-h-screen flex ">
      {/* Sidebar */}
      <div className="w-50 bg-white shadow-md hidden md:block">
        <div className="pt-4 text-center ">
         <img src="https://i.postimg.cc/5yQ5LNqp/logo.png"    alt="" />
        </div>
        <div className="py-10 px-5 space-y-3">
         <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
    <Link to='/adminhome'> <h4> Dashboard </h4></Link>
  </div>

  <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
<Link to='/adminusers'><h4>Users</h4></Link>
  </div>

   <div className="text-purple-700 text-xl font-semibold bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
 <Link to='/adminevent'><h4>    Event</h4></Link>
  </div>

   <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
 <Link to='/admindonation'><h4>  Donation</h4></Link>
  </div>

  <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
   <Link to='/adminsermons'><h4>  Sermons</h4></Link>
    </div>

  
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Top Bar */}
        <AdminHeader/>


<div className='flex justify-center items-center mt-10'>

        <div className="inline-flex ">
        <div
          onClick={() => setActive(1)}
          className={`px-6 py-2 transition duration-300  
          ${active === 1 ? 'bg-purple-800  text-white' : 'bg-purple-200 text-gray-800 hover:bg-gray-300'}
          rounded-l-md rounded-r-none`}
        >
          Post Event
        </div>

        <div
          onClick={() => setActive(2)}
          className={`px-6 py-2 transition duration-300  
          ${active === 2 ? 'bg-purple-800  text-white' : 'bg-purple-200 text-gray-800 hover:bg-gray-300'}
          rounded-r-md rounded-l-none`}
        >
          view Events
        </div>
      </div>



   </div>



      {
        active==1 ? <div className="bg-white rounded-2xl shadow p-6 mb-8 max-w-4xl mx-auto">
    
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-gray-700 font-semibold mb-1">Event Title</label>
            <input onChange={(e => setFormData({ ...formData, title: e.target.value }))}
              type="text"
              placeholder="e.g. Christmas Celebration"
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          

          

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Date</label>
            <input onChange={(e => setFormData({ ...formData, date: e.target.value }))}
              type="date"
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Time</label>
            <input onChange={(e => setFormData({ ...formData, time: e.target.value }))}
              type="time"
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>


         

          <div className="md:col-span-2">
            <label className="block text-gray-700 font-semibold mb-1">Poster URL</label>
            <input onChange={(e => setFormData({ ...formData, posterURL: e.target.value }))}
              type="text"
              placeholder="https://example.com/image.jpg"
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>




          <div className="md:col-span-2">
            <label className="block text-gray-700 font-semibold mb-1">Description</label>
            <textarea  onChange={(e => setFormData({ ...formData, description: e.target.value }))}
              rows="3"
              placeholder="Event details..."
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            ></textarea>
          </div>

          <div className="md:col-span-2 flex justify-end">
            <button
              type="button" onClick={handleSumbit}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-semibold"
            >
              Post Event
            </button>
          </div>
        </form>
      </div>  :
      <div className="grid grid-cols-1 m-10 md:grid-cols-2 xl:grid-cols-3 gap-6">
  {eventdata.map((event) => (
    <div key={event._id} className="bg-white rounded-xl shadow p-5 hover:shadow-lg transition">
      {event.posterURL && (
        <img
          src={event.posterURL}
          alt={event.title}
          className="w-full h-70 object-cover rounded-xl mb-4"
        />
      )}
      <h4 className="text-lg font-bold text-gray-800">{event.title}</h4>
      <p className="text-sm text-gray-600 mt-1">
        Date: {new Date(event.date).toLocaleDateString()}
      </p>
      <p className="text-sm text-gray-600 mt-1">
        Time: {event.time}
      </p>
      <p className="text-sm text-gray-500 mt-2">{event.description}</p>
      <div className="flex gap-3 mt-4">
        <button
          onClick={() => handleEdit(event)}
          className="flex-1 bg-yellow-500 text-white py-2 rounded-lg font-semibold hover:bg-yellow-600"
        >
          Edit
        </button>
        <button
          onClick={() => handleDelete(event._id)}
          className="flex-1 bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  ))}
</div> 
      }


      {isEditModalOpen && (
        <div className=" bg-white  fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white  border-3 border-purple-500 rounded-lg p-6 w-full max-w-lg relative">
            <button onClick={closeModal} className="absolute top-2 px-3 py-2 rounded bg-red-500 right-3 text-white hover:bg-red-600 text-xl">close</button>
            <h4 className="text-xl  font-bold mb-4 text-purple-600">Edit Event</h4>

            <form className="space-y-4">
              <div>
                <label className="block font-medium text-gray-700">Event Title</label>
                <input type="text"  className="w-full border rounded p-2" />
              </div>

             <div>
            <label className="block text-gray-700 font-semibold mb-1">Date</label>
            <input
              type="date"
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Time</label>
            <input
              type="time"
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>


         

          <div className="md:col-span-2">
            <label className="block text-gray-700 font-semibold mb-1">Poster URL</label>
            <input
              type="text"
              placeholder="https://example.com/image.jpg"
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>



              <div>
                <label className="block font-medium text-gray-700">Description</label>
                <textarea  className="w-full border rounded p-2" rows={3}></textarea>
              </div>

              <div className="flex justify-end">
                <button type="button" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"  onClick={handleUpdateEvent} >Update</button>
              </div>
            </form>
          </div>
        </div>
      )}



        
    
       
      </div>
    </div>
      
    </div>
      <ToastContainer />
    </div>
  )
}

export default AdminEvent
