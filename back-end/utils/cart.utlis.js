
const checkStock = (stock, quantity) => {
    let isOutOfStock = false, isLteThree = false, isLTStock = false, adjustedQuantity = 0;

    if (stock === 0) {
        isOutOfStock = true;
    } else if (stock <= 3) {
        isLteThree = true;
    }
    if (quantity > stock) {
        isLTStock = true;
        adjustedQuantity = stock;
    } else {
        adjustedQuantity = quantity;
    }

    return { isOutOfStock, isLteThree, isLTStock, adjustedQuantity };
};

const checkPriceChange = (cartItem) => {
    const isPriceChanged = cartItem.product.price !== cartItem.lastSeenPrice;
    return { isPriceChanged, currentPrice: cartItem.product.price };
};


const calculateTotalPrice = async (cart) => {
    cart.totalPrice = cart.products.reduce(
        (sum, p) => sum + p.quantity * p.lastSeenPrice,
        0
    );
    
}
const calculateTotalQuantity = async (cart) => {
    cart.totalQuantity = cart.products.reduce(
        (sum, p) => sum + p.quantity,
        0
    );
    
}

const validateCart = async (cart) => {

    let totalPrice = 0;
    let totalQuantity = 0;

    const validItems = [];
    const outOfStockItems = [];
    const priceChangedItems = [];
    const adjustedQuantityItems = [];


    for (const item of cart.products) {
        const { isOutOfStock, isLTStock, adjustedQuantity } = checkStock(item.product.stock, item.quantity);
        const { isPriceChanged, currentPrice } = checkPriceChange(item);

      
        if (isOutOfStock) {
            outOfStockItems.push(item)
                /* {
                productId: item.product._id,
                title: item.product.title,
                message: "Out of stock"
            }); */
            continue; 
        }

       
        if (isPriceChanged) {
            priceChangedItems.push(item)
                /* {
                productId: item.product._id,
                title: item.product.title,
                oldPrice: item.lastSeenPrice,
                newPrice: currentPrice,
                message: `Price updated to ${currentPrice}`
            }); */
            continue; 
        }

        
        if (isLTStock) {
            item.quantity = adjustedQuantity;
            adjustedQuantityItems.push(item)
               /*  {
                productId: item.product._id,
                title: item.product.title,
                quantityNeeded: item.quantity,
                adjustedQuantity: adjustedQuantity,
                message: `Only ${adjustedQuantity} items available`
            }); */
        }

        
        item.lastSeenPrice = item.product.price;
        item.totalPrice = item.lastSeenPrice * item.quantity;
        totalPrice += item.totalPrice;
        totalQuantity += item.quantity;
        validItems.push(item);
    }

    
    cart.products = validItems;
    cart.totalPrice = totalPrice;
    cart.totalQuantity=totalQuantity;
    await cart.save();

    return { validItems, outOfStockItems, priceChangedItems,adjustedQuantityItems, totalPrice ,totalQuantity};
};


module.exports = { checkStock, checkPriceChange, validateCart, calculateTotalPrice,calculateTotalQuantity };



/* const validateCart = async (cart) => {
    let totalPrice = 0;
    const validatedItems = [];
    const issues = [];

    for (const item of cart.products) {
        const { isOutOfStock, isLteThree, isLTStock, adjustedQuantity } = checkStock(item.productId.stock, item.quantity);
        const { isPriceChanged, currentPrice } = checkPriceChange(item);

        if (isOutOfStock) {
            issues.push({ productId: item.productId._id, message: "Out of stock", isOutOfStock: isOutOfStock, isLTStock: isLTStock, isLteThree: isLteThree, isPriceChanged: isPriceChanged });
            continue;
        }

        if (isLTStock) {
            item.quantity = adjustedQuantity;
            issues.push({ productId: item.productId._id, message: `Quantity adjusted to ${adjustedQuantity}`, isOutOfStock: isOutOfStock, isLTStock: isLTStock, isLteThree: isLteThree, isPriceChanged: isPriceChanged });
        }

        if (isPriceChanged) {
            item.lastSeenPrice = currentPrice;
            issues.push({ productId: item.productId._id, message: `Price updated to ${currentPrice}`, isOutOfStock: isOutOfStock, isLTStock: isLTStock, isLteThree: isLteThree, isPriceChanged: isPriceChanged });
        }

        item.totalPrice = item.lastSeenPrice * item.quantity;
        totalPrice += item.totalPrice;

        validatedItems.push(item);
    }

    cart.totalPrice = totalPrice;
    await cart.save();

    return { validatedItems, totalPrice, issues };
}; */