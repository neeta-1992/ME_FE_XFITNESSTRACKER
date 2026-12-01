import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { getLastSevenDays } from "../utils/dateUtils";

export default function WeeklyHealthTrends({ records }) {

  const days = getLastSevenDays();

  // Filter records belonging to the last 7 calendar days
  const weeklyRecords = records.filter((record) =>
    days.some((day) => day.date === record.date)
  );

  // Hide chart if there is no data in the last 7 days
  if (weeklyRecords.length === 0) {
    return null;
  }

  // Prepare chart data
  const chartData = days.map((day) => {

    const matchingRecords = weeklyRecords.filter(
      (record) => record.date === day.date
    );

    return {
      date: day.date,
      day: day.label,

      intake: matchingRecords.reduce(
        (total, record) =>
          total + Number(record.calorieIntake || 0),
        0
      ),

      burned: matchingRecords.reduce(
        (total, record) =>
          total + Number(record.calorieBurned || 0),
        0
      ),
    };
  });

  return (
    <section className="chart-card weekly-card">

      <h2 className="section-heading">
        Weekly Health Trends
      </h2>

      <div className="chart-container">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={chartData}
            margin={{
              top: 12,
              right: 12,
              left: 0,
              bottom: 4,
            }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#555"
            />

            <XAxis
              dataKey="date"
              stroke="#d7d7d7"
            />

            <YAxis stroke="#d7d7d7" />

            <Tooltip
              contentStyle={{
                background: "#252525",
                border: "1px solid #666",
                borderRadius: 8,
              }}
              labelStyle={{ color: "#fff" }}
            />

            <Legend />

            <Bar
              dataKey="intake"
              name="Intake"
              fill="#a100ff"
              radius={[4, 4, 0, 0]}
            />

            <Bar
              dataKey="burned"
              name="Burned"
              fill="#ff9800"
              radius={[4, 4, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </section>
  );
}