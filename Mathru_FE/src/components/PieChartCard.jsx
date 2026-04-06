import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#FF6384", "#36A2EB", "#FFCE56", "#8BC34A"];

const PieChartCard = ({ data, title }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow w-full md:w-[300px]">
      <h3 className="font-semibold text-lg mb-4">{title}</h3>
      <PieChart width={250} height={200}>
        <Pie
          dataKey="value"
          isAnimationActive={true}
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={60}
          label
        >
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default PieChartCard;
