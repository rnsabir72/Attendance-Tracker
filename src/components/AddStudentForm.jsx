import React, { useState } from "react";

export default function AddStudentForm({
  onAdd,
  selectedClass,
  selectedSection,
}) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !selectedClass || !selectedSection) {
      alert("Please fill in all fields, including class and section.");
      return;
    }
    onAdd(name, selectedClass, selectedSection); // Pass selected class and section
    setName(""); // Clear the input field
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add New Student</h3>
      <div>
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <button type="submit">Add Student</button>
      </div>
    </form>
  );
}
