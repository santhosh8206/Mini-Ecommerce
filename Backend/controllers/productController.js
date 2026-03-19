const ProductModel = require("../models/productModels")

//Get products API  - /api/v1/products
exports.getProducts = async (req, res) => {
  try {
    const {
      category,
      subcategory,
      brand,
      minPrice,
      maxPrice,
      minRating,
      sort,
      page = 1,
      limit = 20,
      keyword
    } = req.query;

    let query = {};

    // ✅ Filters
    if (keyword) {
        query.$or = [
            { name: { $regex: keyword, $options: "i" } },
            { brand: { $regex: keyword, $options: "i" } },
            { category: { $regex: keyword, $options: "i" } }
        ];
    }
    if (category) query.category = category;
    if (subcategory) query.subcategory = subcategory;
    if (brand) query.brand = brand;

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (minRating) {
      query.rating = { $gte: Number(minRating) };
    }

    // ✅ Sorting
    let sortOption = {};
    if (sort === "price-asc") sortOption.price = 1;
    if (sort === "price-desc") sortOption.price = -1;
    if (sort === "rating-desc") sortOption.rating = -1;

    const skip = (page - 1) * limit;

    const products = await ProductModel.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    const total = await ProductModel.countDocuments(query);

    res.json({ products, total });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



//Get products by category - /api/v1/products/:category
exports.getProductsByCategory = async (req, res, next) => {
  const products = await ProductModel.find({
    category: { $regex: new RegExp(`^${req.params.category}$`, 'i') }
  });
  res.json(products);
};

//Get single product API  - /api/v1/product/:id
exports.getSingleProduct = async (req, res, next) => {
  try {
    const product = await ProductModel.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

// Create Product - /api/v1/admin/product/new
exports.createProduct = async (req, res, next) => {
    try {
        const product = await ProductModel.create(req.body);
        res.status(201).json({
            success: true,
            product
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update Product - /api/v1/admin/product/:id
exports.updateProduct = async (req, res, next) => {
    try {
        let product = await ProductModel.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }
        product = await ProductModel.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
            useFindAndModify: false
        });
        res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Dashboard Analytics - /api/v1/admin/analytics
exports.getAnalytics = async (req, res, next) => {
    try {
        const productStats = await ProductModel.aggregate([
            {
                $group: {
                    _id: null,
                    totalProducts: { $sum: 1 },
                    totalStock: { $sum: "$stock" },
                    totalValue: { $sum: { $multiply: ["$price", "$stock"] } },
                    outOfStock: { $sum: { $cond: [{ $eq: ["$stock", 0] }, 1, 0] } }
                }
            }
        ]);

        const categories = await ProductModel.aggregate([
            { $group: { _id: "$category", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 10 }
        ]);

        const brands = await ProductModel.aggregate([
            { $group: { _id: "$brand", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 10 }
        ]);

        res.status(200).json({
            success: true,
            stats: productStats[0] || { totalProducts: 0, totalStock: 0, totalValue: 0, outOfStock: 0 },
            categories,
            brands
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete Product - /api/v1/admin/product/:id
exports.deleteProduct = async (req, res, next) => {
    try {
        const product = await ProductModel.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }
        await ProductModel.findByIdAndDelete(req.params.id);
        res.status(200).json({
            success: true,
            message: 'Product deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
