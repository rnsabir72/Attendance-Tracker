import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddStudentPage({ onAdd }) {
  const [name, setName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [grNo, setGrNo] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const navigate = useNavigate();

  // Updated sectionsByClass with full names
  const sectionsByClass = {
    VI: ["A", "B"],
    VII: ["A", "B"],
    VIII: ["A", "B"],
    IX: ["A (Computer)", "B (Biology)", "C (Computer)"],
    X: ["A (General)", "B (Biology)", "C (Computer)"],
  };

  const getSections = (cls) => sectionsByClass[cls] || [];

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate Roll No and GR No to ensure they are numeric
    if (!/^\d+$/.test(rollNo) || !/^\d+$/.test(grNo)) {
      alert("Please enter valid numeric values for Roll No and GR No.");
      return; // Prevent form submission if validation fails
    }

    if (!name || !fatherName || !rollNo || !grNo || !selectedClass || !selectedSection) {
      alert("Please fill in all fields.");
      return;
    }

    // New student data
    const newStudent = {
      "Roll No": rollNo,
      "GR No": grNo,
      Name: name,
      "Father Name": fatherName,
      Class: selectedClass,
      Section: selectedSection, // Use the full section name (e.g., "IX A (Computer)")
      Status: "Present", // Default status is "Present"
    };

    // Call the onAdd function passed as a prop to add the student
    onAdd(newStudent);

    // Redirect back to the home page after adding the student
    navigate("/");
  };

  return (
    <div>
      <h1>Add New Student</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Roll No:</label>
          <input
            type="text"
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
            required
          />
        </div>
        <div>
          <label>GR No:</label>
          <input
            type="text"
            value={grNo}
            onChange={(e) => setGrNo(e.target.value)}
            required
          />
        </div>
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
          <label>Father Name:</label>
          <input
            type="text"
            value={fatherName}
            onChange={(e) => setFatherName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Class:</label>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            required
          >
            <option value="">Select Class</option>
            {Object.keys(sectionsByClass).map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        {selectedClass && (
          <div>
            <label>Section:</label>
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              required
            >
              <option value="">Select Section</option>
              {getSections(selectedClass).map((section) => (
                <option key={section} value={section}>
                  {section}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <button type="submit">Add Student</button>
        </div>
      </form>
    </div>
  );
}
