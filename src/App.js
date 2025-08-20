import React, { useState } from "react";
import StudentCard from "./StudentCard";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const addStudent = () => {
    if (name.trim() === "" || course.trim() === "") {
      alert("Name and Course cannot be empty!");
      return;
    }

    const newStudent = { id: Date.now(), name, course };
    setStudents([...students, newStudent]);

    setName("");
    setCourse("");
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div className="App">
      <h1>Student Directory</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
        <button onClick={addStudent}>Add</button>
      </div>

      <h2>Total Students: {students.length}</h2>

      <div className="card-container">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            course={student.course}
            onDelete={() => deleteStudent(student.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
