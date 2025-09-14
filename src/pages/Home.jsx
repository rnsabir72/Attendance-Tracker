import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import "../styles.css"; // Import CSS

export default function Home({ students, setStudents }) {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSection, setSelectedSection] = useState("");

  const sectionsByClass = {
    VI: ["A", "B"],
    VII: ["A", "B"],
    VIII: ["A", "B"],
    IX: ["A (Computer)", "B (Biology)", "C (Computer)"],
    X: ["A (General)", "B (Biology)", "C (Computer)"],
  };

  // Handle class change
  const handleClassChange = (e) => {
    setSelectedClass(e.target.value);
    setSelectedSection("");
  };

  // Handle section change
  const handleSectionChange = (e) => {
    setSelectedSection(e.target.value);
  };

  // Load students from localStorage on mount
  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(savedStudents);
  }, []);

  // Filter students by class and section
  const filteredStudents = students.filter((student) => {
    const classMatches = selectedClass ? student.Class === selectedClass : true;
    const sectionMatches = selectedSection
      ? student.Section === selectedSection
      : true;
    return classMatches && sectionMatches;
  });

  // Assign roll numbers dynamically
  const assignRollNumbers = (filteredStudents) => {
    return filteredStudents.map((student, index) => ({
      ...student,
      "Roll No": index + 1,
    }));
  };

  // Toggle student status
  const toggleStatus = (grNo) => {
    const updated = students.map((student) =>
      student["GR No"] === grNo
        ? {
            ...student,
            Status: student.Status === "Present" ? "Absent" : "Present",
          }
        : student
    );
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  // Delete student
  const deleteStudent = (grNo) => {
    const updated = students.filter((student) => student["GR No"] !== grNo);
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  // 👉 Helper: Only return section letter (before space/parenthesis)
  const getSectionLetter = (section) => {
    return section.split(" ")[0]; // "A (Computer)" → "A"
  };

  // 👉 Export to Excel
  // 👉 Export to Excel
const exportToExcel = () => {
  const date = new Date().toISOString().split("T")[0];
  const sectionLetter = getSectionLetter(selectedSection); // Only A/B/C

  const data = assignRollNumbers(filteredStudents).map((student) => ({
    "Roll No": student["Roll No"],
    "GR No": student["GR No"],
    Name: student["Name"],
    "Father Name": student["Father Name"],
    Class: student["Class"],
    Section: getSectionLetter(student["Section"]), // Only letter
    Status: student["Status"],
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

  XLSX.writeFile(
    workbook,
    `Students_${selectedClass}_${sectionLetter}_${date}.xlsx`
  );
};

// 👉 Export to JSON
const exportToJSON = () => {
  const date = new Date().toISOString().split("T")[0];
  const sectionLetter = getSectionLetter(selectedSection); // Only A/B/C

  const data = assignRollNumbers(filteredStudents).map((student) => ({
    "Roll No": student["Roll No"],
    "GR No": student["GR No"],
    Name: student["Name"],
    "Father Name": student["Father Name"],
    Class: student["Class"],
    Section: getSectionLetter(student["Section"]), // Only letter
    Status: student["Status"],
  }));

  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `Students_${selectedClass}_${sectionLetter}_${date}.json`;
  link.click();
};


  return (
    <div>
      <h1>📋 Attendance Page</h1>

      {/* Class and Section Selection */}
      <div style={{ marginBottom: "20px" }}>
        <label>
          Class:{" "}
          <select value={selectedClass} onChange={handleClassChange}>
            <option value="">Select Class</option>
            {["VI", "VII", "VIII", "IX", "X"].map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </label>

        {selectedClass && (
          <label style={{ marginLeft: "20px" }}>
            Section:{" "}
            <select value={selectedSection} onChange={handleSectionChange}>
              <option value="">Select Section</option>
              {sectionsByClass[selectedClass].map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {/* Student Table */}
      {selectedClass && selectedSection && (
        <>
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>GR No</th>
                <th>Name</th>
                <th>Father Name</th>
                <th>Class</th>
                <th>Section</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {assignRollNumbers(filteredStudents).map((student) => (
                <tr key={student["GR No"]}>
                  <td>{student["Roll No"]}</td>
                  <td>{student["GR No"]}</td>
                  <td>{student["Name"]}</td>
                  <td>{student["Father Name"]}</td>
                  <td>{student["Class"]}</td>
                  <td>{getSectionLetter(student["Section"])}</td>{" "}
                  {/* Show only letter */}
                  <td
                    className={
                      student["Status"] === "Present" ? "present" : "absent"
                    }
                  >
                    {student["Status"]}
                  </td>
                  <td>
                    <button
                      className={
                        student["Status"] === "Present"
                          ? "mark-absent"
                          : "mark-present"
                      }
                      onClick={() => toggleStatus(student["GR No"])}
                    >
                      {student["Status"] === "Present"
                        ? "Mark Absent"
                        : "Mark Present"}
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => deleteStudent(student["GR No"])}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Export buttons */}
          <div className="export-buttons">
            <button onClick={exportToExcel} className="export-btn">
              📤 Export to Excel
            </button>
            <button onClick={exportToJSON} className="export-btn">
              📤 Export to JSON
            </button>
          </div>
        </>
      )}
    </div>
  );
}
