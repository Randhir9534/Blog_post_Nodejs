const Post = require('../models/Post');
class PostController {
 async create(req, res) {
    try {
      const post = await Post.create({ ...req.body, author: req.user.id });
      res.status(201).json({message:"Create post successfully",data:post});
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
 async update(req, res) {
    try {
      const id=req.params.id
      const {title,content,tags,likes}=req.body
      const post = await Post.findByIdAndUpdate(id, {author: req.user.id,title,content,tags,likes});
      if (!post) return res.status(404).json({ error: 'Post not found or unauthorized' });
      res.json({message:"post updated successfully"});
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
 async remove(req, res) {
    try {
      const id=req.params.id
      const deleted = await Post.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ error: 'Post not found or unauthorized' });
      res.json({ message: 'Post deleted' });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
 async topLiked(req, res) {
    try {
      const posts = await Post.aggregate([
        { $sort: { likes: -1 } },
        { $limit: 10 }
      ]);
      res.json(posts);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}
module.exports = new PostController();