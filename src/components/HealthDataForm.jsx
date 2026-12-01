import { useEffect, useState } from "react";
import { getLocalDateString } from "../utils/dateUtils";

const EMPTY_FORM = {
  date: getLocalDateString(),
  calorieIntake: "",
  calorieBurned: "",
  description: "",
};

export default function HealthDataForm({
  isOpen,
  editingRecord,
  onClose,
  onSubmit,
}) {
  const [formValues, setFormValues] = useState(EMPTY_FORM);

  useEffect(() => {
    if (editingRecord) {
      setFormValues({
        date: editingRecord.date || getLocalDateString(),
        calorieIntake: String(editingRecord.calorieIntake ?? ""),
        calorieBurned: String(editingRecord.calorieBurned ?? ""),
        description: editingRecord.description || "",
      });
    } else {
      setFormValues({ ...EMPTY_FORM, date: getLocalDateString() });
    }
  }, [editingRecord, isOpen]);

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      date: formValues.date,
      calorieIntake: Number(formValues.calorieIntake),
      calorieBurned: Number(formValues.calorieBurned),
      description: formValues.description.trim(),
    });
  };

  const isEditing = Boolean(editingRecord);

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        className="form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="health-form-title"
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close form">
          ×
        </button>

        <h2 id="health-form-title">
          {isEditing ? "Let's see what you want to change!" : "Update Today's Data"}
        </h2>
        <p className="modal-description">
          {isEditing ? "Update the details of your health record." : "Enter your daily calorie details below."}
        </p>

        <form onSubmit={handleSubmit} className="health-form">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            value={formValues.date}
            onChange={handleChange}
            required
          />

          <label htmlFor="calorieIntake">Calories Intake</label>
          <input
            id="calorieIntake"
            name="calorieIntake"
            type="number"
            min="0"
            step="1"
            placeholder="Enter Today's Calorie Intake"
            value={formValues.calorieIntake}
            onChange={handleChange}
            required
          />

          <label htmlFor="calorieBurned">Calories Burned</label>
          <input
            id="calorieBurned"
            name="calorieBurned"
            type="number"
            min="0"
            step="1"
            placeholder="Enter Today's Calorie Burned"
            value={formValues.calorieBurned}
            onChange={handleChange}
            required
          />

          <label htmlFor="description">Short Description</label>
          <input
            id="description"
            name="description"
            type="text"
            placeholder="Enter a short description"
            value={formValues.description}
            onChange={handleChange}
            maxLength="180"
            required
          />

          <div className="form-actions">
            <button className="button button-muted" type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="button button-primary" type="submit">
              Submit
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
