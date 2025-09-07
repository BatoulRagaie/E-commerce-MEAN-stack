const Cart = require('../models/cart.model');
const Product = require('../models/product.model');
const { checkStock, validateCart, calculateTotalPrice, calculateTotalQuantity } = require('../utils/cart.utlis');

exports.getCart = async (req, res) => {
    try {

        const identifier = req.user?._id || req.cookies.guestId;
        const cart = await Cart.findOne({ owner: identifier }).populate('products.product');

        if (!cart) return res.status(404).json({ message: "Cart not found" });

        const { validItems, outOfStockItems, priceChangedItems, adjustedQuantityItems, totalPrice, totalQuantity } = await validateCart(cart);

        res.status(200).json({
            cart: validItems,
            totalPrice,
            totalQuantity,
            issues: {
                outOfStockItems,
                priceChangedItems,
                adjustedQuantityItems
            }
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve cart", error: err.message });
    }
};

exports.createCart = async (req, res) => {
    try{
        const identifier = req.user?._id || req.cookies.guestId;
        
    const cart = await Cart.create({ owner: identifier, products: [] });
    
    res.status(200).json({
                message: `Cart created successfully`
            });
    } catch (err) {
        res.status(500).json({ message: "Failed to create cart", error: err.message });
    }
}

exports.addToCart = async (req, res) => {
    try {

        const identifier = req.user?._id || req.cookies.guestId;

        let { productId, productQuantity } = req.body;

        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: "Product not found" });


        const cart = await Cart.findOne({ owner: identifier }).populate('products.product');

        const existing = cart.products.find(p => p.product._id.toString() === productId);
        console.log(existing);

        let newQuantity = existing ? existing.quantity + productQuantity : productQuantity;
        const { isOutOfStock, isLTStock, adjustedQuantity } = checkStock(product.stock, newQuantity);

        if (isOutOfStock) return res.status(400).json({ message: "Product is out of stock" });
        if (isLTStock) newQuantity = adjustedQuantity;

        if (!existing) {


            const cartItem = {
                product,
                quantity: newQuantity,
                lastSeenPrice: product.price,
                totalPrice: newQuantity * product.price
            }
            cart.products.push(cartItem);


        }
        else {
            existing.quantity = newQuantity;
            existing.lastSeenPrice = product.price;
            existing.totalPrice = newQuantity * product.price;

        }
        calculateTotalPrice(cart);
        calculateTotalQuantity(cart);

        await cart.save();

        if (isLTStock)
            res.status(200).json({
                message: `Only ${adjustedQuantity} items available in stock `,
                cart,
                issues: {
                    isLessThanStock: isLTStock
                }
            });
        else
            res.status(200).json({
                message: `Product added to cart`,
                cart
            });
    } catch (err) {
        res.status(500).json({ message: "Failed to add to cart", error: err.message });
    }

}

exports.incrementQuantity = async (req, res) => {
    try {

        const identifier = req.user?._id || req.cookies.guestId;
        const itemId = req.params.itemId;

        const cart = await Cart.findOne({ owner: identifier }).populate('products.product');
        console.log(cart)
        const cartItem = cart.products.find((item) => item._id.toString() === itemId);
        console.log(cartItem)
        const { isOutOfStock, isLTStock, isLteThree } = checkStock(cartItem.product.stock, cartItem.quantity + 1);

        if (isOutOfStock) {
            return res.status(200).json({
                message: 'out of stock',
                item: cartItem,
                issues: {
                    isOutOfStock
                }
            });

        }
        else {
            cartItem.quantity += 1;
            cartItem.totalPrice += cartItem.product.price;
            calculateTotalPrice(cart);
            calculateTotalQuantity(cart);

            await cart.save();

            return res.status(200).json({
                message: 'Quantity incremented',
                cart,
                issues: {
                    isLTStock,
                    isLteThree
                }
            });
        }


    } catch (err) {
        res.status(500).json({ message: "Failed to increment quantity", error: err.message });
    }
}

