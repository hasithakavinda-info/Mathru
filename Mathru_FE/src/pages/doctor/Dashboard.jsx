import { useEffect, useState } from "react";
import {
  MdCalendarToday,
  MdAccessTime,
  MdEventBusy,
  MdPerson,
  MdDateRange,
} from "react-icons/md";
import doctor from "../../assets/doctor.png";
import avatar from "../../assets/avatar.png";
import Calendar from "react-calendar";

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [todayAppointments, setTodayAppointments] = useState([]);
  const [cancelledAppointments, setCancelledAppointments] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const user = JSON.parse(localStorage.getItem("user"));
  const [currentTime, setCurrentTime] = useState(new Date());
  const [stats, setStats] = useState({
    total: 0,
    cancelled: 0,
    today: 0,
  });

  const [error, setError] = useState("");
  const role = user?.role;

  const [appointment, setAppointment] = useState(null);

  // useEffect(() => {
  //   const fetchAppointments = async () => {
  //     const sample = [
  //       {
  //         _id: 1,
  //         mother: { name: "Elina Perera", address: "Mirahawatte, Welimada." },
  //         time: "4:30 PM",
  //         status: "active",
  //       },
  //       {
  //         _id: 2,
  //         mother: { name: "Elina Perera", address: "Mirahawatte, Welimada." },
  //         time: "4:30 PM",
  //         status: "active",
  //       },
  //     ];
  //     setAppointments(sample);
  //     setTodayAppointments(sample);
  //     setCancelledAppointments([{ ...sample[0], status: "cancelled" }]);
  //   };

  //   fetchAppointments();
  // }, []);

  // update time every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          "http://localhost:5000/api/appointments/stats",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error("Error fetching stats:", err);
      }
    };

    fetchStats();
  }, []);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const token = localStorage.getItem("token");
        const endpoint =
          role === "doctor" ? "doctor" : role === "midwife" ? "midwife" : null;

        if (!endpoint) {
          setError("Unauthorized role");
          return;
        }

        const res = await fetch(
          `http://localhost:5000/api/appointments/${endpoint}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to fetch");

        setAppointments(data.slice(0, 5)); // show only recent 5
      } catch (err) {
        setError(err.message);
      }
    };

    fetchAppointments();
  }, [role]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const token = localStorage.getItem("token");

        const endpoint =
          role === "doctor" ? "doctor" : role === "midwife" ? "midwife" : null;

        if (!endpoint) {
          setError("Unauthorized");
          return;
        }

        const res = await fetch(
          `http://localhost:5000/api/appointments/${endpoint}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Fetch failed");

        // Filter future appointments
        const now = new Date();
        const upcoming = data
          .filter((a) => new Date(a.date) > now && a.status === "accepted")
          .sort((a, b) => new Date(a.date) - new Date(b.date));

        if (upcoming.length > 0) setAppointment(upcoming[0]);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchAppointments();
  }, [role]);

  return (
    <div className="p-6 space-y-6 bg-gray-100 max-h-screen">
      {/* Top Row: Welcome & Upcoming */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Welcome Card */}
        <div className="bg-white rounded-xl p-6 shadow flex items-center gap-6 col-span-2">
          <img
            src={doctor}
            alt="Doctor"
            className="w-20 h-20 rounded-full object-cover bg-gray-200"
          />
          <div className="flex-1">
            <h2 className="text-xl font-bold">
              Hello. {user?.role === "doctor" ? "Dr. " : ""}
              {user?.name || "User"}
            </h2>
            <p className="text-sm text-gray-600">Welcome Back</p>

            <div className="h-px bg-primary/10 my-2" />

            <div className="flex flex-wrap items-center text-xs text-primary gap-4">
              <div className="flex items-center gap-1">
                <MdCalendarToday className="text-sm" />
                <span>
                  {currentTime.toLocaleDateString("en-US", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <MdAccessTime className="text-sm" />
                <span>
                  {currentTime.toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Appointment */}
        <div className="bg-white rounded-xl p-6 shadow flex flex-col justify-center">
          <h3 className="text-sm font-semibold mb-3">Upcoming Appointment</h3>

          {error ? (
            <p className="text-sm text-red-500">{error}</p>
          ) : !appointment ? (
            <p className="text-sm text-gray-500">No upcoming appointment</p>
          ) : (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={avatar}
                  className="w-10 h-10 rounded-full object-cover"
                  alt="Mother"
                />
                <div>
                  <p className="text-sm font-medium">
                    {appointment.mother?.name || "Mother"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {appointment?.reason || "-"}
                  </p>
                </div>
              </div>
              <p className="text-sm font-medium text-primary">
                {new Date(appointment.date).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Today's Appointments */}
        <div className="bg-white rounded-2xl px-5 py-4 shadow flex flex-col gap-2 min-h-[150px] justify-between">
          <div className="flex items-center justify-between">
            <p className="text-md text-gray-500 font-light">
              <span>Today's</span>
              <br />
              <span>Appointments</span>
            </p>
            <MdDateRange className="text-primary text-5xl" />
          </div>
          <p className="text-4xl font-bold text-black p-4">{stats.today}</p>
        </div>

        {/* Cancelled Appointments */}
        <div className="bg-white rounded-2xl px-5 py-4 shadow flex flex-col gap-2 min-h-[150px] justify-between">
          <div className="flex items-center justify-between">
            <p className="text-md text-gray-500 font-light">
              <span>Cancelled</span>
              <br />
              <span>Appointments</span>
            </p>
            <MdEventBusy className="text-primary text-5xl" />
          </div>
          <p className="text-4xl font-bold text-black p-4">{stats.cancelled}</p>
        </div>

        {/* Placeholder Card: Total */}
        <div className="bg-white rounded-2xl px-5 py-4 shadow flex flex-col gap-2 min-h-[150px] justify-between">
          <div className="flex items-center justify-between">
            <p className="text-md text-gray-500 font-light">
              <span>Total</span>
              <br />
              <span>Appointments</span>
            </p>
            <MdDateRange className="text-primary text-5xl" />
          </div>
          <p className="text-4xl font-bold text-black p-4">{stats.total}</p>
        </div>

        {/* Placeholder Card */}
        <div className="bg-white rounded-2xl shadow min-h-[150px]" />
      </div>

      {/* Calendar + Appointments */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="text-lg font-semibold mb-4">Appointments</h3>
          {error ? (
            <p className="text-sm text-red-500">{error}</p>
          ) : appointments.length === 0 ? (
            <p className="text-sm text-gray-500">No appointments</p>
          ) : (
            <div className="space-y-4">
              {appointments.map((appt, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={avatar}
                      className="w-8 h-8 rounded-full object-cover"
                      alt="Mother"
                    />
                    <div>
                      <p className="text-sm font-medium">
                        {appt.mother?.name || "Mother"}
                      </p>
                      <p className="text-xs text-gray-400">
                        {appt?.reason || "-"}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-primary font-medium">
                    {new Date(appt.date).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
