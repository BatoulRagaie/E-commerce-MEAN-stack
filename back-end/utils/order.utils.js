const Product = require('../models/product.model');

exports.rollbackStock = async (order) => {
    for (const item of order.products) {
        await Product.updateOne(
            { _id: item.productId },
            { $inc: { stock: item.quantity } }
        );
    }
}
