//import express
const express = require('express')
const usercontroller = require('../controllers/userController')
const sermoncontroller = require('../controllers/sermonController')
const eventcontroller = require('../controllers/eventController')
const prayercontroller = require('../controllers/prayerController')
const donationcontroller = require('../controllers/donationcontroller')
//import jwt middleware
const jwtMiddleware=require('../Middleware/jwtMiddleware')
const sermonModel = require('../models/sermonModel')
const { createDonation } = require('../controllers/donationcontroller')



//create an instance
const route = new express.Router()

//API call for register
route.post('/api/register',usercontroller.register)
//API call for login
route.post('/api/login',usercontroller.login)

//api for google login
route.post('/api/google-login',usercontroller.googleAuth)




//upload sermon videos
route.post('/api/post-sermon',jwtMiddleware,sermoncontroller.addSermon)
//get all sermon videos
route.get('/api/getAll-sermon',jwtMiddleware,sermoncontroller.getAllSermons)

//get all sermon videos (user side)
route.get('/api/getAllUser-sermon',jwtMiddleware,sermoncontroller.getAllSermonsUser)

//DELETE SERMONS
route.delete('/api/delete-sermons/:id', jwtMiddleware, sermoncontroller.deleteSermon);




//events
//add events
route.post('/api/post-event', jwtMiddleware, eventcontroller.addEvent);

//get all events
route.post('/api/getAll-event', jwtMiddleware, eventcontroller.getAllEvents);

//delete a events
route.delete('/api/delete-event/:id', jwtMiddleware, eventcontroller.deleteEvent);

//admin-user

route.get('/api/get-Allusers', jwtMiddleware, usercontroller.getAllUser);

//PRAYER REQUEST

route.post("/api/Addprayer-request", jwtMiddleware, prayercontroller.postPrayerRequest);
//get all prayer admin side
route.get('/api/get-AllPrayer', jwtMiddleware, prayercontroller.getAllprayers);

//update prayer status by admin
route.put('/api/update-prayer/:id', jwtMiddleware, prayercontroller.updatePrayerStatus);



route.post('/api/addDonation',jwtMiddleware,createDonation)

//Donation
route.get('/api/getAll-donation',jwtMiddleware,donationcontroller.getAllDonations)

//get A Donation 
route.get('/api/getA-donation/:id',jwtMiddleware,donationcontroller.getSingleDonation)

//get A Donation 
route.put('/api/donations/:id/raise',jwtMiddleware,donationcontroller.updateDonationRaise)

module.exports = route