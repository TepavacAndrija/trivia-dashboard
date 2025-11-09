interface StatsCardProps {
  label: string;
  value: number | string;
}

export function StatsCard({ label, value }: StatsCardProps) {
  return (
    <div style={{ marginLeft: "auto" }}>
      <strong>{label}:</strong> {value}
    </div>
  );
}
