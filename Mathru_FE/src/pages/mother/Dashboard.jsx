import { useEffect, useState } from "react";
import avatar from "../../assets/avatar.png";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";
import motherCover from "../../assets/mother-cover.png";
import { useNavigate } from "react-router-dom";

const MotherProfile = () => {
  const [mother, setMother] = useState(null);
  const [healthRecords, setHealthRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));
  const isMother = user?.role === "mother";

  const navigate = useNavigate();

  useEffect(() => {
    const fetchMotherAndRecords = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost:5000/api/mothers/me", {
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
  }, []);

  const getWeeksPregnant = () => {
    if (!mother?.lastPeriodDate) return null;
    const start = new Date(mother.lastPeriodDate);
    const now = new Date();
    return Math.floor((now - start) / (1000 * 60 * 60 * 24 * 7));
  };

  const getPregnancyInfo = () => {
    if (!mother?.lastMenstruationDate)
      return { weeks: null, days: null, trimester: null };

    const lmp = new Date(mother.lastMenstruationDate);
    const now = new Date();

    const diffInMs = now - lmp;
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(diffInDays / 7);
    const days = diffInDays % 7;

    let trimester = "-";
    if (weeks <= 13) trimester = "1st Trimester";
    else if (weeks <= 27) trimester = "2nd Trimester";
    else if (weeks <= 42) trimester = "3rd Trimester";

    return {
      weeks,
      days,
      trimester,
    };
  };

  if (loading) return <p className="p-6 text-sm text-gray-500">Loading...</p>;
  if (error) return <p className="p-6 text-sm text-red-500">{error}</p>;
  if (!mother) return null;

  return (
    <div className="space-y-6 bg-gray-100 min-h-screen p-4 sm:p-6">
      {/* Pregnancy Card */}
      {isMother && (
        <div className="bg-white rounded-2xl shadow px-6 py-6 min-h-[160px] relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4 pr-0 md:pr-[220px]">
            <div className="text-center md:text-left flex-1">
              <p className="text-sm text-gray-600 font-medium">
                You are pregnant for
              </p>
              <h2 className="text-4xl font-extrabold text-primary mb-2">
                {getPregnancyInfo().weeks ?? "-"} Weeks
              </h2>
            </div>
            <div className="text-center md:text-left flex-1">
              <p className="text-lg font-semibold text-primary">
                {getPregnancyInfo().trimester}
              </p>
              <p className="text-sm text-gray-800 font-medium">
                {getPregnancyInfo().weeks ?? "-"} Weeks and{" "}
                {getPregnancyInfo().days ?? "-"} days
              </p>

              <p className="text-sm text-gray-500">
                <span className="text-gray-400 font-medium">Due Date:</span>{" "}
                <span className="text-black">
                  {mother.expectedDeliveryDate
                    ? new Date(mother.expectedDeliveryDate).toLocaleDateString(
                        "en-GB",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }
                      )
                    : "-"}
                </span>
              </p>
            </div>
          </div>
          <div className="absolute top-0 right-0 h-full w-[200px] hidden md:block">
            <div className="relative h-full w-full">
              <img
                src={motherCover}
                alt="Pregnancy"
                className="object-cover h-full w-full rounded-r-2xl transform scale-x-[-1]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/20 to-transparent rounded-r-2xl" />
            </div>
          </div>
        </div>
      )}

      {/* Mother Card + Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Mother Card */}
        <div className="bg-white rounded-xl p-6 shadow flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
          <img
            src={avatar}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover"
          />
          <div className="flex-1 flex flex-col justify-between">
            <div className="space-y-2">
              <h2 className="text-xl font-bold">{mother.user?.name}</h2>
              <p className="text-sm text-gray-600 break-words">
                {mother.address || "—"}
              </p>
              <span className="inline-block bg-pink-200 text-pink-800 text-xs px-3 py-1 rounded-full font-medium tracking-wide">
                MO ID:{" "}
                <span className="text-black font-semibold">
                  #{mother._id.slice(-8)}
                </span>
              </span>

              {mother.midwife && (
                <button
                  onClick={() => navigate(`/midwife/chat/${mother.midwife}`)}
                  className="mt-3 inline-block bg-primary text-white text-xs font-medium px-4 py-1.5 rounded hover:bg-pink-600 transition"
                >
                  Chat with Midwife
                </button>
              )}
            </div>
            <div className="w-full border-t border-pink-200 my-3" />
            <div className="flex flex-wrap gap-6 text-sm text-gray-400">
              <span>
                Blood Group:{" "}
                <span className="text-black font-semibold">
                  {mother.bloodType || "-"}
                </span>
              </span>
              <span>
                Age:{" "}
                <span className="text-black font-semibold">
                  {mother.age ? `${mother.age} Years` : "-"}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="bg-white rounded-xl p-6 shadow">
          <h3 className="text-lg font-semibold mb-4">Mother Summary</h3>
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MdEmail className="text-primary w-5 h-5 mt-0.5" />
              <div>
                <p className="text-gray-400">Email Address</p>
                <p className="text-black font-medium break-words">
                  {mother.user?.email || "-"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MdLocationOn className="text-primary w-5 h-5 mt-0.5" />
              <div>
                <p className="text-gray-400">Address</p>
                <p className="text-black font-medium break-words">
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

      {/* Clinic Records */}
      <div className="bg-white rounded-xl p-4 sm:p-6 shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-sm sm:text-base text-gray-700 font-semibold">
            Clinic Records
          </h2>
        </div>
        <div className="overflow-x-auto w-full">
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
              </tr>
            </thead>
            <tbody>
              {healthRecords.map((rec, i) => (
                <tr key={i} className=" hover:bg-gray-50">
                  <td className="px-4 py-2">
                    {new Date(rec.date).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-2">-</td>
                  <td className="px-4 py-2">-</td>
                  <td className="px-4 py-2">-</td>
                  <td className="px-4 py-2">{rec.bloodPressure || "-"}</td>
                  <td className="px-4 py-2">-</td>
                  <td className="px-4 py-2">-</td>
                  <td className="px-4 py-2">-</td>
                  <td className="px-4 py-2">{rec.fetalHeartRate || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MotherProfile;
