import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { formatDisplayDate } from "../utils/dateUtils";

export default function HealthStatisticsItem({ record, onEdit, onDelete }) {
  return (
    <article className="statistic-item">
      <div className="statistic-main">
        <div className="statistic-date">{(record.date)}</div>
        <p className="statistic-description">{record.description}</p>
        <div className="statistic-values">
          <span className="intake-value">Calories Intake = {record.calorieIntake}</span>
          <span className="burned-value">Calories Burned = {record.calorieBurned}</span>
        </div>
      </div>
      <div className="statistic-actions">
        <button type="button" className="icon-button edit-button" onClick={() => onEdit(record)} aria-label="Edit record">
          <FiEdit2 />
        </button>
        <button type="button" className="icon-button delete-button" onClick={() => onDelete(record)} aria-label="Delete record">
          <FiTrash2 />
        </button>
      </div>
    </article>
  );
}
