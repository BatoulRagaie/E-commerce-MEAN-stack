const {
    sendMessage,
    reply,
    markMessageAsRead,
    markReplyAsRead,
    getAllMessages,
    getUnreadMessages,
    getUserMessages,
    getUnreadReplies,
    getUserMessageDetails,
    getMessageDetails
} = require('../controllers/contact.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const paginate = require('../middlewares/pagination.middleware');
const {prepareContactAdminFilter, prepareContactUserFilter} = require('../middlewares/prepare-filters.middleware');
const Contact = require('../models/contact.model');
const express = require('express');
const router = express.Router();

router.post('/send', sendMessage);

router.post('/user/send', authenticate, authorize('user'), sendMessage);
router.get('/user/mymessages', authenticate, authorize('user'),prepareContactUserFilter, getUserMessages);
router.get('/user/message/:messageId', authenticate, authorize('user'), getUserMessageDetails);
router.get('/user/replies', authenticate, authorize('user'), getUnreadReplies);
router.get('/user/read/:messageId', authenticate, authorize('user'), markReplyAsRead);

router.post('/admin/reply/:messageId', authenticate, authorize('admin'), reply);
router.get('/admin/read/:messageId', authenticate, authorize('admin'), markMessageAsRead);
router.get('/admin/all', authenticate, authorize('admin'),prepareContactAdminFilter, paginate(Contact),getAllMessages);
router.get('/admin/unread', authenticate, authorize('admin'), getUnreadMessages);
router.get('/admin/message/:messageId', authenticate, authorize('admin'), getMessageDetails);

// router.get('/admin/unreplied', authenticate, authorize('admin'), getUnrepliedMessages);

module.exports = router;

