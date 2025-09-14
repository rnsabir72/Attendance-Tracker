import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import AddStudentPage from "./pages/AddStudentPage";
import "./styles.css";
import studentsData from "./studentsData"; // Importing the student data

function App() {
  const [students, setStudents] = useState([]);

  // Function to fetch students from localStorage or use the default data
  const fetchStudents = async () => {
    await new Promise((res) => setTimeout(res, 500)); // Simulating delay

    // Load students from localStorage if available, otherwise use the default data
    const savedStudents = JSON.parse(localStorage.getItem("students"));
    if (savedStudents) {
      setStudents(savedStudents);
    } else {
      setStudents(studentsData); // Default data
    }
  };

  // Fetch students once on mount
  useEffect(() => {
    fetchStudents();
  }, []);

  // Function to handle adding a new student
  const addStudent = (newStudent) => {
    const updatedStudents = [...students, newStudent];
    setStudents(updatedStudents);
    localStorage.setItem("students", JSON.stringify(updatedStudents)); // Save to localStorage
  };

  return (
    <Router>
      <div className="navbar">
        <h2>Attendance Tracker</h2>
        <div>
          <Link to="/">Student Attendance</Link>
          <Link to="/add-student">Add New Student</Link>
        </div>
      </div>

      <div className="container">
        <Routes>
          <Route
            path="/"
            element={<Home students={students} setStudents={setStudents} />}
          />
          <Route
            path="/add-student"
            element={<AddStudentPage onAdd={addStudent} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
