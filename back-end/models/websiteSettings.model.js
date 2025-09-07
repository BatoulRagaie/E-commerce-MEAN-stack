const mongoose = require('mongoose');
const { encrypt, decrypt } = require("../utils/crypto.utils");

const websiteSettingsSchema = new mongoose.Schema(
  {
    siteName: {
      type: String,
      default: "My Store"
    },
    companyEmail: {
      email: { type: String, required: true },
      password: {
        type: String,
        required: true,
        set: (val) => encrypt(val),
        get: (val) => decrypt(val)
      },
      service: { type: String, required: true }
    },
    phone: String,
    address: String,
    logoUrl: String,
    coverUrl:{type:String, required:true},
    aboutUs: String,
    socialLinks: [
      {
        name: { type: String, required: true },
        url: { type: String, required: true }
      }
    ]
  },
  {
    timestamps: true,
    toJSON: { getters: true },
    toObject: { getters: true }
  }
);

module.exports = mongoose.model('WebsiteSettings', websiteSettingsSchema);
