import React from "react";

export default function StudentList({ students }) {
  return (
    <div>
      <h3>Student List</h3>
      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <table
          border="1"
          cellPadding="5"
          style={{ width: "100%", textAlign: "center", marginBottom: "20px" }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2" }}>
              <th>Roll No</th>
              <th>GR No</th>
              <th>Name</th>
              <th>Father Name</th>
              <th>Class</th>
              <th>Section</th>
              <th>Status</th>  {/* New column for Status */}
              <th>Action</th>  {/* New column for Action */}
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.rollNo}</td>
                <td>{student.grNo}</td>
                <td>{student.name}</td>
                <td>{student.fatherName}</td>
                <td>{student.className}</td>
                <td>{student.section}</td>
                <td>{student.status}</td> {/* Display status */}
                <td>
                  <button onClick={() => toggleStatus(student.id)}>
                    {student.status === "Present" ? "Mark Absent" : "Mark Present"}
                  </button>
                </td>  {/* Action button to toggle status */}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
