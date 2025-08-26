import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import { Link } from 'react-router-dom';
import { deleteSermonAPI, getAllsermonsAPI, postsermonAPI } from '../../services/allAPIs';


function AdminSermons() {
  const [active, setActive] = useState(1);
  const[token,setToken]=useState('')
  const[sermondata,setSermonData]=useState('')

  // form states
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    coverImage: "",
    videoLink: "",
    description: ""
  });

  const handlegetAllsermons=async()=>{
    console.log(token);
    
    const reqHeader = {
                Authorization : `Bearer ${token}`
            }
        console.log(reqHeader);
        
    try {
      const result = await getAllsermonsAPI(reqHeader);
      console.log(result);
      setSermonData(result.data)
      
    }
    catch(err){
      console.log("msg:",err);
      
    }

  }
   console.log(sermondata);
   
  // handle post sermon
  const handlepostsermon = async () => {

      const reqHeader = {
                Authorization : `Bearer ${token}`
            }
   
    console.log("inside post", formData);

    if (!formData.title || !formData.date || !formData.coverImage || !formData.videoLink || !formData.description) {
      alert("Please fill all fields");
      return;
    }

    try {
      const result = await postsermonAPI(formData,reqHeader);
      console.log(result);

      if (result.status === 200 || result.status === 201) {
        alert("Sermon posted successfully ✅");
        setFormData({
          title: "",
          date: "",
          coverImage: "",
          videoLink: "",
          description: ""
        });
      } else {
        alert("Failed to post sermon ");
      }
    }
     catch (error) {
      console.error("Error posting sermon:", error);
      alert("Server error, please try again later");
    }
  };


  const handleDelete = async (id) => {
  const reqHeader = {
    Authorization: `Bearer ${token}`
  };
  try {
    const result = await deleteSermonAPI(id, reqHeader);
    console.log(result);
    
    if (result.status === 200) {
      alert("Sermon deleted successfully ❌");
      handlegetAllsermons(); // refresh list
    }
  } catch (err) {
    console.error("Error deleting sermon:", err);
  }
};

  useEffect(()=>{ 
   setToken(sessionStorage.getItem("token"))
  
   
   },[])

   useEffect(() => {
  if (token) {
    handlegetAllsermons();
  }
}, [token]);

  
   console.log(token);

  return (
    <div>
      <div>
        <div>
          <div className="min-h-screen flex ">
            {/* Sidebar */}
            <div className="w-50 bg-white shadow-md hidden md:block">
              <div className="pt-4 text-center ">
                <img src="https://i.postimg.cc/5yQ5LNqp/logo.png" alt="" />
              </div>
              <div className="py-10 px-5 space-y-3">
                <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
                  <Link to='/adminhome'> <h4> Dashboard </h4></Link>
                </div>
                <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
                  <Link to='/adminusers'><h4>Users</h4></Link>
                </div>
                <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
                  <Link to='/adminevent'><h4>Event</h4></Link>
                </div>
                <div className="text-purple-700 text-xl font-semibold hover:bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
                  <Link to='/admindonation'><h4>Donation</h4></Link>
                </div>
                <div className="text-purple-700 text-xl font-semibold bg-purple-100 px-4 py-2 rounded cursor-pointer transition">
                  <Link to='/adminsermons'><h4>Sermons</h4></Link>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {/* Top Bar */}
              <AdminHeader />

              <div className='flex justify-center items-center mt-10'>
                <div className="inline-flex ">
                  <div
                    onClick={() => setActive(1)}
                    className={`px-6 py-2 transition duration-300  
                      ${active === 1 ? 'bg-purple-800 text-white' : 'bg-purple-200 text-gray-800 hover:bg-gray-300'}
                      rounded-l-md rounded-r-none`}
                  >
                    Post Sermons
                  </div>
                  <div
                    onClick={() => setActive(2)}
                    className={`px-6 py-2 transition duration-300  
                      ${active === 2 ? 'bg-purple-800 text-white' : 'bg-purple-200 text-gray-800 hover:bg-gray-300'}
                      rounded-r-md rounded-l-none`}
                  >
                    View Sermons
                  </div>
                </div>
              </div>

              {active === 1 ? (
                <div className="p-6 ">
                  <h2 className="text-3xl text-purple-700 mb-4 text-center">Post New Sermon</h2>
                  <div className="space-y-4 m-10" >
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Sermon Title"
                      className="w-full border-2 border-purple-300 rounded px-4 py-2"
                    />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full border-2 border-purple-300 rounded px-4 py-2"
                    />
                    <input
  type="text"
  name="coverImage"  
  value={formData.coverImage}
    onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
  placeholder="Cover Image URL"
  className="w-full border-2 border-purple-300 rounded px-4 py-2"
/>

<input
  type="text"
  name="videoLink" 
  value={formData.videoLink}
   onChange={(e) => setFormData({ ...formData, videoLink: e.target.value })}
  placeholder="Video Link (YouTube URL)"
  className="w-full border-2 border-purple-300 rounded px-4 py-2"
/>
                    <textarea
                      name="description"
                      value={formData.description}
                         onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Sermon Description"
                      rows="4"
                      className="w-full border-2 border-purple-300 rounded px-4 py-2"
                    ></textarea>
                    <button onClick={handlepostsermon}
                      type="submit"
                      className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700"
                    >
                      Post
                    </button>
                  </div>
                </div>
              ) : (
  sermondata.length > 0 ? (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-6">
      {sermondata.map(item => (
        <div key={item._id} className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition">
          <img src={item.coverImage} alt={item.title} className="w-full h-70 object-cover rounded-lg mb-3" />
          <h5 className='text-xl'>{item.date}</h5>
          <h4 className="text-lg font-bold text-purple-700">{item.title}</h4>
          <p className="text-sm text-gray-600 mt-1">{item.description}</p>
          <div className="mt-3 flex gap-2">
            
              <button  onClick={() => handleDelete(item._id)} className='bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-white'>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  ) : (
    <p className="text-center mt-6 text-gray-600">No sermons available.</p>
  ))}
            
         </div>  
         </div>
           </div>
             </div>
               </div> 
   
     
  )
}

export default AdminSermons
