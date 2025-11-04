import Enquiry from '../models/Enquiry.js';


export const submitEnquiry = async (req, res) => {
  try {
    const { name, email, phone, courseInterest, message } = req.body;

    // Validation
    if (!name || !email || !courseInterest) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and course interest'
      });
    }

    // Create enquiry
    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      courseInterest,
      message
    });

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully. Our team will contact you soon!',
      data: {
        enquiry: {
          id: enquiry._id,
          name: enquiry.name,
          email: enquiry.email,
          courseInterest: enquiry.courseInterest
        }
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