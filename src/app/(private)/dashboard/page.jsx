export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* First row: 2 charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3"></div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2"></div>
      {/* Second row: 3 charts */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3"></div>

      {/* Last row: 4 charts */}
    </div>
  );
}
