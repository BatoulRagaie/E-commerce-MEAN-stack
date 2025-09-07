const FAQ = require('../models/faq.model');

exports.addFAQ = async (req, res) => {
    const { question, answer, category, isActive, order } = req.body;
    try {
        const faq = await FAQ.create({ question, answer, category, isActive, order });
        res.status(201).json({ message: "FAQ added successfully:", data: faq });
    } catch (err) {
        res.status(500).json({ message: "Failed to add FAQ", error: err.message });
    }

}
exports.getFAQs = async (req, res) => {
    const { category } = req.query;

    let filter = {};
    if (category) filter.category = category;
    try {
        const faqs = await FAQ.find(filter).sort({ order: 1 });
        res.status(200).json({ message: "FAQ retrieved successfully", data: faqs });
    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve FAQ", error: err.message });
    }
};
exports.getActiveFAQs = async (req, res) => {
    const { category } = req.query;

    let filter = {
        isActive: true
    };
    if (category) filter.category = category;
    try {
        const faqs = await FAQ.find(filter).sort({ order: 1 });
        res.status(200).json({ message: "FAQ retrieved successfully", data: faqs});
    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve FAQ", error: err.message });
    }
};

exports.activateFAQ = async (req, res) => {
    const faqId = req.params.faqId;
    try {
        const faq = await FAQ.findByIdAndUpdate(faqId, { isActive:true}, { new: true });

        res.status(200).json({ message: "FAQ activated successfully:", data: faq });
    } catch (err) {
        res.status(500).json({ message: "Failed to activate FAQ", error: err.message });
    }
}
exports.deactivateFAQ = async (req, res) => {
    const faqId = req.params.faqId;
    try {
        const faq = await FAQ.findByIdAndUpdate(faqId, { isActive:false}, { new: true });

        res.status(200).json({ message: "FAQ deactivated successfully:", data: faq });
    } catch (err) {
        res.status(500).json({ message: "Failed to deactivate FAQ", error: err.message });
    }
}

exports.updateFAQ = async (req, res) => {
    const faqId = req.params.faqId;
    const { question, answer, category, isActive, order } = req.body;
    try {
        const faq = await FAQ.findByIdAndUpdate(faqId, { question, answer, category, isActive, order }, { new: true });

        res.status(200).json({ message: "FAQ updated successfully:", data: faq });
    } catch (err) {
        res.status(500).json({ message: "Failed to update FAQ", error: err.message });
    }
}
exports.deleteFAQ = async (req, res) => {
    const faqId = req.params.faqId;
    try {
        const faq = await FAQ.findByIdAndDelete(faqId);

        res.status(200).json({ message: "FAQ deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Failed to delete FAQ", error: err.message });
    }
}