import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MotherForm from "../../components/MotherForm";

const EditMother = () => {
  const { id } = useParams();
  const [motherData, setMotherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMother = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`http://localhost:5000/api/mothers/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setMotherData({
          _id: data._id,
          name: data.user?.name || "",
          email: data.user?.email || "",
          age: data.age || "",
          address: data.address || "",
          bloodType: data.bloodType || "",
          gravida: data.gravida || "",
          lastMenstruationDate: data.lastMenstruationDate
            ? data.lastMenstruationDate.slice(0, 10)
            : "",
          expectedDeliveryDate: data.expectedDeliveryDate
            ? data.expectedDeliveryDate.slice(0, 10)
            : "",
        });
      } catch (err) {
        console.error("Failed to load mother:", err.message);
      }
    };

    fetchMother();
  }, [id]);

  const handleUpdate = async (formData) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/mothers/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name,
          age: formData.age,
          address: formData.address,
          bloodType: formData.bloodType,
          gravida: formData.gravida,
          lastMenstruationDate: formData.lastMenstruationDate,
          expectedDeliveryDate: formData.expectedDeliveryDate,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Update failed");
      }

      navigate("/midwife/mothers");
    } catch (err) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return motherData ? (
    <MotherForm
      title="Update Mother"
      initialData={motherData}
      onSubmit={handleUpdate}
      loading={loading}
    />
  ) : (
    <p className="text-center text-sm text-gray-500">
      Loading mother details...
    </p>
  );
};

export default EditMother;
