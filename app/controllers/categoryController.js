const Category = require('../models/Category');
class CategoryController {
 async addCategory(req, res) {
    try {
      const{name,description}=req.body
      const category = new Category({name,description});
      await category.save()
      res.status(201).json({message:"Category added" ,data:category});
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
 async listWithPosts(req, res) {
    try {
      const data = await Category.aggregate([
        {
          $lookup: {
            from: 'posts',
            localField: '_id',
            foreignField: 'category',
            as: 'posts'
          }
        },
        {
          $addFields: { totalPosts: { $size: '$posts' } }
        }
      ]);
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}
module.exports = new CategoryController();