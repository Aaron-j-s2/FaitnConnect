import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { jwtDecode } from 'jwt-decode'
import {  googleloginAPI, loginAPI, registerAPI } from '../services/allAPIs';
import { GoogleLogin } from '@react-oauth/google';


function Auth({ register }) {

  const navigate = useNavigate();
    //create a state for holding userdata
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: ""
  })



  const handleRegister = async () => {
    const { username, email, password } = userDetails
    if (!username || !email || !password) {
      //alert("please fill the form")
      toast.warn("Please fill the form!", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        // transition: Bounce,
      })
    }
    else {
      //API CALL
      try {
        const result = await registerAPI(userDetails)
        console.log(result);
        if (result.status == 200) {
          toast.success("Registration successfull", {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            // transition: Bounce,
          })
          setUserDetails({
            username: "",
            email: "",
            password: ""
          })

          

        }
        else {

          toast.error(result.response.data, {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            // transition: Bounce,
          })
        }
      }
      catch (err) {
        console.log(err);

      }
    }

  }
  const handleLogin = async () => {
    const { email, password } = userDetails
    if (!email || !password) {



      toast.warn("Please fill the form!", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        // transition: Bounce,
      })
      setUserDetails({
        username: "",
        email: "",
        password: ""
      })

    }
    else {
      try {
        const result = await loginAPI(userDetails)
        console.log(result);
        if (result.status == 200) {

          sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
          sessionStorage.setItem("token", result.data.token)

          toast.success("You are Logged In successfull", {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            // transition: Bounce,
          })
          if (result.data.existingUser.email == "admin@gmail.com") {
             navigate('/priest')
            
          }
          else if(result.data.existingUser.email == "demo123@gmail.com"){
              navigate('/adminhome')
          }
          else {
            navigate('/')
          }


        }
        else {
          //Registered data in result,responce.data
          toast.error(result.response.data, {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            // transition: Bounce,
          })
        }
      }
      catch (err) {
        console.log(err);

      }
    }
  }


  const handleGoogleAuth = async (credentialResponse) => {
    console.log(credentialResponse);
    const decode = jwtDecode(credentialResponse.credential)
    console.log(decode);

    try {
      const result = await googleloginAPI({ username: decode.name, email: decode.email, password: "googlepwd", photo: decode.picture })
      console.log(result);
      if (result.status == 200) {

        sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
        sessionStorage.setItem("token", result.data.token)

        toast.success("You are Logged In successfull", {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          // transition: Bounce,
        })
        if (result.data.existingUser.email == "admin@gmail.com") {
          navigate('/admin-home')
        }
        else {
          navigate('/')
        }

      }
      else {
        //Registered data in result,responce.data
        toast.error(result.response.data, {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          // transition: Bounce,
        })
      }
    }
    catch (err) {
      console.log(err);

    }




  }


  return (


    <div>
      <div >
        <div className="bg-[url('https://cdn.pixabay.com/photo/2023/04/10/11/20/church-7913551_1280.jpg')] bg-cover bg-center bg-fixed h-screen flex justify-center"
        >
          <div className='basis-128'></div>
          <div className='basis-128'>
            <form className="flex max-w-md flex-col gap-4 mt-45 bg-purple-50 p-5 rounded-2xl ">
              {
                register ?

                  <h1 className='text-center text-purple-500 text-4xl'>Register</h1>
                  :
                  <h1 className='text-center text-purple-500 text-4xl'>Login</h1>
              }
              <div>
                {
                  register &&
                  <div>
                    <div className="mb-2 block">

                      <Label htmlFor="username" className='!text-amber-950'>Username</Label>
                    </div>
                    <TextInput className='!bg-transparent' onChange={e => { setUserDetails({ ...userDetails, username: e.target.value }) }} id="username" type="text" placeholder="John Doe" required />
                  </div>
                }
                <div className="my-2 block">
                  <Label htmlFor="email1" className='!text-amber-950'>Your email</Label>
                </div>
                <TextInput className='!bg-transparent !text-black !placeholder-red-500' onChange={e => { setUserDetails({ ...userDetails, email: e.target.value }) }} id="email1" type="email" placeholder="name@gmail.com" required />
              </div>

             
              

              <div>
                <div className="mb-2 block">
                  <Label htmlFor="password1" className='!text-amber-950'>Your password</Label>
                </div>
                <TextInput id="password1" onChange={e => { setUserDetails({ ...userDetails, password: e.target.value }) }} placeholder='Johndoe@123' type="password" required />
              </div>

              {
                register ?
                  <div className='flex flex-col'>
                    <Button type="button" className='!bg-purple-500' onClick={handleRegister}>Sign Up</Button>
                    <h4 className='text-center  mt-3'>Already a member?
                      <Link to={'/login'}>
                        <span className="text-purple-600">Login Now!</span>
                      </Link>
                    </h4>
                  </div>
                  :
                  <div className='flex flex-col'>
                    <Button type="button" className='!bg-purple-500' onClick={handleLogin}>SignIn</Button>
                    <h4 className='text-center mt-3'>New to here?
                      <Link to={'/register'}>
                        <span className="text-purple-600"> Register Now!</span>
                      </Link>
                     
                       <h1>............or.........</h1>
                    <GoogleLogin
                      onSuccess={credentialResponse => {
                        handleGoogleAuth(credentialResponse)
                        console.log(credentialResponse);
                      }}
                      onError={() => {
                        console.log('Login Failed');
                      }}
                    />;
 
                    </h4>
                  </div>
              }
              <div>

              </div>
            </form>

          </div>
          <div className='basis-128'></div>
        </div>

      </div>
        <ToastContainer />
    </div>
  )
}

export default Auth
