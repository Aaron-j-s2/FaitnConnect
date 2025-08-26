const prayerModel = require("../models/prayerModel");



exports.postPrayerRequest = async (req, res) => {
  try {
    const { name, email, phone, date, time, address, prayerRequest } = req.body;

   


    const Prayer = new prayerModel({
      name,
      email,
      phone,
      date,
      time,
      address,
      prayerRequest,
    });

    // ✅ Save to DB
    const savedPrayer = await Prayer.save();

    res.status(201).json({
      message: "Prayer request submitted successfully",
      data: savedPrayer,
    });
  } catch (error) {
    console.error("Error while posting prayer request:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};



exports.getAllprayers=async(req, res)=>{

  console.log(req.query);
  console.log('inside all prayers controller');
 
  

  try {
   const prayer = await prayerModel.find();
    res.status(200).json(prayer);
}


   catch (err) {
    
     res.status(500).json("Err"+err);
  }

}

//update prayer status by admin
exports.updatePrayerStatus = async (req, res) => {  
  try {
    const { id } = req.params; // prayer id
    const { adminRequest, priestRequest } = req.body; // new status
    const email = req.payload?.userMail
    console.log(email);
    

    const prayer = await prayerModel.findById(id);
    if (!prayer) {
      return res.status(404).json({ message: "Prayer request not found" });
    }

    if (adminRequest) {
      prayer.adminRequest = adminRequest;
    } 
    if (priestRequest) {
      prayer.priestRequest = priestRequest;
    } 

    await prayer.save();

    res.status(200).json({
      message: "Prayer request status updated successfully",
      prayer,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
}