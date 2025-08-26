const eventModel = require('../models/eventModel')

exports.addEvent1 = async (req, res) => {
  try {
    const { title, date, time, posterURL, image, description } = req.body;

    // Validate required fields
    if (!title || !date || !time) {
      return res.status(400).json({ message: "Title, Date, and Time are required" });
    }

    // Create a new event
    const newEvent = new eventModel({
      title,
      date,
      time,
      posterURL,
      image,
      description: description || ""
    });

    // Save to DB
    await newEvent.save();

    res.status(201).json({
      message: "Event added successfully",
      event: newEvent
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding event",
      error: error.message
    });
  }
};



exports.addEvent=async(req,res)=>{
    console.log("Inside addeventController");
        const { title, date, time, posterURL,  description } = req.body;

    console.log(req.body);

    
   try{
      
      
        const newEvent = new eventModel({
      title,
      date,
      time,
      posterURL,
      description
    });
        await newEvent.save()
        res.status(200).json(newEvent)

      
    }
    catch(err){
      res.status(500).json("Err"+err)
    }
  
}

exports.getAllEvents = async (req, res) => {
  try {
    const events = await eventModel.find().sort({ date: 1 }); // sort by date ascending
    res.status(200).json(events);
  } catch (err) {
    res.status(500).json({ message: "Error fetching events", error: err.message });
  }
};


exports.deleteEvent = async (req, res) => {
    console.log('inside deletecontroller');
    
  try {
    const { id } = req.params;

    const events = await eventModel.findByIdAndDelete(id);
    if (!events) {
      return res.status(404).json({ message: "Sermon not found" });
    }

    
    res.status(200).json({ message: "Sermon deleted successfully" });

  } catch (error) {
    console.error("Error deleting sermon:", error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, date, time, posterURL, description } = req.body;

    if (!title || !date || !time) {
      return res.status(400).json({ message: "Title, Date, and Time are required" });
    }

    const updatedEvent = await eventModel.findByIdAndUpdate(
      id,
      { title, date, time, posterURL, description },
      { new: true }
    );

    if (!updatedEvent) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json(updatedEvent);
  } catch (err) {
    res.status(500).json({ message: "Error updating event", error: err.message });
  }
};