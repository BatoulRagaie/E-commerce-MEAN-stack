const Product = require('../models/product.model')

exports.addProduct = async (req, res) => {
    const { title, description, price, stock, targetAudience, category, subcategory, route, isActive, isPinned } = req.body;
    const imgURL = req.file ? req.file.filename : '';
    try {
        const product = await Product.create({
            title,
            description,
            price: Number(price),
            stock: Number(stock),
            targetAudience,
            category,
            subcategory,
            route,
            isActive: isActive === 'true',
            isPinned: isPinned === 'true',
            imgURL
        });
        res.status(201).json({ message: `Product created`, data: product });
    } catch (err) {
        res.status(500).json({ message: `Failed to create product`, error: err.message });

    }
}

//get all products
exports.getProducts = async (req, res) => {
    try {
        res.status(200).json(res.paginatedResult);
    } catch (err) {
        res.status(500).json({
            message: "Failed to retrieve products",
            error: err.message
        })
    }
}
exports.getActiveProducts = async (req, res) => {
    try {
        res.status(200).json(res.paginatedResult);
    } catch (err) {
        res.status(500).json({
            message: "Failed to retrieve products",
            error: err.message
        })
    }
}

//get product details
exports.getProductDetails = async (req, res) => {
    const productRoute = req.params.productRoute;
    try {
        const product = await Product.findOne({ route: productRoute });
        if (!product)
            return res.status(404).json({ message: "Product not found" });
        res.status(200).json({ message: "Product Details:", data: product });

    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve product", error: err.message });
    }
}
exports.getActiveProductDetails = async (req, res) => {
    const productRoute = req.params.productRoute;
    try {
        const product = await Product.findOne({ route: productRoute, isActive: true, isDeleted: false });
        if (!product)
            return res.status(404).json({ message: "Product not found" });
        res.status(200).json({ message: "Product Details:", data: product });

    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve product", error: err.message });
    }
}


exports.updateProduct = async (req, res) => {
    const { title, description, price, stock, targetAudience, category, subcategory, route } = req.body;
    const productRoute = req.params.productRoute;
    const oldProduct = await Product.findOne({ route: productRoute });
    const imgURL = req.file ? req.file.filename : oldProduct.imgURL;
    try {
        const product = await Product.findOneAndUpdate({ route: productRoute }, {
            title,
            description,
            price: Number(price),
            stock: Number(stock),
            targetAudience,
            category,
            subcategory,
            route,
            imgURL}, { new: true, runValidators: true }
        );
        res.status(200).json({ message: `Product updated`, data: product });
    } catch (err) {
        res.status(500).json({ message: `Failed to update product`, error: err.message });

    }
}

exports.softDeleteProduct = async (req, res) => {
    const productRoute = req.params.productRoute;
    try {
        const product = await Product.findOneAndUpdate({ route: productRoute, isDeleted: false }, { isDeleted: true }, { new: true });
        res.status(200).json({ message: `Product deleted`, data: product });

    } catch (err) {
        res.status(500).json({ message: `Failed to delete product`, error: err.message });

    }


}

exports.restoreProduct = async (req, res) => {
    const productRoute = req.params.productRoute;
    try {
        const product = await Product.findOneAndUpdate({ route: productRoute, isDeleted: true }, { isDeleted: false }, { new: true });
        res.status(200).json({ message: `Product restored`, data: product });

    } catch (err) {
        res.status(500).json({ message: `Failed to restore product`, error: err.message });

    }
}
exports.activateProduct = async (req, res) => {
    const productRoute = req.params.productRoute;
    try {
        const product = await Product.findOneAndUpdate({ route: productRoute, isActive: false }, { isActive: true }, { new: true });
        res.status(200).json({ message: `Product activated`, data: product });

    } catch (err) {
        res.status(500).json({ message: `Failed to activate product`, error: err.message });

    }


}

