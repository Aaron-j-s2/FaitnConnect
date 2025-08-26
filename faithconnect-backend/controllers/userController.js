const userModel = require('../models/userModel')
const users = require('../models/userModel')
const jwt = require('jsonwebtoken')
//Logic for API calls
//1. Register
exports.register=async(req, res)=>{
    //collect data from request body - destructuring
    const {username, email, password } = req.body

    try{
        const existingUser = await users.findOne({email})
        if(existingUser){ //error
            res.status(401).json("User already existing...")
        }
        else{
            const newUser = new users({username, email, password})
            await newUser.save()
            res.status(200).json(newUser)
        }
    }
    catch(err){
        res.status(500).json(err)
    }
}


//Login
exports.login = async(req,res)=>{
  const {email,password}=req.body
  try{
const existingUser=await users.findOne({email})
if(!existingUser){
  res.status(401).json('You are not registered')
}
else if(existingUser.password!==password){
  res.status(401).json('Your password is incorrect')
}
else{
  //token generation
  const token = jwt.sign({userMail:existingUser.email},'superkey2025')
  console.log(token);
  
  res.status(200).json({existingUser,token})
}
  }
  catch(err){
    res.status(500).json(console.error())
  }
} 


//googlelogin

exports.googleAuth=async(req,res)=>{

   const {username,email,password,photo}=req.body
  try{
const existingUser=await users.findOne({email})
if(existingUser)
  {//existing success

   
     const token = jwt.sign({userMail:existingUser.email},'superkey2025')
  console.log(token);

 
  
  res.status(200).json({existingUser,token})//login success
            
}

else{ //first time
  const newUser = new users({username, email, password,profile:photo})
    await newUser.save()
  //token generation
  const token = jwt.sign({userMail:newUser.email},'superkey2025')
  console.log(token);
  
  res.status(200).json({existingUser:newUser,token})
}
  }
  catch(err){
    res.status(500).json(console.error())
  }

}


exports.getAllUser=async(req, res)=>{

  
  console.log('inside all user get controller');
 
  

  try {
   const user = await userModel.find();
    res.status(200).json(user);
}


   catch (err) {
    
     res.status(500).json("Err"+err);
  }

}
