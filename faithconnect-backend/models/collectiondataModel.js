const mongoose = require("mongoose");

const collectionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      
    },
    username: {
       type: String,
      required: true,
    },
    usermail: {
      type: String, 
      required: true,
    },
    description: {
      type: String,
      required: true,
     
    },
    amount: {
      type: Number,
      default: 0,
    }
   
  }
 
);

module.exports = mongoose.model("collection", collectionSchema);