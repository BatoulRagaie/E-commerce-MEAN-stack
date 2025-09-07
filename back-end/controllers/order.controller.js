const Order = require('../models/order.model');
const Product = require('../models/product.model');
const Cart = require('../models/cart.model');
const Counter = require("../models/orderCounter.model");
const { validateCart } = require('../utils/cart.utlis');
const { rollbackStock } = require('../utils/order.utils');

async function getNextSequence(name) {
    const counter = await Counter.findOneAndUpdate(
        { name },
        { $inc: { seq: 1 } },
        { new: true, upsert: true }
    );
    return counter.seq;
}

exports.placeOrder = async (req, res) => {
    try {
        const user = req.user._id;
        const { address, phone, notes } = req.body;
        console.log("address: ",address);
        console.log("phone: ",phone);

        const cart = await Cart.findOne({ owner: user }).populate("products.product");
        if (!cart) return res.status(404).json({ message: "Cart not found" });


        const { validItems, outOfStockItems, priceChangedItems, adjustedQuantityItems, totalPrice,totalQuantity } = await validateCart(cart);

        if (outOfStockItems.length > 0) {
            return res.status(400).json({
                message: "Some products are out of stock",
                issues: { outOfStockItems }
            });
        }

        if (priceChangedItems.length > 0) {
            return res.status(400).json({
                message: "Some products prices have changed",
                issues: { priceChangedItems }
            });
        }
        if (adjustedQuantityItems.length > 0) {
            return res.status(400).json({
                message: "Some products have stock less than you need",
                issues: { adjustedQuantityItems }
            });
        }

        if (validItems.length === 0) {
            return res.status(400).json({
                message: "No valid products left to place an order",
                issues: { validItems }
            });
        }

        const orderNumber = await getNextSequence("orderNumber");
       
        const products = validItems.map(item => ({
            product: item.product._id,
            quantity: item.quantity,
            priceAtOrder: item.lastSeenPrice,
            totalPrice: item.totalPrice
        }));


        const statusHistory = [];
        statusHistory.push({
            status: 'pending',
            reason: '',
            occurredAt: Date.now(),
            recordedAt: Date.now(),
            isActive: true,
            isSeen: false
        });

        for (const item of validItems) {
            const product = await Product.findById(item.product._id);
            product.stock -= item.quantity;
            await product.save();
        }

  
        const order = await Order.create({
            orderNumber,
            user,
            products,
            totalPrice,
            totalQuantity,
            statusHistory,
            address,
            phone,
            notes
        });
        

        cart.products = [];
        cart.totalPrice = 0;
        await cart.save();

        res.status(201).json({
            message: "Order placed successfully",
            data: order,
        });

    } catch (err) {
        res.status(500).json({
            message: "Failed to place order",
            error: err.message
        });
    }
}

exports.getOrders = async (req, res) => {
    try {
        res.status(200).json(res.paginatedResult);
    } catch (err) {
        res.status(500).json({
            message: "Failed to retrieve orders",
            error: err.message
        });
    }
}

exports.getOrderDetails = async (req, res) => {
    try {
        const orderNumber = Number(req.params.orderNumber);

        const order = await Order.findOne({ orderNumber })
            .populate("products.product")
            .populate("user");

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.status(200).json({
            message: "order details retrieved successfully",
            data: order
        })

    } catch (err) {
        res.status(500).json({
            message: "Failed to retrieve order details",
            error: err.message
        });
    }
}

