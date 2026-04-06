import { useEffect, useState } from "react";
import { MdAccessTime, MdEvent, MdLocalHospital } from "react-icons/md";

const MotherAppointments = () => {
  const [form, setForm] = useState({ doctorId: "", date: "", reason: "" });
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isDateValid, setIsDateValid] = useState(true);

  const token = localStorage.getItem("token");

  // Fetch appointments and doctors
  useEffect(() => {
    const fetchAppointments = async () => {
      const res = await fetch("http://localhost:5000/api/appointments/mother", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setAppointments(data);
    };

    const fetchDoctors = async () => {
      const res = await fetch("http://localhost:5000/api/users/doctors", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setDoctors(data);
    };

    fetchAppointments();
    fetchDoctors();
  }, []);

  // Validate date whenever it changes
  const handleDateChange = (value) => {
    setForm({ ...form, date: value });

    const selectedDate = new Date(value);
    const now = new Date();

    if (selectedDate < now) {
      setIsDateValid(false);
    } else {
      setIsDateValid(true);
    }
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isDateValid) return; // Prevent submission if date is invalid

    setLoading(true);
    const res = await fetch("http://localhost:5000/api/appointments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      setAppointments((prev) => [data.appointment, ...prev]);
      setForm({ doctorId: "", date: "", reason: "" });
    }
    setLoading(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Suggestion */}
      <div className="bg-pink-100 border border-primary p-4 rounded-lg">
        <p className="text-sm text-yellow-700">
          🌼 It's a good time for your regular pregnancy checkup!
        </p>
      </div>

      {/* Appointment Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 shadow rounded-xl space-y-4"
      >
        <h2 className="text-lg font-semibold">Request Appointment</h2>
        <select
          className="w-full border p-2 rounded"
          value={form.doctorId}
          onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
          required
        >
          <option value="">Select Doctor</option>
          {doctors.map((doc) => (
            <option key={doc._id} value={doc._id}>
              Dr. {doc.name}
            </option>
          ))}
        </select>

        {/* Date Input with Red/Green Validation */}
        <input
          type="datetime-local"
          className={`w-full border p-2 rounded ${
            form.date
              ? isDateValid
                ? "border-green-500"
                : "border-red-500"
              : ""
          }`}
          value={form.date}
          onChange={(e) => handleDateChange(e.target.value)}
          required
        />
        {!isDateValid && (
          <p className="text-red-500 text-sm">Please select a future date.</p>
        )}

        <textarea
          className="w-full border p-2 rounded"
          placeholder="Reason"
          value={form.reason}
          onChange={(e) => setForm({ ...form, reason: e.target.value })}
          required
        />
        <button
          type="submit"
          className={`px-4 py-2 rounded text-white ${
            isDateValid
              ? "bg-primary hover:bg-secondary"
              : "bg-gray-400 cursor-not-allowed"
          }`}
          disabled={loading || !isDateValid}
        >
          {loading ? "Submitting..." : "Submit Appointment"}
        </button>
      </form>

      {/* Appointment List */}
      <div className="bg-white rounded-xl p-6 shadow">
        <h3 className="text-lg font-semibold mb-4">Your Appointments</h3>
        <div className="space-y-4">
          {appointments.map((appt, idx) => (
            <div key={idx} className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <MdLocalHospital className="text-primary" />
                <div>
                  <p className="text-sm font-medium">
                    {appt.doctor?.name || appt.midwife?.name}
                  </p>
                  <p className="text-xs text-gray-400">{appt.reason}</p>
                </div>
              </div>
              <div className="text-right text-sm text-primary">
                <p>
                  <MdEvent className="inline-block mr-1" />
                  {new Date(appt.date).toLocaleDateString()}
                </p>
                <p>
                  <MdAccessTime className="inline-block mr-1" />
                  {new Date(appt.date).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MotherAppointments;
