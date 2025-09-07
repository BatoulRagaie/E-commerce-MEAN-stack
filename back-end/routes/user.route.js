const {
    getUserProfile,
    createUser,
    updateUserName,
    addNewPhone,
    addNewAddress,
    updateUserPhones,
    updateUserAddresses,
    deleteUserPhone,
    deleteUserAddress,
    updateUserPassword
} = require('../controllers/user.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const {login}=require('../controllers/login.controller')
const express = require('express');
const router = express.Router();

router.post('/admin/register', createUser('admin'));
router.post('/register', createUser('user'));
router.post('/login', login);
router.get('/profile', authenticate, authorize('user','admin'), getUserProfile);
router.put('/profile/name', authenticate, authorize('user','admin'), updateUserName);
router.put('/profile/password', authenticate, authorize('user','admin'), updateUserPassword);
router.post('/profile/phone/add', authenticate, authorize('user'), addNewPhone);
router.post('/profile/address/add', authenticate, authorize('user'), addNewAddress);
router.put('/profile/phone/:phoneId', authenticate, authorize('user'), updateUserPhones);
router.put('/profile/address/:addressId', authenticate, authorize('user'), updateUserAddresses);
router.delete('/profile/phone/:phoneId', authenticate, authorize('user'), deleteUserPhone);
router.delete('/profile/address/:addressId', authenticate, authorize('user'), deleteUserAddress);

module.exports = router;