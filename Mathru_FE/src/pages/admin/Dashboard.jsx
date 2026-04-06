import { useEffect, useState } from "react";
import {
  MdPerson,
  MdEventNote,
  MdLibraryBooks,
  MdGroups,
  MdSupervisedUserCircle,
} from "react-icons/md";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/admin/stats", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load stats");

        setStats({
          totalUsers: data.totalUsers,
          totalAppointments: data.totalAppointments,
          blogPosts: data.blogPosts,
          totalMothers: data.totalMothers,
          totalDoctors: data.totalDoctors,
          totalMidwives: data.totalMidwives,
        });
        setRecentUsers(data.recentUsers || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <p className="p-6 text-sm text-gray-500">Loading...</p>;
  if (error) return <p className="p-6 text-sm text-red-500">{error}</p>;

  return (
    <div className="p-6 space-y-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>

      {/* Stat Cards in 2x3 Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatCard
          icon={<MdPerson className="text-primary text-xl" />}
          label="Total Users"
          value={stats.totalUsers}
        />
        <StatCard
          icon={<MdEventNote className="text-primary text-xl" />}
          label="Appointments"
          value={stats.totalAppointments}
        />
        <StatCard
          icon={<MdLibraryBooks className="text-primary text-xl" />}
          label="Blog Posts"
          value={stats.blogPosts}
        />
        <StatCard
          icon={<MdGroups className="text-primary text-xl" />}
          label="Mothers"
          value={stats.totalMothers}
        />
        <StatCard
          icon={<MdSupervisedUserCircle className="text-primary text-xl" />}
          label="Doctors"
          value={stats.totalDoctors}
        />
        <StatCard
          icon={<MdGroups className="text-primary text-xl" />}
          label="Midwives"
          value={stats.totalMidwives}
        />
      </div>

      {/* Recent Users */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Users</h2>
        {recentUsers.length === 0 ? (
          <p className="text-sm text-gray-500">No recent users found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Email</th>
                  <th className="px-4 py-2">Role</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map((user, i) => (
                  <tr key={i} className=" hover:bg-gray-50">
                    <td className="px-4 py-2">{user.name}</td>
                    <td className="px-4 py-2">{user.email}</td>
                    <td className="px-4 py-2 capitalize">{user.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// Reusable Stat Card
const StatCard = ({ icon, label, value }) => (
  <div className="bg-white rounded-2xl px-5 py-4 shadow flex flex-col gap-2 min-h-[100px] justify-between">
    <div className="flex items-center justify-between">
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      {icon}
    </div>
    <p className="text-2xl font-bold text-black">{value}</p>
  </div>
);

export default AdminDashboard;
