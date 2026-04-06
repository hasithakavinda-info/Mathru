import { useEffect, useState } from "react";

const MidwifeAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        "http://localhost:5000/api/appointments/midwife",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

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

      if (!res.ok) throw new Error("Failed to update status");

      await fetchAppointments(); // Refresh the list
    } catch (err) {
      alert(err.message);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div className="bg-white rounded-xl p-6 shadow">
      <h2 className="text-xl font-semibold mb-4">Midwife Appointments</h2>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        <table className="w-full text-sm">
          <thead className="bg-primary text-white">
            <tr>
              <th className="px-4 py-2">Mother</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Date</th>
              <th className="px-4 py-2">Reason</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr key={appt._id} className=" hover:bg-gray-50">
                <td className="px-4 py-2">{appt.mother?.name}</td>
                <td className="px-4 py-2">{appt.mother?.email}</td>
                <td className="px-4 py-2">
                  {new Date(appt.date).toLocaleDateString()}
                </td>
                <td className="px-4 py-2">{appt.reason}</td>
                <td className="px-4 py-2 capitalize">{appt.status}</td>
                <td className="px-4 py-2 flex gap-2 justify-center">
                  <button
                    onClick={() => updateStatus(appt._id, "accepted")}
                    className="bg-primary text-white px-3 py-1 rounded-full text-xs"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => updateStatus(appt._id, "rejected")}
                    className="border border-red-400 text-red-400 px-3 py-1 rounded-full text-xs hover:bg-red-50"
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MidwifeAppointments;
