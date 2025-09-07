const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema(
  {
    owner: { 
      type: String,
      required: true, 
      unique: true 
    },
    products: [
      {
        product: { 
          type: mongoose.Schema.Types.ObjectId, 
          ref: 'Product', 
          required: true 
        },
        quantity: { 
          type: Number, 
          required: true, 
          min: 1 
        },
        lastSeenPrice: { 
          type: Number, 
          required: true 
        },
        isPriceChanged: { 
          type: Boolean, 
          default: false 
        },
        totalPrice: {
          type: Number,
          default:0
        }
      }
    ],
    totalPrice: {
      type: Number,
      default:0
    },
    totalQuantity:{
      type: Number,
      default:0
    }
  },{ timestamps: true });

module.exports = mongoose.model('Cart', cartSchema);