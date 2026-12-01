import useHealthData from "../hooks/useHealthData";
import WeeklyHealthTrends from "./WeeklyHealthTrends";
export default function AddDataCard({ onAddClick, recordCount,records }) {
  console.log(records)
  return (
    <section className="add-data-card" aria-label="Add today's health data">
      <div className="add-data-inner">
        <h2>Update Today's Data</h2>
       
        <button className="button button-primary" type="button" onClick={onAddClick}>
          + Add data
        </button>
      </div>
      <div className="add-card-message">
        <WeeklyHealthTrends records={records} />
      </div>
    </section>
  );
}
