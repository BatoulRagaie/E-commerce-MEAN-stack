const {
    addFAQ,
    getFAQs,
    getActiveFAQs,
    activateFAQ,
    deactivateFAQ,
    updateFAQ,
    deleteFAQ
 } = require('../controllers/faq.controller');
const { authenticate} = require('../middlewares/auth.middleware');
const { authorize} = require('../middlewares/role.middleware');

const express = require('express');
const router = express.Router();

router.post('/admin/add', authenticate, authorize('admin'), addFAQ);
router.get('/admin/activate/:faqId', authenticate, authorize('admin'), activateFAQ);
router.get('/admin/deactivate/:faqId', authenticate, authorize('admin'), deactivateFAQ);
router.put('/admin/update/:faqId', authenticate, authorize('admin'), updateFAQ);
router.delete('/admin/delete/:faqId', authenticate, authorize('admin'), deleteFAQ);
router.get('/admin', authenticate, authorize('admin'), getFAQs);
router.get('/',  getActiveFAQs);

module.exports = router;