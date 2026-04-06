import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ConfirmDialog from "../../components/ConfirmDialog";

const MotherList = () => {
  const [mothers, setMothers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchMothers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/mothers", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load mothers");
        setMothers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMothers();
  }, []);

  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const handleDelete = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/mothers/${deleteId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed");

      setMothers((prev) => prev.filter((m) => m._id !== deleteId));
    } catch (err) {
      alert("Error deleting mother: " + err.message);
    } finally {
      setShowConfirm(false);
      setDeleteId(null);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Mothers</h2>
        <button
          onClick={() => navigate("/midwife/mothers/add")}
          className="bg-primary text-white px-4 py-1.5 rounded-md text-sm hover:bg-secondary transition"
        >
          + Add Mother
        </button>
      </div>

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
                <th className="px-4 py-2 text-center">Action</th>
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
                  <td className="px-4 py-2 flex justify-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/midwife/mothers/edit/${mother._id}`);
                      }}
                      className="bg-primary text-white px-3 py-1 rounded-full text-xs"
                    >
                      Update
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        confirmDelete(mother._id);
                      }}
                      className="border border-red-400 text-red-400 px-3 py-1 rounded-full text-xs hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showConfirm && (
        <ConfirmDialog
          message="Are you sure you want to delete this mother?"
          onConfirm={handleDelete}
          onCancel={() => {
            setShowConfirm(false);
            setDeleteId(null);
          }}
        />
      )}
    </div>
  );
};

export default MotherList;
