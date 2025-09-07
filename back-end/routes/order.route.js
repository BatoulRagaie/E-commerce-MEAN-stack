const {
    placeOrder,
    getOrders,
    getOrderDetails,
    getUnseenOrders,
    getUserOrders,
    getUserOrderDetails,
    getUnseenStatus,
    changeOrderStatus,
    cancelOrder,
    markOrderAsSeen,
    markStatusAsSeen
 } = require('../controllers/order.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize} = require('../middlewares/role.middleware');
const paginate = require('../middlewares/pagination.middleware');
const {
    prepareOrderAdminFilter,
    prepareOrderUserFilter
} = require('../middlewares/prepare-filters.middleware');
const Order = require('../models/order.model');

const express = require('express');
const router = express.Router();

router.post('/placeOrder', authenticate, authorize('user' /*,'admin' */), placeOrder);

router.get('/admin/orders', authenticate, authorize('admin'),prepareOrderAdminFilter,paginate(Order,{ path: 'user', select: 'firstName lastName email' }), getOrders);
router.get('/admin/unseenOrders', authenticate, authorize('admin'), getUnseenOrders);
router.get('/admin/order/:orderNumber', authenticate, authorize('admin'), getOrderDetails);
router.put('/admin/changeStatus/:orderNumber', authenticate, authorize('admin'), changeOrderStatus);
router.get('/admin/markAsSeen/:orderNumber', authenticate, authorize('admin'), markOrderAsSeen);

router.get('/myOrders', authenticate, authorize('user'),prepareOrderUserFilter, getUserOrders);
router.get('/unseenOrderStatus', authenticate, authorize('user','admin'), getUnseenStatus);
router.put('/cancel/:orderNumber', authenticate, authorize('user'), cancelOrder);
router.get('/markAsSeen/:orderNumber', authenticate, authorize('user','admin'), markStatusAsSeen);
router.get('/:orderNumber', authenticate, authorize('user'), getUserOrderDetails);

module.exports = router;