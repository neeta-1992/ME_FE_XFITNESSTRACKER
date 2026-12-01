import { useState } from "react";
import Header from "./components/Header";
import AddDataCard from "./components/AddDataCard";
import HealthDataForm from "./components/HealthDataForm";
import RecentHealthStatistics from "./components/RecentHealthStatistics";

import OverallData from "./components/OverallData";
import ConfirmDelete from "./components/ConfirmDelete";
import useHealthData from "./hooks/useHealthData";
import "./App.css";

export default function App() {
  const { records, addRecord, updateRecord, deleteRecord } = useHealthData();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [recordToDelete, setRecordToDelete] = useState(null);

  const openAddForm = () => {
    setEditingRecord(null);
    setIsFormOpen(true);
  };

  const openEditForm = (record) => {
    setEditingRecord(record);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingRecord(null);
  };

  const handleFormSubmit = (values) => {
    if (editingRecord) {
      updateRecord(editingRecord.id, values);
    } else {
      addRecord(values);
    }
    closeForm();
  };

  const confirmDelete = () => {
    if (recordToDelete) {
      deleteRecord(recordToDelete.id);
      setRecordToDelete(null);
    }
  };

  return (
    <main className="app-shell">
      <Header />

      <AddDataCard onAddClick={openAddForm} recordCount={records.length} records={records}/>

      <div className="dashboard-grid">
        <div className="dashboard-left">
          <RecentHealthStatistics
            records={records}
            onEdit={openEditForm}
            onDelete={setRecordToDelete}
          />
          
        </div>

        <div className="dashboard-right">
          <OverallData records={records} />
        </div>
      </div>

      <HealthDataForm
        isOpen={isFormOpen}
        editingRecord={editingRecord}
        onClose={closeForm}
        onSubmit={handleFormSubmit}
      />

      <ConfirmDelete
        record={recordToDelete}
        onCancel={() => setRecordToDelete(null)}
        onConfirm={confirmDelete}
      />
    </main>
  );
}
