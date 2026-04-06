import { useEffect, useState } from "react";
import PieChartCard from "../../components/PieChartCard";

const MotherAnalysis = () => {
  const [data, setData] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchStats = async () => {
      const res = await fetch("http://localhost:5000/api/analysis/mother", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();
      setData(result);
    };
    fetchStats();
  }, []);

  if (!data) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold mb-4">My Health Analysis</h2>
      <div className="flex flex-wrap gap-6">
        <PieChartCard
          title="Appointments Overview"
          data={[
            { name: "Past", value: data.pastAppointments },
            { name: "Upcoming", value: data.upcomingAppointments },
          ]}
        />
        <PieChartCard
          title="Total Appointments"
          data={[{ name: "Total", value: data.totalAppointments }]}
        />
      </div>
    </div>
  );
};

export default MotherAnalysis;
