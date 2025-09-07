const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    imgURL: { type: String, required: true },
    description: { type: String, maxlength: 500 },
    price: { type: Number, required: true, min: 0 },
    stock:{type: Number, required: true, min: 0},
    targetAudience: { type: String, required: true },      
    category: { type: String, required: true },      
    subcategory: { type: String , required: true},                   
    route: { type: String, required: true },
    isDeleted: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
     isPinned: { type: Boolean,default: false  }
  },
  { timestamps: true }
);


module.exports = mongoose.model('Product', productSchema);