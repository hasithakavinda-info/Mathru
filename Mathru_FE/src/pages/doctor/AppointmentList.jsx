import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const DoctorAppointmentList = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/appointments/doctor", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok)
        throw new Error(data.error || "Failed to fetch appointments");
      setAppointments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/appointments/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) throw new Error("Failed to update appointment");
      fetchAppointments(); // Refresh
    } catch (err) {
      alert(err.message);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Appointments</h2>
      </div>

      {loading ? (
        <p className="text-sm text-gray-500">Loading...</p>
      ) : error ? (
        <p className="text-sm text-red-500">{error}</p>
      ) : appointments.length === 0 ? (
        <p className="text-sm text-gray-500">No appointments found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-primary text-white">
              <tr>
                <th className="px-4 py-2">Mother</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Reason</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr
                  key={appt._id}
                  className="hover:bg-pink-50 transition-all cursor-pointer"
                >
                  <td className="px-4 py-2">{appt.mother?.name || "-"}</td>
                  <td className="px-4 py-2">{appt.mother?.email || "-"}</td>
                  <td className="px-4 py-2">
                    {new Date(appt.date).toLocaleString()}
                  </td>
                  <td className="px-4 py-2">{appt.reason}</td>
                  <td className="px-4 py-2 capitalize">{appt.status}</td>
                  <td className="px-4 py-2 flex justify-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateStatus(appt._id, "accepted");
                      }}
                      className="bg-primary text-white px-3 py-1 rounded-full text-xs"
                    >
                      Accept
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateStatus(appt._id, "rejected");
                      }}
                      className="border border-red-400 text-red-400 px-3 py-1 rounded-full text-xs hover:bg-red-50"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DoctorAppointmentList;
