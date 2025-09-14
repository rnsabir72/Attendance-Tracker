import React from 'react';

export default function StudentItem({ student, onToggle }) {
  return (
    <li className={`student-item ${student.status}`}>
      <span>{student.name}</span>
      <span className="badge">{student.status.toUpperCase()}</span>
      <button onClick={() => onToggle(student.id)}>Toggle</button>
    </li>
  );
}

