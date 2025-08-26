const donationModel = require("../models/donationModel");


exports.createDonation = async (req, res) => {
  try {
    const { title, goal, description,image } = req.body;
   
    console.log(req.body);
     const newDonation = new donationModel({
      title,
      goal,
      description,
      image,
    });

    await newDonation.save();
    res.status(201).json({ message: "Donation created successfully", donation: newDonation });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get all donations
exports.getAllDonations = async (req, res) => {
  try {
    const donations = await donationModel.find().sort({ createdAt: -1 }); 
    res.status(200).json(donations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.updateRaiseAmount = async (req, res) => {
  try {
    const { id } = req.params; // donation id
    const { amount } = req.body; // amount to add

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Amount must be greater than 0" });
    }

    const donation = await donationModel.findById(id);
    

    // increase raised amount
    donation.raisedAmount = (donation.raisedAmount || 0) + amount;
    await donation.save();

    res.status(200).json({
      message: "Raise amount updated successfully",
      donation,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getSingleDonation = async (req, res) => {
  try {
    const { id } = req.params;
    const donation = await donationModel.findById(id);
    if (!donation) return res.status(404).json({ message: "Donation not found" });
    res.status(200).json(donation);
  } catch (error) {
    res.status(500).json({ message: "Error fetching donation", error });
  }
};


exports.updateDonationRaise = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;

    const donation = await donationModel.findById(id);
    

    donation.raised += Number(amount);
    await donation.save();

    res.status(200).json(donation);
  } catch (error) {
    res.status(500).json({ message: "Error updating raise amount", error });
  }
};