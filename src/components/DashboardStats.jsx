
function DashboardStats({ totalStudents }) {
  return (
    <div className="stats">
      <div className="stat-card">
        <h3>Total Students</h3>
        <h2>{totalStudents}</h2>
      </div>

      <div className="stat-card">
        <h3>Registered Students</h3>
        <h2>{totalStudents}</h2>
      </div>
    </div>
  );
}

export default DashboardStats;
