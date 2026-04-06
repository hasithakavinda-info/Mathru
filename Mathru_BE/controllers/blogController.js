import Blog from "../models/Blog.js";
import User from "../models/User.js";

/**
 * Create a new blog (Admin only)
 * POST /api/blogs/
 */
export const createBlog = async (req, res) => {
  try {
    const { title, body } = req.body;
    const postedBy = req.user.id;

    const blog = await Blog.create({
      title,
      body,
      postedBy,
    });

    res.status(201).json({ message: "Blog post created", blog });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get all blogs (Public)
 * GET /api/blogs/
 */
export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .sort({ createdAt: -1 })
      .populate("postedBy", "name role");

    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get a single blog by ID
 * GET /api/blogs/:id
 */
export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate(
      "postedBy",
      "name role"
    );
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    res.json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Update a blog post (Admin only)
 * PUT /api/blogs/:id
 */
export const updateBlog = async (req, res) => {
  try {
    const { title, body } = req.body;
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    blog.title = title ?? blog.title;
    blog.body = body ?? blog.body;

    await blog.save();
    res.json({ message: "Blog updated", blog });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Delete a blog post (Admin only)
 * DELETE /api/blogs/:id
 */
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    await blog.deleteOne();
    res.json({ message: "Blog deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
