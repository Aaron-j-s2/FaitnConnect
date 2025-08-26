import { Route, Routes } from "react-router-dom"
import Home from './users/pages/Home'
import Auth from "./pages/Auth"
import About from "./users/pages/About"
import Donation from "./users/pages/Donation"
import ViewDonation from "./users/pages/ViewDonation"
import Events from "./users/pages/Events"
import Priest from "./users/pages/Priest"
import PrayerRequest from "./users/pages/PrayerRequest"

import Live from "./users/pages/Live"
import AdminHome from "./admin/pages/AdminHome"
import Profile from "./users/pages/Profile"
import AdminUser from "./admin/pages/AdminUser"
import AdminDonation from "./admin/pages/AdminDonation"
import AdminEvent from "./admin/pages/AdminEvent"
import PriestPrayer from "./pastors/pages/PriestPrayer"
import AdminSermons from "./admin/pages/AdminSermons"
function App() {


  return (
   <div>

          <Routes>

            <Route path="/" element={<Home/>} />
            <Route path="/About" element={<About/>} />
            
             <Route path='/Login' element={<Auth/>}/>
            <Route path='/Register' element={<Auth register/>}/>
            <Route path="/donation" element={<Donation/>} />
            <Route path="/Viewdonation/:id" element={<ViewDonation/>} />
             <Route path="/events" element={<Events/>} />
            {/* <Route path="/priest" element={<Priest/>} /> */}
            <Route path="/prayerrequest" element={<PrayerRequest/>} />
           
            <Route path="/sermons" element={<Live/>} />
              <Route path="/Profile" element={<Profile/>} />


            <Route path="/Adminhome" element={<AdminHome/>} />
            <Route path="/AdminUsers" element={<AdminUser/>} />
            <Route path="/admindonation" element={<AdminDonation/>} />
             <Route path="/adminevent" element={<AdminEvent/>} />
             <Route path="/adminsermons" element={<AdminSermons/>} />


              <Route path="/priest" element={<PriestPrayer/>} />

              
          </Routes>
 


   </div>
  )
}

export default App
