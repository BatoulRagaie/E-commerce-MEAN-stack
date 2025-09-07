const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 30,
            match: [/^[a-zA-Z\s'-]+$/, 'First name must contain letters only']
        },
        lastName: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 30,
            match: [/^[a-zA-Z\s'-]+$/, 'Last name must contain letters only']
        },
        email: {
            type: String,
            required: true,
            lowercase: true,
            unique: true,
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                'Please fill a valid email address',
            ],
        },
        password: {
            type: String,
            required: true,
            minlength: 8
        },
        phones: [
            {
                
                number: {
                    type: String,
                    match: [/^01[0125][0-9]{8}$/, 'Invalid Egyptian phone number']
                }
            },

        ],
        addresses: [
            {
                
                street: { type: String, required: true },
                buildingNumber: { type: String, required: true },
                flatNumber: { type: String, required: true },
                city: { type: String, required: true },
                governorate: { type: String, required: true },
                district: { type: String },
                postalCode: { type: String },
            }
        ],
        role: {
            type: String,
            enum: ['guest','user', 'admin'],
            default: 'user',
        },
    },
    { timestamps: true }
);

userSchema.pre('save', async function (next) {
    if (!this.isModified('password'))
        next();
    this.password = await bcrypt.hash(this.password, 12);
    next();
});

userSchema.methods.correctPassword = async function (inputPassword) {
    return await bcrypt.compare(inputPassword, this.password);
};

module.exports = mongoose.model('User', userSchema)
