import { useState, useEffect } from "react";

const HealthRecordForm = ({ onSubmit, initialData = {}, loading, title }) => {
  const [formData, setFormData] = useState({
    date: "",
    poa: "",
    pallor: "",
    oedema: "",
    bloodPressure: "",
    fundalHeight: "",
    foetalLie: "",
    presentation: "",
    fetalHeartRate: "",
    notes: "",
  });

  useEffect(() => {
    if (initialData && initialData._id) {
      setFormData({
        date: initialData.date?.slice(0, 10) || "",
        poa: initialData.poa || "",
        pallor: initialData.pallor || "",
        oedema: initialData.oedema || "",
        bloodPressure: initialData.bloodPressure || "",
        fundalHeight: initialData.fundalHeight || "",
        foetalLie: initialData.foetalLie || "",
        presentation: initialData.presentation || "",
        fetalHeartRate: initialData.fetalHeartRate || "",
        notes: initialData.notes || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-6 max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      <form
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        onSubmit={handleSubmit}
      >
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Date of Visit
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">POA</label>
          <input
            type="text"
            name="poa"
            value={formData.poa}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Pallor
          </label>
          <input
            type="text"
            name="pallor"
            value={formData.pallor}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Oedema
          </label>
          <input
            type="text"
            name="oedema"
            value={formData.oedema}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Blood Pressure
          </label>
          <input
            type="text"
            name="bloodPressure"
            value={formData.bloodPressure}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Fundal Height
          </label>
          <input
            type="text"
            name="fundalHeight"
            value={formData.fundalHeight}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Foetal Lie
          </label>
          <input
            type="text"
            name="foetalLie"
            value={formData.foetalLie}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Presentation
          </label>
          <input
            type="text"
            name="presentation"
            value={formData.presentation}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            FM / FHS
          </label>
          <input
            type="text"
            name="fetalHeartRate"
            value={formData.fetalHeartRate}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">
            Notes
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="3"
            className="w-full border rounded-md px-3 py-2"
          />
        </div>
        <div className="md:col-span-2 text-right">
          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-white px-6 py-2 rounded-md hover:bg-secondary transition"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default HealthRecordForm;
