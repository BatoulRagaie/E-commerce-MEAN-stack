const {
    getCart,
    addToCart,
    incrementQuantity,
    decrementQuantity,
    deleteItemFromCart,
    clearCart,
    checkout,
    mergeGuestCart,
    createCart
} = require('../controllers/cart.controller');
const { optionalAuth } = require('../middlewares/auth.middleware');
const guestIdMiddleware  = require('../middlewares/guestId.middleware');

const express = require('express');
const router = express.Router();
router.use(optionalAuth,guestIdMiddleware);

router.post('/add', addToCart);
router.get('/increment/:itemId', incrementQuantity);
router.get('/decrement/:itemId', decrementQuantity);
router.delete('/delete/:itemId', deleteItemFromCart);
router.delete('/clear', clearCart);
router.get('/mycart', getCart);
router.get('/checkout', checkout);
router.get('/merge', mergeGuestCart);
router.get('/create', createCart);


module.exports = router;