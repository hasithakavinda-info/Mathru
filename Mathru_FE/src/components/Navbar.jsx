import { FaSearch } from "react-icons/fa";
import avatarImg from "../assets/avatar.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const userName = user?.name || "User";
  const role = user?.role;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    else if (hour < 17) return "Good Afternoon";
    else return "Good Evening";
  };

  const handleSearch = async () => {
    if (!query.trim()) return;

    let endpoint = "";
    switch (role) {
      case "admin":
        endpoint = "/api/search/users";
        break;
      case "mother":
        endpoint = "/api/search/mothers";
        break;
      case "midwife":
        endpoint = "/api/search/midwife";
        break;
      case "doctor":
        endpoint = "/api/search/doctor";
        break;
      default:
        return alert("Invalid role");
    }

    try {
      const res = await fetch(`http://localhost:5000${endpoint}?q=${query}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();

      // You can store it in state/context or navigate with query param
      console.log("Search Results:", data);
      // Example: navigate to a results page
      navigate(`/search-results?q=${query}`, { state: { results: data } });
    } catch (err) {
      console.error("Search failed", err);
    }
  };

  return (
    <div className="w-full bg-gray-100 p-4 flex items-center justify-between">
      {/* Search Bar */}
      <div className="flex items-center bg-white border border-primary rounded-full pl-2 pr-1 py-1 w-full max-w-md">
        <FaSearch className="text-primary mr-2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Here..."
          className="flex-grow bg-transparent outline-none text-sm text-gray-700"
        />
        <button
          onClick={handleSearch}
          className="bg-primary text-white text-sm font-semibold px-4 py-1.5 rounded-full ml-2"
        >
          Search
        </button>
      </div>

      {/* Right side greeting and avatar */}
      <div className="flex items-center gap-3 ml-4">
        <p className="text-sm font-semibold">
          {getGreeting()} <span className="text-primary">{userName}!</span>
        </p>
        <img
          src={avatarImg}
          alt="User avatar"
          className="w-10 h-10 rounded-full object-cover border border-pink-300"
        />
      </div>
    </div>
  );
};

export default Navbar;
