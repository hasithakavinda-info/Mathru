import React, { useEffect, useState } from "react";
import { MdAddCircle } from "react-icons/md";
import { useNavigate } from "react-router-dom";

function BlogManager() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/blogs");
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load blogs");
        setBlogs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="space-y-6">
      {/* Blog Post CTA */}
      <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-1">
            Blog Post Management
          </h2>
          <p className="text-sm text-gray-500">
            Manage or publish new blog posts
          </p>
        </div>
        <button
          onClick={() => navigate("/admin/blogs/add")}
          className="flex items-center gap-2 bg-primary text-white text-sm px-4 py-2 rounded hover:bg-pink-600 transition"
        >
          <MdAddCircle className="text-lg" />
          Create Blog Post
        </button>
      </div>

      {/* Blog Post List */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-md font-semibold mb-4">Existing Blog Posts</h3>

        {loading ? (
          <p className="text-sm text-gray-500">Loading blogs...</p>
        ) : error ? (
          <p className="text-sm text-red-500">{error}</p>
        ) : blogs.length === 0 ? (
          <p className="text-sm text-gray-500">No blog posts found.</p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {blogs.map((blog) => (
              <li key={blog._id} className="py-4">
                <h4 className="text-lg font-bold text-gray-800">
                  {blog.title}
                </h4>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {blog.body}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Posted by {blog.postedBy?.name} ({blog.postedBy?.role}) ·{" "}
                  {new Date(blog.createdAt).toLocaleDateString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default BlogManager;
