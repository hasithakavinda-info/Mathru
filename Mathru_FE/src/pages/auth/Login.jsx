import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import loginImage from "../../assets/login-mother.png";

import logo from "../../assets/mathru-logo.png";
import logoColored from "../../assets/mathru-colored.png";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }

      // Store token and user in localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      //   navigate("/home");

      // Redirect based on role
      switch (data.user.role) {
        case "admin":
          navigate("/admin/dashboard");
          break;
        case "midwife":
          navigate("/midwife/dashboard");
          break;
        case "doctor":
          navigate("/doctor/dashboard");
          break;
        case "mother":
          navigate("/mother/dashboard");
          break;
        default:
          navigate("/");
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* Left Side - Form */}
      <div className="flex flex-col justify-between px-8 py-8 min-h-screen">
        <div className="flex items-center justify-center flex-1">
          <div className="max-w-md w-full">
            {/* Logo for mobile view */}
            <div className="md:hidden flex justify-center mb-15">
              <img src={logoColored} alt="Mathru Logo" className=" h-16" />
            </div>

            <h2 className="text-2xl font-bold mb-8 text-center">
              Welcome Back!
            </h2>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-primary rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-secondary"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  placeholder="At least 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full border border-primary rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-secondary"
                />
              </div>

              {/* Error Message */}
              {error && (
                <p className="text-sm text-red-500 text-center">{error}</p>
              )}

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-secondary text-white font-semibold py-2 rounded-md transition"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>

            {/* Sign Up Link */}
            <p className="mt-8 text-center text-sm text-gray-600">
              Are you a midwife or a doctor without an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-black underline hover:text-primary"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400">
          © 2025 All Right Reserved
        </p>
      </div>

      {/* Right Side - Image */}
      <div className="hidden md:flex items-center justify-center h-screen relative">
        <img
          src={logo}
          alt="Mathru Logo"
          className="absolute top-50% left-50%  h-25  z-10 md:block hidden"
        />

        {/* Background Image */}
        <div className="w-full h-full overflow-hidden">
          <img
            src={loginImage}
            alt="Mother holding baby"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
