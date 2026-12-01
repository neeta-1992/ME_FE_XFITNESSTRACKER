import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from "recharts";

const COLORS = ["#a100ff", "#ff9800"];

export default function OverallData({ records }) {
  const intakeTotal = records.reduce((total, record) => total + Number(record.calorieIntake || 0), 0);
  const burnedTotal = records.reduce((total, record) => total + Number(record.calorieBurned || 0), 0);
  const hasValues = intakeTotal + burnedTotal > 0;

  const data = [
    { name: "Intake", value: intakeTotal },
    { name: "Burned", value: burnedTotal },
  ];

  return (
    <section className="chart-card overall-card">
      <h2 className="section-heading">Overall Data</h2>
      {hasValues ? (
        <div className="chart-container pie-container">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                outerRadius="72%"
                innerRadius="42%"
                paddingAngle={3}
              >
                {data.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`${Number(value).toLocaleString()} kcal`, ""]}
                contentStyle={{ background: "#252525", border: "1px solid #666", borderRadius: 8 }}
              />
              <Legend verticalAlign="bottom" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="pie-empty-state">
          <div className="empty-donut" aria-hidden="true" />
          <p>No overall data available yet</p>
          <div className="chart-legend">
            <span><i className="legend-dot intake-dot" /> Intake</span>
            <span><i className="legend-dot burned-dot" /> Burned</span>
          </div>
        </div>
      )}
      <div className="overall-totals">
        <span>Intake: <strong>{intakeTotal.toLocaleString()} kcal</strong></span>
        <span>Burned: <strong>{burnedTotal.toLocaleString()} kcal</strong></span>
      </div>
    </section>
  );
}
