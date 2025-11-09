import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

interface DifficultyPieChartProps {
  data: Array<{ name: string; value: number }>;
}

const PIE_COLORS = ["#8884d8", "#82ca9d", "#ffc658"];

export function DifficultyPieChart({ data }: DifficultyPieChartProps) {
  return (
    <div style={{ background: "white", padding: 12, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
      <h3 style={{ marginTop: 0 }}>Questions by Difficulty</h3>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label={(entry) => `${entry.name} (${entry.value})`}
            >
              {data.map((_, idx) => (
                <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}