const nodemailer = require('nodemailer');

const Contact = require('../models/contact.model');
const WebsiteSettings = require('../models/websiteSettings.model');
const User = require('../models/user.model'); 

exports.sendMessage = async (req, res) => {
    const { category, message } = req.body;
    try {
        let name = req.body.name;
        let email = req.body.email;

        if (req.user?._id) {
            const user = await User.findById(req.user._id).select("firstName lastName email");
            if (user) {
                name = `${user.firstName} ${user.lastName}`;
                email = user.email;
            }
        }

        const newMessage = await Contact.create({
            user: req.user ? req.user._id : null,
            name,
            email,
            category,
            message
        });

        res.status(201).json({
            message: "Message sent successfully",
            data: newMessage
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to send message", error: err.message });
    }
};

exports.reply = async (req, res) => {
    const messageId = req.params.id;
    const reply = req.body;
    try {
        const message = await Contact.findByIdAndUpdate(
            messageId,
            { reply, isReplied: true },
            { new: true });
        if (!message) {
            return res.status(404).json({ message: "Message not found" });
        }

            const settings = await WebsiteSettings.findOne();
            if (!settings) {
                return res.status(500).json({ message: "settings not found" });
            }


            const { siteName ,companyEmail } = settings;

           
              const  transporter = nodemailer.createTransport({
                    service:companyEmail.service,
                    auth: {
                        user: companyEmail.email,
                        pass: companyEmail.password,
                    },
                });
            

            const subject = `[${message.category}] Reply from ${siteName} - ${new Date(
                message.createdAt
            ).toLocaleDateString()}`;

            await transporter.sendMail({
                from: companyEmail.email,
                to: message.email,
                subject,
                text: reply,
            });
        res.status(200).json({
            message: "Reply sent successfully",
            data: message
        });
        } catch (err) {
        res.status(500).json({ message: "Failed to send reply", error: err.message });
    }

}
exports.markMessageAsRead = async (req, res) => {
    const messageId = req.params.messageId;
    try {
        const message = await Contact.findByIdAndUpdate(messageId, { isRead: true }, { new: true });
        res.status(200).json({
            message: "Message is marked as read",
            data: message
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to mark message as read", error: err.message });
    }
}
exports.markReplyAsRead = async (req, res) => {
    const messageId = req.params.messageId;
    try {
        const message = await Contact.findByIdAndUpdate(messageId, { isReplyRead: true }, { new: true });
        res.status(200).json({
            message: "Message is marked as read",
            data: message
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to mark message as read", error: err.message });
    }
}

exports.getAllMessages = async (req, res) => {
     try {
        res.status(200).json(res.paginatedResult);
    } catch (err) {
        res.status(500).json({
            message: "Failed to retrieve messages",
            error: err.message
        });
    }
}
exports.getMessageDetails = async (req, res) => {
    try {
        const messageId = req.params.messageId;
        const message = await Contact.findById(messageId);
        res.status(200).json({
            message: "Message retrieved successfully",
            data: message
        });
    }catch (err) {
        res.status(500).json({
            message: "Failed to retrieve message",
            error: err.message
        });
    }
}
exports.getUserMessages = async (req, res) => {
   
    try {
        const filter = req.filter || {};
        filter.user=req.user._id;
        const messages = await Contact.find(filter);
        if (messages.length === 0) {
            return res.status(200).json({
                message: "There is no  messages",
                data: messages
            });
        }
        res.status(200).json({
            message: "Messages retrieved successfully",
            data: messages
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve messages", error: err.message });
    }
}
exports.getUserMessageDetails = async (req, res) => {
    try {
        const messageId = req.params.messageId;
        const user = req.user._id;
        const message = await Contact.findOne({ messageId, user });
        if (!message)
            return res.status(404).json({
                message: "Message not found",
                data:message
            })
        res.status(200).json({
            message: "Message retrieved successfully",
            data: message
        });
    }catch (err) {
        res.status(500).json({
            message: "Failed to retrieve message",
            error: err.message
        });
    }
}
exports.getUnreadMessages = async (req, res) => {
    try {
        const messages = await Contact.find({ isRead: false });
        if (messages.length === 0) {
            return res.status(200).json({
                message: "there is no unread messages",
                data: messages
            });
        }
        res.status(200).json({
            message: "Unread messages retrieved successfully",
            data: messages
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve unread messages", error: err.message });
    }
}
exports.getUnreadReplies = async (req, res) => {
    const user = req.user._id;
    try {
        const messages = await Contact.find({ user, isReplyRead: false });
        if (messages.length === 0) {
            return res.status(200).json({
                message: "there is no unread replies",
                data: messages
            });
        }
        res.status(200).json({
            message: "Unread replies retrieved successfully",
            data: messages
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve unread replies", error: err.message });
    }
}

/* exports.getUnrepliedMessages = async (req, res) => {
    try {
        const messages = await Contact.find({ isReplied: false });
        if (messages.length === 0) {
            return res.status(200).json({
                message: "there is no unreplied messages",
                data: messages
            });
        }
        res.status(200).json({
            message: "Unreplied messages retrieved successfully",
            data: messages
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve unreplied messages", error: err.message });
    }
} */