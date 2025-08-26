const sermonModel = require('../models/sermonModel')




exports.addSermon = async (req, res) => {
  try {
    const { title, date, coverImage, videoLink, description } = req.body;

    if (!title || !date) {
      return res.status(400).json({ message: "Title and Date are required" });
    }

    const newSermon = new sermonModel({
      title,
      date,
      coverImage,
      videoLink,
      description,
    });

    await newSermon.save();
    res.status(201).json({ message: "Sermon added successfully", sermon: newSermon });
  } catch (error) {
    res.status(500).json({ message: "Error adding sermon", error: error.message });
  }
};

exports.getAllSermons=async(req, res)=>{

  console.log(req.query);
  console.log('inside all books controller');
 
  

  try {
   const Sermons = await sermonModel.find();
    res.status(200).json(Sermons);
}


   catch (err) {
    
     res.status(500).json("Err"+err);
  }

}

//SERMON DELETE

exports.deleteSermon = async (req, res) => {
    console.log('inside deletecontroller');
    
  try {
    const { id } = req.params;

    const sermon = await sermonModel.findByIdAndDelete(id);
    if (!sermon) {
      return res.status(404).json({ message: "Sermon not found" });
    }

    
    res.status(200).json({ message: "Sermon deleted successfully" });

  } catch (error) {
    console.error("Error deleting sermon:", error);
    res.status(500).json({ message: "Server error" });
  }
};

//get all sermons in user side'

exports.getAllSermonsUser=async(req, res)=>{

  console.log(req.query);
  console.log('inside all books controller');
 
  

  try {
   const Sermons = await sermonModel.find();
    res.status(200).json(Sermons);
}


   catch (err) {
    
     res.status(500).json("Err"+err);
  }

}