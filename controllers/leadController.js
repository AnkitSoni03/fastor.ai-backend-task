import Enquiry from '../models/Enquiry.js';


export const getUnclaimedLeads = async (req, res) => {
  try {
    const leads = await Enquiry.find({ status: 'public' })
      .sort({ createdAt: -1 })
      .select('-__v');

    res.status(200).json({
      success: true,
      count: leads.length,
      data: {
        leads
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};



export const getMyLeads = async (req, res) => {
  try {
    const leads = await Enquiry.find({
      status: 'claimed',
      claimedBy: req.employee._id
    })
      .sort({ claimedAt: -1 })
      .select('-__v');

    res.status(200).json({
      success: true,
      count: leads.length,
      data: {
        leads
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};



export const claimLead = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the enquiry
    const enquiry = await Enquiry.findById(id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found'
      });
    }

    // Check if already claimed
    if (enquiry.status === 'claimed') {
      return res.status(400).json({
        success: false,
        message: 'This enquiry has already been claimed by another counselor'
      });
    }

    // Claim the enquiry
    enquiry.status = 'claimed';
    enquiry.claimedBy = req.employee._id;
    enquiry.claimedAt = new Date();

    await enquiry.save();

    // Populate employee details
    await enquiry.populate('claimedBy', 'name email');

    res.status(200).json({
      success: true,
      message: 'Lead claimed successfully',
      data: {
        lead: enquiry
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};



export const getAllLeads = async (req, res) => {
  try {
    const leads = await Enquiry.find()
      .populate('claimedBy', 'name email')
      .sort({ createdAt: -1 })
      .select('-__v');

    res.status(200).json({
      success: true,
      count: leads.length,
      data: {
        leads
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};