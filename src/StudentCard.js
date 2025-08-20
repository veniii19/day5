import React from "react";
import "./App.css";

function StudentCard({ name, course, onDelete }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{course}</p>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}

export default StudentCard;
