const mongoose = require('mongoose');


const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  
  },
  date: {
    type: String,
      required: true,
  },
  time: {
    type: String,
     required: true,
  },
    posterURL: {
    type: String,
    default: ""  },

  
  
  description: {
    type: String,

  }
});

module.exports = mongoose.model("event", eventSchema);