const Category = require("../models/categoryModels");

// Get all categories
exports.getAllCategories = async (req, res) => {
  const categories = await Category.find();
  res.json({ categories });
};

// Get single category (for sidebar)
exports.getCategoryByName = async (req, res) => {
  const category = await Category.findOne({
    name: new RegExp(`^${req.params.name}$`, "i"),
  });

  res.json({ category });
};
