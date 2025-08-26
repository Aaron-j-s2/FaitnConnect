const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      
    },
    goal: {
      type: Number,
      required: true,
      min: 1,
    },
    image: {
      type: String, 
      required: true,
    },
    description: {
      type: String,
      required: true,
     
    },
    raised: {
      type: Number,
      default: 0,
    }
   
  }
 
);

module.exports = mongoose.model("Donation", donationSchema);