import { useNavigate, NavLink } from "react-router-dom";
import {
  FaHome,
  FaUserFriends,
  FaStethoscope,
  FaChartLine,
  FaCalendarAlt,
  FaBook,
  FaSignOutAlt,
  FaComments,
  // IoMdBook,
} from "react-icons/fa";
import logo from "../assets/mathru-logo.png";
import { IoMdBook } from "react-icons/io";

const Sidebar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role;

  const navLinkClasses = ({ isActive }) =>
    `flex items-center gap-3 text-sm font-medium px-3 py-2 rounded transition ${
      isActive
        ? "text-primary font-semibold bg-white"
        : "text-white/80 hover:text-white"
    }`;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="h-screen w-16 md:w-64 bg-gradient-to-b from-primary to-secondary text-white flex flex-col justify-between px-2 md:px-6 py-8">
      {/* Top Section */}
      <div>
        {/* Logo */}
        <div className="flex items-center justify-center md:justify-start gap-2 mb-12">
          <img src={logo} alt="Mathru Logo" className="h-8" />
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-6 w-full text-white text-sm font-medium">
          {role === "midwife" && (
            <>
              <NavLink to="/midwife/dashboard" className={navLinkClasses}>
                <FaHome className="text-lg" />
                <span className="hidden md:inline">Dashboard</span>
              </NavLink>
              <NavLink to="/midwife/mothers" className={navLinkClasses}>
                <FaUserFriends className="text-lg" />
                <span className="hidden md:inline">Mothers</span>
              </NavLink>
              <NavLink to="/midwife/appointments" className={navLinkClasses}>
                <FaStethoscope className="text-lg" />
                <span className="hidden md:inline">Appointments</span>
              </NavLink>
              <NavLink to="/midwife/analysis" className={navLinkClasses}>
                <FaChartLine className="text-lg" />
                <span className="hidden md:inline">Analysis</span>
              </NavLink>
              <NavLink to="/midwife/blogs" className={navLinkClasses}>
                <IoMdBook className="text-lg" />
                <span className="hidden md:inline">Blogs</span>
              </NavLink>
              <NavLink to="/midwife/chats" className={navLinkClasses}>
                <FaComments className="text-lg" />
                <span className="hidden md:inline">Chat</span>
              </NavLink>
            </>
          )}

          {role === "mother" && (
            <>
              <NavLink to="/mother/dashboard" className={navLinkClasses}>
                <FaHome className="text-lg" />
                <span className="hidden md:inline">Dashboard</span>
              </NavLink>
              <NavLink to="/mother/appointments" className={navLinkClasses}>
                <FaCalendarAlt className="text-lg" />
                <span className="hidden md:inline">Appointments</span>
              </NavLink>
              <NavLink to="/mother/blogs" className={navLinkClasses}>
                <FaBook className="text-lg" />
                <span className="hidden md:inline">Health Blog</span>
              </NavLink>
              <NavLink to="/mother/analysis" className={navLinkClasses}>
                <FaChartLine className="text-lg" />
                <span className="hidden md:inline">Analysis</span>
              </NavLink>
            </>
          )}

          {role === "doctor" && (
            <>
              <NavLink to="/doctor/dashboard" className={navLinkClasses}>
                <FaHome className="text-lg" />
                <span className="hidden md:inline">Dashboard</span>
              </NavLink>
              <NavLink to="/doctor/appointments" className={navLinkClasses}>
                <FaStethoscope className="text-lg" />
                <span className="hidden md:inline">Appointments</span>
              </NavLink>
              <NavLink to="/doctor/mothers" className={navLinkClasses}>
                <FaUserFriends className="text-lg" />
                <span className="hidden md:inline">Mothers</span>
              </NavLink>
              <NavLink to="/doctor/analysis" className={navLinkClasses}>
                <FaChartLine className="text-lg" />
                <span className="hidden md:inline">Analysis</span>
              </NavLink>
            </>
          )}

          {role === "admin" && (
            <>
              <NavLink to="/admin/dashboard" className={navLinkClasses}>
                <FaHome className="text-lg" />
                <span className="hidden md:inline">Dashboard</span>
              </NavLink>
              <NavLink to="/admin/blog-mangement" className={navLinkClasses}>
                <FaBook className="text-lg" />
                <span className="hidden md:inline">Blog Manager</span>
              </NavLink>
            </>
          )}
        </nav>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 text-white/80 hover:text-white px-3 py-2 text-sm font-medium"
      >
        <FaSignOutAlt className="text-lg" />
        <span className="hidden md:inline">Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;
