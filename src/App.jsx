import React, { useState } from "react";
import "./App.css";

function App() {
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("Pending");
  const [filter, setFilter] = useState("All");

  const addAssignment = () => {
    if (!title || !subject || !dueDate) {
      alert("Please fill all fields");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title,
      subject,
      dueDate,
      status,
    };

    setAssignments([...assignments, newAssignment]);

    setTitle("");
    setSubject("");
    setDueDate("");
    setStatus("Pending");
  };

  const updateStatus = (id, newStatus) => {
    setAssignments(
      assignments.map((a) =>
        a.id === id ? { ...a, status: newStatus } : a
      )
    );
  };

  const filteredAssignments =
    filter === "All"
      ? assignments
      : assignments.filter((a) => a.subject === filter);

  const submitted = assignments.filter(
    (a) => a.status === "Submitted"
  ).length;
  const pending = assignments.filter(
    (a) => a.status === "Pending"
  ).length;
  const late = assignments.filter((a) => a.status === "Late").length;

  return (
    <div className="container">
      <h1>College Assignment Submission Tracker</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Assignment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Pending</option>
          <option>Submitted</option>
          <option>Late</option>
        </select>

        <button onClick={addAssignment}>Add Assignment</button>
      </div>

      <div className="summary">
        <h2>Dashboard Summary</h2>
        <p>Submitted: {submitted}</p>
        <p>Pending: {pending}</p>
        <p>Late: {late}</p>
      </div>

      <div className="filter">
        <label>Filter by Subject: </label>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          {[...new Set(assignments.map((a) => a.subject))].map(
            (sub, index) => (
              <option key={index}>{sub}</option>
            )
          )}
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Subject</th>
            <th>Due Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredAssignments.map((a) => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.subject}</td>
              <td>{a.dueDate}</td>
              <td>
                <select
                  value={a.status}
                  onChange={(e) =>
                    updateStatus(a.id, e.target.value)
                  }
                >
                  <option>Pending</option>
                  <option>Submitted</option>
                  <option>Late</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
