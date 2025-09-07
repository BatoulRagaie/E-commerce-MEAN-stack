const {
    getSettings,
    addSettings,
    updateSettings,
    addSocialLink,
    deleteSocialLink
} = require('../controllers/websiteSettings.controller');
const { authenticate} = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const { upload } = require('../middlewares/upload.middleware');

const express = require('express');
const router = express.Router();

router.get('/',getSettings);
router.post('/admin/add',authenticate,authorize('admin'),upload.fields([
    { name: 'logo', maxCount: 1 },
    { name: 'cover', maxCount: 1 }
  ]),addSettings);
router.put('/admin/update',authenticate,authorize('admin'),upload.fields([
    { name: 'logo', maxCount: 1 },
    { name: 'cover', maxCount: 1 }
  ]),updateSettings);
router.delete('/admin/socialLink/delete/:socialLink',authenticate,authorize('admin'),deleteSocialLink);
router.post('/admin/socialLink/add',authenticate,authorize('admin'),addSocialLink);
//router.delete('/admin/delete', authenticate, authorize('admin'), deleteSettings);

module.exports = router;