exports.deactivateProduct = async (req, res) => {
    const productRoute = req.params.productRoute;
    try {
        const product = await Product.findOneAndUpdate({ route: productRoute, isActive: true }, { isActive: false }, { new: true });
        res.status(200).json({ message: `Product deactivated`, data: product });

    } catch (err) {
        res.status(500).json({ message: `Failed to deactivate product`, error: err.message });

    }
}
exports.pinProduct = async (req, res) => {
    const productRoute = req.params.productRoute;
    try {
        const product = await Product.findOneAndUpdate({ route: productRoute, isPinned: false }, { isPinned: true }, { new: true });
        res.status(200).json({ message: `Product pinned`, data: product });

    } catch (err) {
        res.status(500).json({ message: `Failed to pin product`, error: err.message });

    }


}

exports.unpinProduct = async (req, res) => {
    const productRoute = req.params.productRoute;
    try {
        const product = await Product.findOneAndUpdate({ route: productRoute, isPinned: true }, { isPinned: false }, { new: true });
        res.status(200).json({ message: `Product unpinned`, data: product });

    } catch (err) {
        res.status(500).json({ message: `Failed to unpin product`, error: err.message });

    }
}

exports.getPinnedProducts = async (req, res) => {
    try {
        const pinnedProducts = await Product.find({ isActive: true, isDeleted: false, isPinned: true });
        res.status(200).json({ message: "Pinned products retrieved successfully ", data: pinnedProducts });

    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve pinned products", error: err.message });
    }

}

exports.getTargetAudience = async (req, res) => {
    try {
        const targetAudience = await Product.distinct('targetAudience');
        res.status(200).json({ message: "target audience retrieved successfully ", data: targetAudience });
    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve target audience", error: err.message });
    }
}
exports.getCategories = async (req, res) => {
    try {
        const targetAudience = req.params.targetAudience;
        const categories = await Product.distinct('category', { targetAudience });
        res.status(200).json({ message: "categories retrieved successfully ", data: categories });

    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve categories", error: err.message });
    }
}
exports.getSubcategories = async (req, res) => {
    try {
        const targetAudience = req.params.targetAudience;
        const category = req.params.category;
        const subcategories = await Product.distinct('subcategory', { targetAudience, category });
        res.status(200).json({ message: "subcategories retrieved successfully ", data: subcategories });

    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve subcategories", error: err.message });
    }

}


exports.searchProducts = async (req, res) => {
    try {
        const { search } = req.query;

        const products = await Product.find({
            $or: [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ]
        });

        res.status(200).json({
            message: 'Search results',
            data: products
        });
    } catch (err) {
        res.status(500).json({ message: 'Failed to search products', error: err.message });
    }
};


/* exports.getTargetAudience = async (req, res) => {
    try {
        const targetAudiences = await Product.distinct('targetAudience', { isDeleted: false, isActive: true });
 
        const data = await Promise.all(
            targetAudiences.map(async (audience) => {
                
                const products = await Product.find({ targetAudience: audience, isDeleted: false, isActive: true })
                    .select('imgURL')
                    .limit(6);
 
                return {
                    name: audience,
                    images: products.map(p => p.imgURL) 
                };
            })
        );
 
        res.status(200).json({ message: "target audience retrieved successfully", data });
    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve target audience", error: err.message });
    }
};
 
 
exports.getCategories = async (req, res) => {
    try {
        const targetAudience = req.params.targetAudience;
        const categories = await Product.distinct('category', { targetAudience, isDeleted: false, isActive: true });
 
        const data = await Promise.all(
            categories.map(async (category) => {
                const products = await Product.find({ targetAudience, category, isDeleted: false, isActive: true })
                    .select('imgURL')
                    .limit(6);
 
                return {
                    name: category,
                    images: products.map(p => p.imgURL)
                };
            })
        );
 
        res.status(200).json({ message: "categories retrieved successfully", data });
    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve categories", error: err.message });
    }
};
 
 
exports.getSubcategories = async (req, res) => {
    try {
        const { targetAudience, category } = req.params;
        const subcategories = await Product.distinct('subcategory', { targetAudience, category, isDeleted: false, isActive: true });
 
        const data = await Promise.all(
            subcategories.map(async (subcategory) => {
                
                const product = await Product.findOne({ targetAudience, category, subcategory, isDeleted: false, isActive: true })
                    .select('imgURL');
 
                return {
                    name: subcategory,
                    image: product?.imgURL || null
                };
            })
        );
 
        res.status(200).json({ message: "subcategories retrieved successfully", data });
    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve subcategories", error: err.message });
    }
};
} */