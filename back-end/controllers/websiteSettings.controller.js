const WebsiteSettings = require('../models/websiteSettings.model');

exports.getSettings = async (req, res) => {
    try {
        const settings = await WebsiteSettings.findOne();
        if (!settings)
            return res.status(404).json({ message: "Settings not found ", data: settings });
        res.status(200).json({
            message: "Settings retrieved successfully: ",
            data: settings
        });

    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve settings", error: err.message });
    }
}
exports.addSettings = async (req, res) => {
    const existing = await WebsiteSettings.findOne();
    if (existing) return res.status(400).json({ message: "Settings already exist" });

    const { siteName, companyEmail, phone, address, aboutUs, socialLinks } = req.body;
    

    const logoUrl = req.files['logo'] ? req.files['logo'][0].filename : '';
    const coverUrl = req.files['cover'] ? req.files['cover'][0].filename : '';

    try {
        const settings = await WebsiteSettings.create({ siteName, companyEmail, phone, address, logoUrl, coverUrl, aboutUs, socialLinks });
        res.status(200).json({
            message: "Settings added successfully: ",
            data: settings
        });

    } catch (err) {
        res.status(500).json({ message: "Failed to add settings", error: err.message });
    }
}
exports.updateSettings = async (req, res) => {
    const { siteName, companyEmail, phone, address, aboutUs, socialLinks } = req.body;
  
    const logoUrl = req.files['logo'] ? req.files['logo'][0].filename : '';
    const coverUrl = req.files['cover'] ? req.files['cover'][0].filename : '';

    try {
        const settings = await WebsiteSettings.findOneAndUpdate(
            {},
            { siteName, companyEmail, phone, address, logoUrl, coverUrl, aboutUs, socialLinks },
            { new: true }
        );
        res.status(200).json({
            message: "Settings updated successfully: ",
            data: settings
        });

    } catch (err) {
        res.status(500).json({ message: "Failed to update settings", error: err.message });
    }
}

exports.deleteSocialLink = async (req, res) => {
    const socialLinkId = req.params.socialLinkId;

    try {
        const settings = await WebsiteSettings.findOneAndUpdate(
            {},
            { $pull: { socialLinks: { _id: socialLinkId } } },
            { new: true }
        );
        res.status(200).json({
            message: "socialLink deleted successfully: ",
            data: settings
        });

    } catch (err) {
        res.status(500).json({ message: "Failed to delete socialLink", error: err.message });
    }
}
exports.addSocialLink = async (req, res) => {
    const { name, url } = req.body;

    try {
        const settings = await WebsiteSettings.findOneAndUpdate(
            {},
            { $push: { socialLinks: { name, url } } },
            { new: true }
        );
        res.status(200).json({
            message: "socialLink added successfully: ",
            data: settings
        });

    } catch (err) {
        res.status(500).json({ message: "Failed to add socialLink", error: err.message });
    }
}

/* exports.deleteSettings = async (req, res) => {
    try {
        const settings = await WebsiteSettings.findOneAndDelete();
        res.status(200).json({ message: "Settings deleted successfully" });
 
    } catch (err) {
        res.status(500).json({ message: "Failed to delete settings", error: err.message });
    }
} */