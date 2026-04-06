import { useEffect, useState } from "react";
import PieChartCard from "../../components/PieChartCard";

const AdminAnalysis = () => {
  const [data, setData] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchStats = async () => {
      const res = await fetch("http://localhost:5000/api/analysis/admin", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();
      setData(result);
    };
    fetchStats();
  }, []);

  if (!data) return <p className="p-6">Loading...</p>;

  const userStats = [
    { name: "Mothers", value: data.totalMothers },
    { name: "Midwives", value: data.totalMidwives },
    { name: "Doctors", value: data.totalDoctors },
    {
      name: "Other Users",
      value:
        data.totalUsers -
        (data.totalMothers + data.totalMidwives + data.totalDoctors),
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold mb-4">Admin Analysis</h2>
      <div className="flex flex-wrap gap-6">
        <PieChartCard title="User Roles" data={userStats} />
        <PieChartCard
          title="System Overview"
          data={[
            { name: "Total Blogs", value: data.totalBlogs },
            { name: "Appointments", value: data.totalAppointments },
          ]}
        />
      </div>
    </div>
  );
};

export default AdminAnalysis;
