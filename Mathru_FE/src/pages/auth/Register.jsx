import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import signupImage from "../../assets/signup-baby.png";
import logo from "../../assets/mathru-logo.png";
import logoColored from "../../assets/mathru-colored.png";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "midwife",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed");
        setLoading(false);
        return;
      }

      setSuccess("Registration successful! Redirecting to login...");
      setTimeout(() => {
        navigate("/"); // redirect to login
      }, 1500);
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
              Create your account
            </h2>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Role Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Are you?
                </label>
                <div className="flex items-center gap-6">
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="role"
                      value="midwife"
                      checked={formData.role === "midwife"}
                      onChange={handleChange}
                      className="accent-primary focus:ring-primary"
                    />
                    <span>Midwife</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="role"
                      value="doctor"
                      checked={formData.role === "doctor"}
                      onChange={handleChange}
                      className="accent-primary focus:ring-primary"
                    />
                    <span>Doctor</span>
                  </label>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-primary rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-secondary"
                />
              </div>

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

              {/* Error / Success Messages */}
              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}
              {success && (
                <p className="text-green-600 text-sm text-center">{success}</p>
              )}

              {/* Sign Up Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-secondary text-white font-semibold py-2 rounded-md transition"
              >
                {loading ? "Registering..." : "Sign up"}
              </button>
            </form>

            {/* Login Link */}
            <p className="mt-8 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/"
                className="font-semibold text-black underline hover:text-primary"
              >
                Sign in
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
      <div className="hidden md:flex items-center justify-center h-screen">
        {/* Logo Positioned Top-Left */}
        <img
          src={logo}
          alt="Mathru Logo"
          className="absolute top-50% left-50%  h-25  z-10 "
        />

        <div className="w-full h-full overflow-hidden">
          <img
            src={signupImage}
            alt="Baby in hand"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Register;
