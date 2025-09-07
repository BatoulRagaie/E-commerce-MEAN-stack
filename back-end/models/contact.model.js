const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User', 
            required: false
        },
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                'Please fill a valid email address',
            ]
        },
        category: {
            type: String,
            enum: ['Inquiry', 'Complaint', 'Other'],
            required: true
        },
        message: {
            type: String,
            required: true,
            trim: true
        },
        isRead: {
            type: Boolean,
            default: false
        },
        isReplied: {
            type: Boolean,
            default: false
        },
        reply: {
            type: String,
            trim: true
        },
        isReplyRead: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true });

module.exports = mongoose.model('Contact', contactSchema);