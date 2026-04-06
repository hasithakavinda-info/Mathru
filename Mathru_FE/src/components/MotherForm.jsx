import { useState, useEffect } from "react";

const MotherForm = ({ onSubmit, initialData = {}, loading, title }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    address: "",
    bloodType: "",
    gravida: "",
    lastMenstruationDate: "",
    expectedDeliveryDate: "",
  });

  const [isGenerating, setIsGenerating] = useState(false);

  // Function to generate random password
  const generatePassword = () => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$";
    return Array.from({ length: 10 }, () =>
      chars.charAt(Math.floor(Math.random() * chars.length))
    ).join("");
  };

  // Initialize form
  useEffect(() => {
    if (initialData && initialData._id) {
      // Edit mode
      setFormData({
        name: initialData.name || "",
        email: initialData.email || "",
        age: initialData.age || "",
        address: initialData.address || "",
        bloodType: initialData.bloodType || "",
        gravida: initialData.gravida || "",
        lastMenstruationDate:
          initialData.lastMenstruationDate?.slice(0, 10) || "",
        expectedDeliveryDate:
          initialData.expectedDeliveryDate?.slice(0, 10) || "",
        password: "",
      });
    } else {
      // Add mode: don't auto-generate, keep empty
      setFormData((prev) => ({ ...prev, password: "" }));
    }
  }, [initialData?._id]); // <-- Depend only on ID

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "name") {
      const onlyLetters = value.replace(/[0-9]/g, "");
      setFormData((prev) => ({ ...prev, [name]: onlyLetters }));
    } else if (name === "lastMenstruationDate") {
      const lmpDate = new Date(value);
      if (!isNaN(lmpDate)) {
        const edd = new Date(lmpDate);
        edd.setDate(edd.getDate() + 280);
        setFormData((prev) => ({
          ...prev,
          [name]: value,
          expectedDeliveryDate: edd.toISOString().split("T")[0],
        }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Handle Generate Password (show temporary animation effect)
  const handleGeneratePassword = () => {
    setIsGenerating(true);
    const newPassword = generatePassword();
    setFormData((prev) => ({ ...prev, password: newPassword }));

    // Lock the password after 2 seconds
    setTimeout(() => {
      setIsGenerating(false);
    }, 2000);
  };

  // Copy password
  const copyPassword = () => {
    if (formData.password) {
      navigator.clipboard.writeText(formData.password);
      alert("Password copied to clipboard!");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-6 max-w-2xl mx-auto mt-6">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-4 py-2"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-4 py-2"
          />
        </div>

        {/* Password (Generate + Copy) */}
        {!initialData._id && (
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="flex gap-2 items-center">
              <input
                type="text"
                name="password"
                value={formData.password}
                readOnly
                placeholder="Click Generate"
                className={`w-full border border-gray-300 rounded-md px-4 py-2 ${
                  isGenerating ? "bg-yellow-100" : "bg-gray-100"
                }`}
              />
              <button
                type="button"
                onClick={handleGeneratePassword}
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
              >
                Generate
              </button>
              <button
                type="button"
                onClick={copyPassword}
                disabled={!formData.password}
                className={`px-4 py-2 rounded-md text-white ${
                  formData.password
                    ? "bg-primary hover:bg-secondary"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                Copy
              </button>
            </div>
          </div>
        )}

        {/* Age */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-4 py-2"
          />
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Address
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows="3"
            className="w-full border border-gray-300 rounded-md px-4 py-2"
          ></textarea>
        </div>

        {/* Blood Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Blood Type
          </label>
          <select
            name="bloodType"
            value={formData.bloodType}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-4 py-2"
          >
            <option value="">Select Blood Type</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
        </div>

        {/* Gravida */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Gravida
          </label>
          <input
            type="number"
            name="gravida"
            value={formData.gravida}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2"
          />
        </div>

        {/* Last Menstruation Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Last Menstruation Date
          </label>
          <input
            type="date"
            name="lastMenstruationDate"
            value={formData.lastMenstruationDate}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2"
          />
        </div>

        {/* Expected Delivery Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Expected Delivery Date
          </label>
          <input
            type="date"
            name="expectedDeliveryDate"
            value={formData.expectedDeliveryDate}
            readOnly
            className="w-full border border-gray-300 rounded-md px-4 py-2 bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="bg-primary text-white px-6 py-2 rounded-md hover:bg-secondary transition"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default MotherForm;