exports.decrementQuantity = async (req, res) => {
    try {
        const identifier = req.user?._id || req.cookies.guestId;
        const itemId = req.params.itemId;

        const cart = await Cart.findOne({ owner: identifier }).populate('products.product');
        const cartItem = cart.products.find((item) => item._id.toString() === itemId);
        if (cartItem.quantity > 0) {
            cartItem.quantity -= 1;
            cartItem.totalPrice -= cartItem.product.price;
            calculateTotalPrice(cart);
            calculateTotalQuantity(cart);

            await cart.save();

            return res.status(200).json({
                message: 'Quantity decremented',
                cart
            });
        }
        res.status(404).json({ message: "Product not found in cart" });

    } catch (err) {
        res.status(500).json({ message: "Failed to increment quantity", error: err.message });
    }
}

exports.deleteItemFromCart = async (req, res) => {
    try {
        const itemId = req.params.itemId;
        const identifier = req.user?._id || req.cookies.guestId;
        const cart = await Cart.findOne({ owner: identifier }).populate('products.product');
        if (!cart) return res.status(404).json({ message: "Cart not found" });

        const exists = cart.products.some(
            (item) => item._id.toString() === itemId
        );
        if (!exists) {
            return res.status(404).json({ message: "Product not found in cart" });
        }


        cart.products = cart.products.filter(
            (item) => item._id.toString() !== itemId
        );
        calculateTotalPrice(cart);
        calculateTotalQuantity(cart);

        await cart.save();

        res.status(200).json({
            message: 'Item deleted',
            cart: cart
        });

    } catch (err) {
        res.status(500).json({ message: "Failed to delete item", error: err.message });
    }

}

exports.clearCart = async (req, res) => {
    try {
        const identifier = req.user?._id || req.cookies.guestId;
        const cart = await Cart.findOne({ owner: identifier });
        if (!cart) return res.status(404).json({ message: "Cart not found" });


        cart.products = [];
        cart.totalPrice = 0;
        cart.totalQuantity = 0;

        await cart.save();

        res.status(200).json({
            message: "Cart cleared successfully",
            cart
        });
    } catch (error) {
        res.status(500).json({ message: "Error clearing cart", error: error.message });
    }
};

exports.checkout = async (req, res) => {
    try {
        const identifier = req.user?._id || req.cookies.guestId;
        const cart = await Cart.findOne({ owner: identifier }).populate('products.product');
        if (!cart) return res.status(404).json({ message: "Cart not found" });

        const { validItems, outOfStockItems, priceChangedItems, adjustedQuantityItems, totalPrice, totalQuantity } = await validateCart(cart);

        res.status(200).json({
            cart: validItems,
            totalPrice,
            totalQuantity,
            issues: {
                outOfStockItems,
                priceChangedItems,
                adjustedQuantityItems
            }
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to checkout cart", error: err.message });
    }
};

exports.mergeGuestCart = async (req, res) => {
    try {
        const userId = req.user._id;
        const guestId = req.cookies.guestId;

        const guestCart = await Cart.findOne({ owner: guestId });
        if (!guestCart) return res.status(404).json({ message: "Guest cart not found" });

        let userCart = await Cart.findOne({ owner: userId });
        if (!userCart) {
            userCart = await Cart.create({
                owner: userId,
                products: guestCart.products,
                totalPrice: guestCart.totalPrice,
                totalQuantity: guestCart.totalQuantity
            })

        } else {

            userCart.products = guestCart.products;
            userCart.totalPrice = guestCart.totalPrice;
            userCart.totalQuantity = guestCart.totalQuantity;
        }

        await userCart.save();
        await Cart.deleteOne({ owner: guestId });
        res.clearCookie("guestId");


        res.status(200).json({
            message: "cart merged successfully",
            cart: userCart
        })
    } catch (err) {
        res.status(500).json({ message: "Failed to merge cart", error: err.message });
    }
}

