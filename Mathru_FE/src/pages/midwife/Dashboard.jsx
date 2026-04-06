import { useEffect, useState } from "react";
import avatar from "../../assets/avatar.png";
import Calendar from "react-calendar";

const Dashboard = () => {
  const [mothers, setMothers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    const fetchRecentMothers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/mothers", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to fetch mothers");
        setMothers(data.slice(-10).reverse());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentMothers();
  }, []);

  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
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
        setAppointments(data.slice(0, 5));
      } catch (err) {
        console.error(err.message);
      }
    };

    fetchAppointments();
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
      {/* Calendar */}
      <div className="bg-white rounded-xl shadow p-4">
        <Calendar
          onChange={setSelectedDate}
          value={selectedDate}
          className="react-calendar w-full p-5"
          tileClassName={({ date }) =>
            date.toDateString() === new Date().toDateString()
              ? "bg-primary text-white rounded-full"
              : ""
          }
        />
      </div>

      {/* Appointments + Chat - Mobile Responsive */}
      <div className="col-span-2 flex flex-col xl:flex-row gap-4">
        <div className="bg-white rounded-xl p-4 shadow flex-1">
          <h2 className="text-lg font-semibold mb-2">Appointments</h2>
          {appointments.length === 0 ? (
            <p className="text-sm text-gray-500">No appointments found.</p>
          ) : (
            <div className="space-y-4">
              {appointments.map((appt) => (
                <div
                  key={appt._id}
                  className="flex justify-between items-center p-2 rounded-md hover:bg-gray-50 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={avatar}
                      alt="Profile"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold">
                        {appt.mother?.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {appt?.reason || "—"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-primary text-sm">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-pink-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 6v6l4 2m4-2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>

                    <span>
                      {new Date(appt.date).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl p-4 shadow w-full xl:w-[350px] max-h-[400px] overflow-y-auto">
          <h2 className="text-lg font-semibold mb-4">Chats</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3 hover:bg-gray-100 p-2 rounded-md cursor-pointer">
              <img
                src={avatar}
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium">Mother: Nisansala</p>
                <p className="text-xs text-gray-500 truncate max-w-[200px]">
                  Thank you for your advice, I will take the vitamin...
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 hover:bg-gray-100 p-2 rounded-md cursor-pointer">
              <img
                src={avatar}
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium">Mother: Nisansala</p>
                <p className="text-xs text-gray-500 truncate max-w-[200px]">
                  Thank you for your advice, I will take the vitamin...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mothers Table */}
      <div className="col-span-3 bg-white rounded-xl p-4 shadow">
        <h2 className="text-lg font-semibold mb-4">Recent Mothers</h2>
        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : error ? (
          <p className="text-sm text-red-500">{error}</p>
        ) : mothers.length === 0 ? (
          <p className="text-sm text-gray-500">No mothers found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Age</th>
                  <th className="px-4 py-2">Address</th>
                  <th className="px-4 py-2">Blood Type</th>
                  <th className="px-4 py-2">Gravida</th>
                  <th className="px-4 py-2">Last Menstruation</th>
                  <th className="px-4 py-2">Expected Delivery</th>
                </tr>
              </thead>
              <tbody>
                {mothers.map((mother) => (
                  <tr
                    key={mother._id}
                    className="hover:bg-pink-50 transition-all cursor-pointer"
                    onClick={() =>
                      navigate(`/midwife/mothers/profile/${mother._id}`)
                    }
                  >
                    <td className="px-4 py-2">{mother.user.name}</td>
                    <td className="px-4 py-2">{mother.age || "-"}</td>
                    <td className="px-4 py-2">{mother.address || "-"}</td>
                    <td className="px-4 py-2">{mother.bloodType || "-"}</td>
                    <td className="px-4 py-2">{mother.gravida || "-"}</td>
                    <td className="px-4 py-2">
                      {mother.lastMenstruationDate
                        ? new Date(
                            mother.lastMenstruationDate
                          ).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="px-4 py-2">
                      {mother.expectedDeliveryDate
                        ? new Date(
                            mother.expectedDeliveryDate
                          ).toLocaleDateString()
                        : "-"}
                    </td>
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

export default Dashboard;
