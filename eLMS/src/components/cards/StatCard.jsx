function StatCard({ title, value, color }) {
  return (
    <div className={`${color} p-4 rounded-lg text-white shadow`}>
      <h3 className="text-sm opacity-90">{title}</h3>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}

export default StatCard;
