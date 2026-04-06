import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import HealthRecordForm from "./HealthRecordForm";

const AddOrEditHealthRecord = () => {
  const { motherId, recordId } = useParams();
  const [initialData, setInitialData] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const isEdit = Boolean(recordId);

  useEffect(() => {
    if (isEdit) {
      const fetchRecord = async () => {
        const token = localStorage.getItem("token");
        const res = await fetch(
          `http://localhost:5000/api/records/${recordId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await res.json();
        if (res.ok) {
          setInitialData(data);
        } else {
          alert(data.error || "Failed to fetch record");
        }
      };

      fetchRecord();
    }
  }, [recordId]);

  const handleSubmit = async (formData) => {
    const token = localStorage.getItem("token");
    const url = isEdit
      ? `http://localhost:5000/api/records/${recordId}`
      : `http://localhost:5000/api/records/${motherId}`;
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    if (!res.ok) return alert(data.error || "Error saving record");

    navigate(`/midwife/mothers/profile/${motherId}`);
  };

  return (
    <HealthRecordForm
      title={isEdit ? "Update Record" : "Add New Record"}
      initialData={initialData}
      onSubmit={handleSubmit}
      loading={loading}
    />
  );
};

export default AddOrEditHealthRecord;
