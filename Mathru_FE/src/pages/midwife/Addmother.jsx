import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MotherForm from "../../components/MotherForm";

const AddMother = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleAdd = async (data) => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/mothers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to add mother");
      }

      navigate("/midwife/mothers");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {error && <p className="text-red-500 text-center">{error}</p>}
      <MotherForm
        title="Add New Mother"
        onSubmit={handleAdd}
        loading={loading}
      />
    </>
  );
};

export default AddMother;
