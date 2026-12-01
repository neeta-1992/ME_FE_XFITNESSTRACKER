import HealthStatisticsItem from "./HealthStatisticsItem";

export default function RecentHealthStatistics({ records, onEdit, onDelete }) {
  const sortedRecords = [...records].sort((a, b) => {
    if (a.date === b.date) return String(b.id).localeCompare(String(a.id));
    return b.date.localeCompare(a.date);
  });

  return (
    <section className="recent-section">
      <h2 className="section-heading">Recent Health Statistics</h2>

      {sortedRecords.length === 0 ? (
        <p className="empty-message">No Progress to show!</p>
      ) : (
        <div className="statistics-list">
          {sortedRecords.map((record) => (
            <HealthStatisticsItem
              key={record.id}
              record={record}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}
