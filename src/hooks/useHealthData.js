import { useEffect, useState } from "react";

const STORAGE_KEY = "healthAndFitness";

function readStoredRecords() {
  try {
    const storedValue = localStorage.getItem(STORAGE_KEY);
    if (!storedValue) return [];

    const parsedValue = JSON.parse(storedValue);
    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch (error) {
    console.error("Unable to read health data from localStorage:", error);
    return [];
  }
}

function createRecordId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function useHealthData() {
  const [records, setRecords] = useState(readStoredRecords);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (error) {
      console.error("Unable to save health data to localStorage:", error);
    }
  }, [records]);

  const addRecord = (record) => {
    setRecords((currentRecords) => [
      ...currentRecords,
      { ...record, id: createRecordId() },
    ]);
  };

  const updateRecord = (id, updatedValues) => {
    setRecords((currentRecords) =>
      currentRecords.map((record) =>
        record.id === id ? { ...record, ...updatedValues, id } : record
      )
    );
  };

  const deleteRecord = (id) => {
    setRecords((currentRecords) =>
      currentRecords.filter((record) => record.id !== id)
    );
  };

  return { records, addRecord, updateRecord, deleteRecord };
}
