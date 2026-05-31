const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

let posts = [];
let postId = 1;

router.get('/', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const start = (page - 1) * limit;
  res.status(200).json({
    data: posts.slice(start, start + limit),
    page, limit, total: posts.length,
  });
});

router.get('/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.status(200).json(post);
});

router.post('/', authMiddleware, (req, res) => {
  const { title, content } = req.body;
  if (!title || title.length > 200) return res.status(400).json({ error: 'Title is required and max 200 chars' });
  if (!content) return res.status(400).json({ error: 'Content is required' });

  const post = { id: postId++, title, content, author_id: req.userId, created_at: new Date(), updated_at: new Date() };
  posts.push(post);
  res.status(201).json(post);
});

router.put('/:id', authMiddleware, (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  if (post.author_id !== req.userId) return res.status(403).json({ error: 'Forbidden' });

  const { title, content } = req.body;
  if (title && title.length > 200) return res.status(400).json({ error: 'Title max 200 chars' });

  post.title = title || post.title;
  post.content = content || post.content;
  post.updated_at = new Date();
  res.status(200).json(post);
});

router.delete('/:id', authMiddleware, (req, res) => {
  const index = posts.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Post not found' });
  if (posts[index].author_id !== req.userId) return res.status(403).json({ error: 'Forbidden' });

  posts.splice(index, 1);
  res.status(204).send();
});

module.exports = router;