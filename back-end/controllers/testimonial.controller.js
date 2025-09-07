const Testimonial = require('../models/testimonial.model');

exports.addTestimonial = async (req, res) => {
    const user = req.user._id;
    const { feedback, rating } = req.body;
    try {
        const existing = await Testimonial.findOne({ user, isDeleted: false });
        if (existing) {
            return res.status(400).json({ message: "User already has a testimonial" });
        }

        let testimonial = await Testimonial.create({ user, feedback, rating });
        testimonial = await testimonial.populate({
            path: 'user',
            select: 'firstName lastName email'
        });
        res.status(201).json({
            message: "Testimonial is added successfully",
            data: testimonial
        })
    } catch (err) {
        res.status(500).json({ message: "Failed to add testimonial", error: err.message });
    }
}

exports.getUnReadTestimonials = async (req, res) => {
    try {
        const unreadTestimonials = await Testimonial.find({ isRead: false }).populate({
            path: 'user',
            select: 'firstName lastName email'
        });
        if (unreadTestimonials.length === 0)
            return res.status(200).json({ message: "there is no unread testimonials" });
        res.status(200).json({
            message: "unread testimonials: ",
            data: unreadTestimonials
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to get unread testimonials", error: err.message });
    }
}

exports.getApprovedTestimonials = async (req, res) => {
    try {
        const approvedTestimonials = await Testimonial.find({ isApproved: true, isDeleted: false }).populate({
            path: 'user',
            select: 'firstName lastName email'
        });
        if (approvedTestimonials.length === 0)
            return res.status(200).json({ message: "there is no approved testimonials: " });
        res.status(200).json({
            message: "approved testimonials: ",
            data: approvedTestimonials
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to get approved testimonials", error: err.message });
    }
}

exports.getAllTestimonials = async (req, res) => {
  try {
    const { status } = req.query; 

    let filter = {};
    if (status === 'unread') filter = { isRead: false };
    else if (status === 'approved') filter = { isApproved: true };
    else if (status === 'unapproved') filter = { isApproved: false };

    const testimonials = await Testimonial.find(filter)
      .populate({
        path: 'user',
        select: 'firstName lastName email'
      })
      .sort({ createdAt: -1 }); 

    if (testimonials.length === 0) {
      return res.status(200).json({ message: "No testimonials found", data: [] });
    }

    res.status(200).json({
      message: "Testimonials fetched successfully",
      data: testimonials
    });

  } catch (err) {
    res.status(500).json({ message: "Failed to get testimonials", error: err.message });
  }
};


exports.getUserTestimonial = async (req, res) => {
    const user = req.user._id;
    try {
        const testimonial = await Testimonial.findOne({ user, isDeleted: false }).populate({
            path: 'user',
            select: 'firstName lastName email'
        });
        if (!testimonial)
            return res.status(200).json({ message: "there is no testimonial for this user " });
        res.status(200).json({
            message: " user testimonial: ",
            data: testimonial
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to get user's testimonial", error: err.message });
    }
}
exports.updateUserTestimonial = async (req, res) => {
    const user = req.user._id;
    const { feedback, rating } = req.body;
    try {
        const testimonial = await Testimonial.findOneAndUpdate({ user, isDeleted: false }, { feedback, rating }, { new: true }).populate({
            path: 'user',
            select: 'firstName lastName email'
        });
        if (!testimonial) {
            return res.status(404).json({ message: "No testimonial found to update" });
        }

        res.status(200).json({
            message: " user's testimonial is updated successfully: ",
            data: testimonial
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to update user's testimonial", error: err.message });
    }
}
exports.softdeleteUserTestimonial = async (req, res) => {
    const user = req.user._id;
    try {
        const testimonial = await Testimonial.findOneAndUpdate({ user, isDeleted: false }, { isDeleted: true }, { new: true }).populate({
            path: 'user',
            select: 'firstName lastName email'
        });
        if (!testimonial) {
            return res.status(404).json({ message: "Testimonial not found" });
        }
        res.status(200).json({
            message: " user's testimonial is deleted successfully: ",
            data: testimonial
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to delete user's testimonial", error: err.message });
    }
}
exports.deleteUserTestimonial = async (req, res) => {
    const testimonialId = req.params.testimonialId;
    try {
        const testimonial = await Testimonial.findByIdAndDelete(testimonialId);
        if (!testimonial) {
            return res.status(404).json({ message: "Testimonial not found" });
        }
        res.status(200).json({ message: " testimonial is deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Failed to delete  testimonial", error: err.message });
    }
}
exports.markTestimonialAsRead = async (req, res) => {
    const testimonialId = req.params.testimonialId;
    try {
        const testimonial = await Testimonial.findByIdAndUpdate(testimonialId, { isRead: true }, { new: true }).populate({
            path: 'user',
            select: 'firstName lastName email'
        });
        if (!testimonial) {
            return res.status(404).json({ message: "Testimonial not found" });
        }
        res.status(200).json({
            message: " Marked as read",
            data: testimonial
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to mark testimonial as read", error: err.message });
    }
}
exports.markTestimonialAsApproved = async (req, res) => {
    const testimonialId = req.params.testimonialId;
    try {
        const testimonial = await Testimonial.findByIdAndUpdate(testimonialId, { isApproved: true }, { new: true }).populate({
            path: 'user',
            select: 'firstName lastName email'
        });
        if (!testimonial) {
            return res.status(404).json({ message: "Testimonial not found" });
        }
        res.status(200).json({
            message: " Marked as approved",
            data: testimonial
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to mark testimonial as approved", error: err.message });
    }
}
exports.markTestimonialAsUnApproved = async (req, res) => {
    const testimonialId = req.params.testimonialId;
    try {
        const testimonial = await Testimonial.findByIdAndUpdate(testimonialId, { isApproved: false }, { new: true }).populate({
            path: 'user',
            select: 'firstName lastName email'
        });
        if (!testimonial) {
            return res.status(404).json({ message: "Testimonial not found" });
        }
        res.status(200).json({
            message: " Marked as unapproved",
            data: testimonial
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to mark testimonial as unapproved", error: err.message });
    }
}