const mongoose = require('mongoose');

const sermonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
      
    },
    date: {
      type: String,
      required: true,
    },
    coverImage: {
      type: String,
      default: "",
    },
    videoLink: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
  },
 
);

module.exports = mongoose.model("sermon", sermonSchema);


