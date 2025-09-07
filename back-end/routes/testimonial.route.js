const {
    addTestimonial,
    getAllTestimonials,
    getApprovedTestimonials,
    getUnReadTestimonials,
    getUserTestimonial,
    updateUserTestimonial,
    softdeleteUserTestimonial,
    deleteUserTestimonial,
    markTestimonialAsApproved,
    markTestimonialAsRead,
    markTestimonialAsUnApproved
} = require('../controllers/testimonial.controller');
const {authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');

const express = require('express');
const router = express.Router();

//user
router.post('/mytestimonial/add', authenticate, authorize('user'), addTestimonial);
router.put('/mytestimonial/update', authenticate, authorize('user'), updateUserTestimonial);
router.get('/mytestimonial/softDelete', authenticate, authorize('user'), softdeleteUserTestimonial);
router.get('/mytestimonial', authenticate, authorize('user'), getUserTestimonial);

//admin
router.get('/admin/all', authenticate, authorize('admin'), getAllTestimonials);
router.get('/admin/unread', authenticate, authorize('admin'), getUnReadTestimonials);
router.delete('/admin/delete/:testimonialId', authenticate, authorize('admin'), deleteUserTestimonial);
router.get('/admin/approve/:testimonialId', authenticate, authorize('admin'), markTestimonialAsApproved);
router.get('/admin/unapprove/:testimonialId', authenticate, authorize('admin'), markTestimonialAsUnApproved);
router.get('/admin/read/:testimonialId', authenticate, authorize('admin'), markTestimonialAsRead);

//all
router.get('/all', getApprovedTestimonials);

module.exports = router;