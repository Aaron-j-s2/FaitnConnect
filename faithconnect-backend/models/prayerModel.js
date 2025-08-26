const mongoose = require('mongoose');

const prayerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,

  },
  email: {
    type: String,
    required: true,
    
  },
  phone: {
    type: String,
    required: true,

  },
  date: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true,

  },
  prayerRequest: {
    type: String,
    required: true,

  },
  adminRequest: {
    type: String,
    default: "Pending",

  },
  priestRequest: {
    type: String,
    
 default: "Pending",
  }

});


module.exports = mongoose.model("Prayer", prayerSchema);