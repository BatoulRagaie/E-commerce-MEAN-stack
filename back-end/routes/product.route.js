const {
    addProduct,
    getProducts,
    getActiveProducts,
    getActiveProductDetails,
    getProductDetails,
    getTargetAudience,
    getCategories,
    getSubcategories,
    updateProduct,
    activateProduct,
    deactivateProduct,
    softDeleteProduct,
    restoreProduct,
    pinProduct,
    unpinProduct,
    getPinnedProducts,
    searchProducts
} = require('../controllers/product.controller')
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const { prepareProductFilterByQuery,prepareProductFilterByParams,prepareActiveProductsFilter } = require('../middlewares/prepare-filters.middleware');
const { upload } = require('../middlewares/upload.middleware');
const paginate = require('../middlewares/pagination.middleware');
const Product = require('../models/product.model');
const express = require('express');
const router = express.Router();

router.post('/', authenticate, authorize('admin'), upload.single('image'), addProduct);

router.put('/update/:productRoute', authenticate, authorize('admin'), upload.single('image'), updateProduct);

router.get('/activate/:productRoute', authenticate, authorize('admin'), activateProduct);
router.get('/deactivate/:productRoute', authenticate, authorize('admin'), deactivateProduct);

router.get('/pin/:productRoute', authenticate, authorize('admin'), pinProduct );
router.get('/unpin/:productRoute', authenticate, authorize('admin'), unpinProduct);

router.get('/softdelete/:productRoute', authenticate, authorize('admin'), softDeleteProduct);
router.get('/restore/:productRoute', authenticate, authorize('admin'), restoreProduct);

router.get('/targetAudience', getTargetAudience);
router.get('/:targetAudience/categories', getCategories);
router.get('/:targetAudience/:category/subcategories', getSubcategories);

router.get('/:targetAudience/:category/:subcategory', prepareActiveProductsFilter,prepareProductFilterByParams, paginate(Product), getProducts);

router.get('/search', searchProducts);
router.get('/pinnedProducts', getPinnedProducts);
router.get('/admin', authenticate, authorize('admin'), prepareProductFilterByQuery, paginate(Product), getProducts);

router.get('/admin/:productRoute',authenticate, authorize('admin'), getProductDetails);
router.get('/:productRoute', getActiveProductDetails);


router.get('/', prepareActiveProductsFilter,prepareProductFilterByQuery, paginate(Product), getActiveProducts);


module.exports = router;