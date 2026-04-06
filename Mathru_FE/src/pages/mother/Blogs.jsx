import { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
    <div className="p-4 sm:p-6 max-h-screen overflow-y-auto">
      <h1 className="text-2xl font-bold mb-6 text-center text-primary">
        Health & Pregnancy Blogs
      </h1>

      {loading ? (
        <p className="text-gray-500 text-sm text-center">Loading blogs...</p>
      ) : error ? (
        <p className="text-red-500 text-sm text-center">{error}</p>
      ) : blogs.length === 0 ? (
        <p className="text-sm text-gray-500 text-center">
          No blog posts available.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
            >
              <h2 className="text-lg font-bold text-pink-600 mb-2">
                {blog.title}
              </h2>
              <p className="text-gray-600 text-sm mb-4 line-clamp-4">
                {blog.body}
              </p>

              <div className="flex items-center justify-between text-xs text-gray-500 mt-auto">
                <div className="flex items-center gap-2">
                  <FaUserCircle className="text-pink-400 w-4 h-4" />
                  <span>{blog.postedBy?.name || "Unknown"}</span>
                  <span className="text-[10px] px-2 py-0.5 bg-gray-100 rounded-full">
                    {blog.postedBy?.role}
                  </span>
                </div>
                <span className="text-gray-400 text-[11px]">
                  {new Date(blog.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogList;