exports.getUnseenOrders = async (req, res) => {

    try {
        const orders = await Order.find({ isSeen: false });
        res.status(200).json({
            message: "unseen orders retrieved successfully",
            data: orders
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to retrieved unseen orders", error: err.message });
    }
}

exports.markOrderAsSeen = async (req, res) => {
    try {
        const orderNumber = parseInt(req.params.orderNumber);
        const order = await Order.findOneAndUpdate({ orderNumber }, { isSeen: true }, { new: true });
        res.status(200).json({
            message: "orders marked as seen successfully",
            data: order
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to mark  orders as seen", error: err.message });
    }
}

exports.changeOrderStatus = async (req, res) => {
    try {
        const orderNumber = parseInt(req.params.orderNumber);
        const { status, reason = null, occurredAt } = req.body;


        let order = await Order.findOne({ orderNumber });
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        order.statusHistory.forEach(s => {
            if (s.isActive) s.isActive = false;
        });

        order.statusHistory.push({
            status,
            reason,
            occurredAt,
            isActive: true
        });

        await order.save();
        if (status === 'canceled_by_admin' || status === 'rejected')
            await rollbackStock(order);

        res.status(200).json({
            message: "order status changed successfully",
            data: order
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to change order status", error: err.message });
    }
}

exports.getUserOrders = async (req, res) => {
    try {
        const filter = req.filter;

        const orders = await Order.find(filter).sort({ createdAt: -1 });
        res.status(200).json({
            message: "user orders retrieved successfully",
            data: orders
        });
    } catch (err) {
        res.status(500).json({
            message: "Failed to retrieved user orders",
            error: err.message
        });
    }
}

exports.getUserOrderDetails = async (req, res) => {
    try {
        const orderNumber = Number(req.params.orderNumber);
        const user = req.user._id;


        const order = await Order.findOne({ orderNumber, user }).populate("products.product");

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.status(200).json({
            message: "order details retrieved successfully",
            data: order
        })

    } catch (err) {
        res.status(500).json({
            message: "Failed to retrieve order details",
            error: err.message
        });
    }
}

exports.getUnseenStatus = async (req, res) => {
  try {
    const role = req.user.role;
    const userId = req.user._id;

    const query = {
      "statusHistory": {
        $elemMatch: {
          isActive: true,
          isSeen: false,
        }
      }
    };

    
    if (role !== 'admin') {
      query.user = userId;
    }

    const orders = await Order.find(query);

    res.status(200).json({
      message: "unseen statuses retrieved successfully",
      data: orders
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to retrieve unseen statuses",
      error: err.message
    });
  }
};


exports.markStatusAsSeen = async (req, res) => {
  try {
    const userId = req.user._id;
    const role = req.user.role;
    const orderNumber = parseInt(req.params.orderNumber);

 
    const query = role === 'admin' 
      ? { orderNumber, "statusHistory.isActive": true } 
      : { orderNumber, user: userId, "statusHistory.isActive": true };

    const order = await Order.findOneAndUpdate(
      query,
      { $set: { "statusHistory.$.isSeen": true } },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found or no active status" });
    }

    res.status(200).json({
      message: "order status marked as seen successfully",
      data: order
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to mark status as seen",
      error: err.message
    });
  }
};



exports.cancelOrder = async (req, res) => {
    try {
        const user = req.user._id;
         const orderNumber = parseInt(req.params.orderNumber);

        const  cancelationReason  = req.body;

        let order = await Order.findOne({ orderNumber, user });
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }


        const activeStatus = order.statusHistory.find(s => s.isActive);

        const allowedStatuses = ["pending", "preparing", "ready_for_shipping"];
        if (!activeStatus || !allowedStatuses.includes(activeStatus.status)) {
            return res.status(400).json({
                message: "This order can't be canceled",
                status: activeStatus ? activeStatus.status : "unknown"
            });
        }

        order.statusHistory.forEach(s => {
            if (s.isActive) s.isActive = false;
        });


        order.statusHistory.push({
            status: "canceled_by_user",
            reason: cancelationReason,
            occurredAt: Date.now(),
            recordedAt: Date.now(),
            isActive: true,
            isSeen: false
        });

        await order.save();
        await rollbackStock(order);

        res.status(200).json({
            message: "Order canceled successfully",
            data: order
        });
    } catch (err) {
        res.status(500).json({
            message: "Failed to cancel order",
            error: err.message
        });
    }
};


/* exports.placeOrder = async (req, res) => {
    const user = req.user._id;
    const { address, phone, notes } = req.body;
    const products = [];
    let totalPrice = 0;
    try {
        const cart = await Cart.findOne({user});
        for (const item of cart.products) {
            const product = await Product.findById(item.productId);
            products.push(
                {
                    productId: item.productId,
                    quantity: item.quantity,
                    priceAtOrder: product.price,
                    totalPrice: item.quantity * product.price
                }
            );
            totalPrice += item.quantity * product.price;
            product.stock -= item.quantity;
            await product.save();
        };
        const order = await Order.create({ user, products, totalPrice, address, phone, notes });
        res.status(201).json({ message: "Order placed successfully", data: order });
    } catch (err) {
        res.status(500).json({ message: "Failed to place order", error: err.message });
    }
} */


/* exports.getUnseenStatus = async (req, res) => {
    try {

        const orders = await Order.find({ status: 'canceled by admin', 'cancelation.isSeen': false });
        res.status(200).json({ message: "unseen canceled orders retrieved successfully", data: orders });
    } catch (err) {
        res.status(500).json({ message: "Failed to retrieved unseen canceled orders", error: err.message });
    }
}

exports.markStatusAsSeen = async (req, res) => {
    try {
        const user = req.user._id;
        const orderId = req.params.id;
        const order = await Order.findOneAndUpdate({ _id: orderId, user }, { 'cancelation.isSeen': true }, { new: true });
        res.status(200).json({ message: "canceled orders marked as seen successfully", data: order });
    } catch (err) {
        res.status(500).json({ message: "Failed to mark canceled orders as seen", error: err.message });
    }
}
 */