import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import avatar from "../../assets/avatar.png";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";
import HealthRecordForm from "./HealthRecordForm";

const MotherProfile = () => {
  const { id } = useParams();
  const [mother, setMother] = useState(null);
  const [healthRecords, setHealthRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));
  const isMother = user?.role === "mother";

  const [showForm, setShowForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchMotherAndRecords = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(`http://localhost:5000/api/mothers/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const motherData = await res.json();
        if (!res.ok)
          throw new Error(motherData.error || "Failed to load mother");
        setMother(motherData);

        const recRes = await fetch(
          `http://localhost:5000/api/records/mother/${motherData._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const recData = await recRes.json();
        if (!recRes.ok)
          throw new Error(recData.error || "Failed to fetch records");
        setHealthRecords(recData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMotherAndRecords();
  }, [id]);

  // Add new record
  const handleAddClick = () => {
    setEditingRecord(null);
    setShowForm(true);
  };

  // Save (create or update)
  const handleFormSubmit = async (formData) => {
    const token = localStorage.getItem("token");
    const url = editingRecord
      ? `http://localhost:5000/api/records/${editingRecord._id}`
      : `http://localhost:5000/api/records/${mother._id}`;

    const method = editingRecord ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    if (!res.ok) return alert(data.error || "Failed to save record");

    if (editingRecord) {
      setHealthRecords((prev) =>
        prev.map((rec) => (rec._id === data.record._id ? data.record : rec))
      );
    } else {
      setHealthRecords((prev) => [data.record, ...prev]);
    }

    setShowForm(false);
    setEditingRecord(null);
  };

  // Edit existing
  const handleEdit = (record) => {
    setEditingRecord(record);
    setShowForm(true);
  };

  // Delete
  const handleDelete = async (id) => {
    const confirm = window.confirm("Delete this record?");
    if (!confirm) return;

    const token = localStorage.getItem("token");
    const res = await fetch(`http://localhost:5000/api/records/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      setHealthRecords((prev) => prev.filter((rec) => rec._id !== id));
    } else {
      const errData = await res.json();
      alert(errData.error || "Failed to delete");
    }
  };

  const handleChat = () => {
    const motherUserId = mother?.user?._id;
    if (motherUserId) {
      navigate(`/midwife/chat/${motherUserId}`);
    } else {
      alert("Mother user not found.");
    }
  };

  if (loading) return <p className="p-6 text-sm text-gray-500">Loading...</p>;
  if (error) return <p className="p-6 text-sm text-red-500">{error}</p>;
  if (!mother) return null;

  return (
    <div className="p-6 space-y-6 bg-gray-100 min-h-screen overflow-x-hidden">
      {isMother && (
        <div className="bg-white rounded-xl shadow flex flex-col md:flex-row justify-between items-center px-6 py-4 gap-6">
          <div className="flex-1">
            <p className="text-sm text-gray-500">You are pregnant for</p>
            <h2 className="text-3xl font-bold text-pink-500">13 Weeks</h2>
            <p className="text-sm text-pink-600 font-medium mt-1">
              1st Trimester
            </p>
            <p className="text-sm text-gray-500">13 Weeks and 4 days</p>
            <p className="text-xs text-gray-400 mt-1">Due Date : 19 Oct 2025</p>
          </div>
          <div className="w-full md:w-1/3 h-32 rounded-xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1618379398645-4b2e1e0e272f?fit=crop&w=600&q=80"
              alt="Pregnancy"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      )}

      {user?.role === "midwife" && (
        <div className="bg-white rounded-xl shadow flex justify-between items-center px-6 py-4">
          <div>
            <p className="text-sm text-gray-500">Chat with Mother</p>
            <h2 className="text-xl font-bold text-pink-500">
              {mother.user?.name}
            </h2>
          </div>
          <button
            onClick={handleChat}
            className="bg-primary text-white text-sm px-4 py-2 rounded hover:bg-pink-600"
          >
            Chat
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-8 shadow flex items-start gap-6 min-h-[200px]">
          <img
            src={avatar}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover mt-2"
          />
          <div className="flex-1">
            <div className="space-y-2">
              <h2 className="text-xl font-bold">{mother.user?.name}</h2>
              <p className="text-sm text-gray-600">{mother.address || "—"}</p>
              <span className="inline-block bg-pink-200 text-pink-800 text-xs px-3 py-1 rounded-full font-medium tracking-wide">
                MO ID :{" "}
                <span className="text-black font-semibold">
                  #{mother._id.slice(-8)}
                </span>
              </span>
            </div>
            <div className="w-full border-t border-pink-200 my-3" />
            <div className="flex gap-8 text-sm text-gray-400">
              <span>
                Blood Group :{" "}
                <span className="text-black font-semibold">
                  {mother.bloodType || "-"}
                </span>
              </span>
              <span>
                Age :{" "}
                <span className="text-black font-semibold">
                  {mother.age ? `${mother.age} Years` : "-"}
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow">
          <h3 className="text-lg font-semibold mb-4">Mother Summary</h3>
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MdEmail className="text-primary w-5 h-5 mt-0.5" />
              <div>
                <p className="text-gray-400">Email Address</p>
                <p className="text-black font-medium">
                  {mother.user?.email || "-"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MdLocationOn className="text-primary w-5 h-5 mt-0.5" />
              <div>
                <p className="text-gray-400">Address</p>
                <p className="text-black font-medium">
                  {mother.address || "-"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MdPhone className="text-primary w-5 h-5 mt-0.5" />
              <div>
                <p className="text-gray-400">Phone Number</p>
                <p className="text-black font-medium">
                  {mother.phone || "+94 772225689"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clinic Records Table */}
      <div className="bg-white rounded-xl p-6 shadow">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm text-gray-700 font-semibold">
              Clinic Records
            </h3>
            <h2 className="text-lg font-bold">Mothers</h2>
          </div>
          <button
            onClick={handleAddClick}
            className="bg-primary text-white text-sm px-4 py-1.5 rounded hover:bg-pink-600"
          >
            Add +
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-primary text-white">
              <tr>
                <th className="px-4 py-2">Date of visit</th>
                <th className="px-4 py-2">POA</th>
                <th className="px-4 py-2">Pallor</th>
                <th className="px-4 py-2">Oedema</th>
                <th className="px-4 py-2">BP</th>
                <th className="px-4 py-2">Fundal height</th>
                <th className="px-4 py-2">Foetal lie</th>
                <th className="px-4 py-2">Presentation</th>
                <th className="px-4 py-2">FM/FHS</th>
                <th className="px-4 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {healthRecords.map((rec, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-2">
                    {new Date(rec.date).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-2">{rec.poa || "-"}</td>
                  <td className="px-4 py-2">{rec.pallor || "-"}</td>
                  <td className="px-4 py-2">{rec.oedema || "-"}</td>
                  <td className="px-4 py-2">{rec.bloodPressure || "-"}</td>
                  <td className="px-4 py-2">{rec.fundalHeight || "-"}</td>
                  <td className="px-4 py-2">{rec.foetalLie || "-"}</td>
                  <td className="px-4 py-2">{rec.presentation || "-"}</td>
                  <td className="px-4 py-2">{rec.fetalHeartRate || "-"}</td>
                  <td className="px-4 py-2 flex gap-2">
                    <button
                      onClick={() => handleEdit(rec)}
                      className="bg-primary text-white px-3 py-1 rounded text-xs"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelete(rec._id)}
                      className="border border-primary text-primary px-3 py-1 rounded text-xs hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-right mt-4">
          <button className="text-sm text-primary hover:underline">
            View All →
          </button>
        </div>
      </div>
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Overlay background */}
          <div
            className="absolute inset-0 bg-transparent bg-opacity-50 backdrop-blur-xs z-40"
            onClick={() => setShowForm(false)}
          />

          {/* Modal content */}
          <div className="relative z-50 bg-white p-6 rounded-lg shadow-xl w-full max-w-3xl">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl font-bold"
            >
              ×
            </button>
            <HealthRecordForm
              title={editingRecord ? "Update Record" : "Add Record"}
              initialData={editingRecord}
              onSubmit={handleFormSubmit}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MotherProfile;
