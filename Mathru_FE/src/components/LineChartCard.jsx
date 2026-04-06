import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const LineChartCard = ({ title, data }) => {
  return (
    <div className="bg-white rounded-xl p-4 shadow w-full max-w-2xl">
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" /> {/* 👈 Month name */}
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#f472b6" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartCard;
