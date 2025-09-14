import React from "react";

export default function Summary({ students }) {
  const totalStudents = students.length;
  const presentCount = students.filter((s) => s.status === "present").length;
  const absentCount = totalStudents - presentCount;

  return (
    <div>
      <h3>Summary</h3>
      <p>Total Students: {totalStudents}</p>
      <p>Present: {presentCount}</p>
      <p>Absent: {absentCount}</p>
    </div>
  );
}
