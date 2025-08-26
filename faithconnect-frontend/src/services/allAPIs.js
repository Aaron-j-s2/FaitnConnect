import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

// register
export const registerAPI = (reqBody) => {
  return commonAPI('POST', `${serverURL}/api/register`, reqBody, {});
};

// login
export const loginAPI = (reqBody) => {
  return commonAPI('POST', `${serverURL}/api/login`, reqBody, {});
};

// google login
export const googleloginAPI = (reqBody) => {
  return commonAPI('POST', `${serverURL}/api/google-login`, reqBody, {});
};

//post sermons
export const postsermonAPI = (reqBody,reqHeader) => {
  return commonAPI('POST', `${serverURL}/api/post-sermon`, reqBody, reqHeader);
};

//get all sermons in admin 
export const getAllsermonsAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/getAll-sermon`, "", reqHeader);
};

//get all sermons in admin (user)
export const getAllsermonsUserAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/getAllUser-sermon`, "", reqHeader);
};

//delete sermons in admin 
export const deleteSermonAPI = (id, reqHeader) => {
  return commonAPI('DELETE', `${serverURL}/api/delete-sermons/${id}`, {}, reqHeader);
};




//events

//post events
export const posteventsAPI = (reqBody,reqHeader) => {
  return commonAPI('POST', `${serverURL}/api/post-event`, reqBody, reqHeader);
};

//post events
export const getAlleventsAPI = (reqHeader) => {
  return commonAPI('POST', `${serverURL}/api/getAll-event`, "", reqHeader);
};

//delete sermons in admin 
export const deleteEventAPI = (id, reqHeader) => {
  return commonAPI('DELETE', `${serverURL}/api/delete-event/${id}`, {}, reqHeader);
};

//get all users admin side


export const getAllUsersAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/get-Allusers`, "", reqHeader);
};

//post prayer request

export const AddprayerAPI = (reqBody,reqHeader) => {
  return commonAPI('POST', `${serverURL}/api/Addprayer-request`, reqBody, reqHeader);
};

//get all prayer admin side


export const getAllPrayerAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/get-AllPrayer`, "", reqHeader);
};

//update prayer status
export const updatePrayerStatusAPI = (id, reqBody, reqHeader) => {  
  return commonAPI('PUT', `${serverURL}/api/update-prayer/${id}`, reqBody, reqHeader);
};


//get events

export const getuserprayerAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/getprayer-request`, "", reqHeader);
};


//add donation
export const addDonationAPI=(reqbody,reqHeader)=>{
  return commonAPI('POST',`${serverURL}/api/addDonation`,reqbody,reqHeader)
}

export const getAllDonationAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/getAll-donation`, "", reqHeader);
};

//get a singke donation
export const getSingledonation=(id,reqHeader)=>{
  return commonAPI('GET',`${serverURL}/api/getA-donation/${id}`,"",reqHeader)
}

//add amount
export const updateDonationRaiseAPI =(id, reqBody, reqHeader) => {
  return commonAPI('PUT', `${serverURL}/api/donations/${id}/raise`, reqBody, reqHeader);
};