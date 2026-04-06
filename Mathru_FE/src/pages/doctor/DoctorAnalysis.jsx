import { useEffect, useState } from "react";
import PieChartCard from "../../components/PieChartCard";

const DoctorAnalysis = () => {
  const [data, setData] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchStats = async () => {
      const res = await fetch("http://localhost:5000/api/analysis/doctor", {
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
      <h2 className="text-2xl font-bold mb-4">Doctor Analysis</h2>
      <div className="flex flex-wrap gap-6">
        <PieChartCard
          title="Patients"
          data={[{ name: "Total Mothers", value: data.mothers }]}
        />
        <PieChartCard
          title="Appointment Count"
          data={[{ name: "Appointments", value: data.appointments }]}
        />
      </div>
    </div>
  );
};

export default DoctorAnalysis;
