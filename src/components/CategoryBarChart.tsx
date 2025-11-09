import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";

interface CategoryBarChartProps {
  data: Array<{ name: string; value: number }>;
}

export function CategoryBarChart({ data }: CategoryBarChartProps) {
  if (data.length === 0) {
    return <div>No data</div>;
  }

  return (
    <div style={{ background: "white", padding: 12, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
      <h3 style={{ marginTop: 0 }}>Questions by Category</h3>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 12 }} 
              interval={0} 
              angle={-30} 
              textAnchor="end" 
              height={60} 
            />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" name="Count" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}