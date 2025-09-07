const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: Number,
      required: true,
      unique: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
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
        priceAtOrder: {
          type: Number,
          required: true,
          min: 0
        },
        totalPrice: {
          type: Number,
          default: 0
        }
      }
    ],
    totalPrice: {
      type: Number,
      required: true,
      min: 0
    },
    totalQuantity: {
      type: Number,
      required: true,
      min: 0
    },
    statusHistory: [
      {
        status: {
          type: String,
          required: true,
          default: 'pending',
          enum: ["pending", "preparing", "ready_for_shipping", "shipped", "delivered", "canceled_by_admin", "canceled_by_user","rejected"]

        },
        reason: { type: String },
        occurredAt: { type: Date, default: Date.now },
        recordedAt: { type: Date, default: Date.now },
        isActive: { type: Boolean, default: true },
        isSeen:{ type: Boolean, default: false }
      }
    ],
    address: {
      street: { type: String, required: true },
      buildingNumber: { type: String, required: true },
      flatNumber: { type: String, required: true },
      city: { type: String, required: true },
      governorate: { type: String, required: true },
      district: { type: String },
      postalCode: { type: String }
    },
    phone: {
      type: String,
      required: true,
      match: [/^01[0125][0-9]{8}$/, 'Invalid Egyptian phone number'],

    },
    notes: {
      type: String
    },
    isSeen: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
