import { useEffect, useState } from "react";
import PieChartCard from "../../components/PieChartCard";
import LineChartCard from "../../components/LineChartCard";

const MidwifeAnalysis = () => {
  const [stats, setStats] = useState(null);
  const [monthlyStats, setMonthlyStats] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAll = async () => {
      try {
        // Fetch overall stats
        const statsRes = await fetch(
          "http://localhost:5000/api/analysis/midwife",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const statsData = await statsRes.json();
        setStats(statsData);

        // Fetch monthly appointment stats
        const monthlyRes = await fetch(
          "http://localhost:5000/api/analysis/midwife/getOverTime",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const monthlyData = await monthlyRes.json();

        // Convert month numbers to names for chart readability
        const monthNames = [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ];

        const formattedMonthly = monthlyData.map((entry) => ({
          name: monthNames[entry._id - 1],
          value: entry.count,
        }));

        setMonthlyStats(formattedMonthly);
      } catch (error) {
        console.error("Error fetching analysis data:", error);
      }
    };

    fetchAll();
  }, []);

  if (!stats) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold mb-4">Midwife Analysis</h2>
      <div className="flex flex-wrap gap-6">
        <PieChartCard
          title="Mother Status"
          data={[
            { name: "Assigned", value: stats.assignedMothers },
            { name: "Unassigned", value: 0 }, // Optional: adjust as needed
          ]}
        />
        <PieChartCard
          title="Appointment Types"
          data={[
            {
              name: "Upcoming Appointments",
              value: stats.upcomingAppointments,
            },
            { name: "Messages", value: stats.messages },
          ]}
        />
        <LineChartCard title="Appointments Over Time" data={monthlyStats} />
      </div>
    </div>
  );
};

export default MidwifeAnalysis;
