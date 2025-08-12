import { useState, useEffect, useCallback } from "react";
import "./StudentRegistrations.css";
import { saveToStorage, initialStudentRegistrations } from "./../data";

export default function StudentRegistrations({
  studentRegistrations,
  setStudentRegistrations,
  courseOfferings,
  courses,
  courseTypes,
}) {
  const [name, setName] = useState("");
  const [courseOfferingId, setCourseOfferingId] = useState("");
  const [filterType, setFilterType] = useState(null);

  // Load defaults if nothing is stored yet
  useEffect(() => {
    if (!studentRegistrations || studentRegistrations.length === 0) {
      setStudentRegistrations(initialStudentRegistrations);
    }
  }, [studentRegistrations, setStudentRegistrations]);

  // Save to localStorage whenever data changes
  useEffect(() => {
    saveToStorage("studentRegistrations", studentRegistrations);
  }, [studentRegistrations]);

  // Add student handler
  const addStudent = useCallback(() => {
    if (!name.trim() || !courseOfferingId) {
      alert("Please fill in all fields.");
      return;
    }

    const duplicate = studentRegistrations.some(
      (s) =>
        s.name.trim().toLowerCase() === name.trim().toLowerCase() &&
        s.courseOfferingId === Number(courseOfferingId)
    );

    if (duplicate) {
      alert("This student is already registered for the selected course.");
      return;
    }

    if (!window.confirm("Are you sure you want to register this student?")) {
      return;
    }

    const updated = [
      ...studentRegistrations,
      { id: Date.now(), name: name.trim(), courseOfferingId: Number(courseOfferingId) },
    ];
    setStudentRegistrations(updated);
    setName("");
    setCourseOfferingId("");
  }, [name, courseOfferingId, studentRegistrations, setStudentRegistrations]);

  // Filtered list
  const filteredRegistrations = filterType
    ? studentRegistrations.filter((s) => {
        const offering = courseOfferings.find((o) => o.id === s.courseOfferingId);
        return offering?.courseTypeId === filterType;
      })
    : studentRegistrations;

  return (
    <div className="registrations-container">
      <h3 className="registrations-title">🎓 Student Registrations</h3>

      {/* Filter Section */}
      <div className="registrations-filter">
        <label>Filter by Course Type: </label>
        <select
          className="registrations-select"
          value={filterType || ""}
          onChange={(e) => setFilterType(Number(e.target.value) || null)}
        >
          <option value="">All</option>
          {courseTypes.map((type) => (
            <option key={type.id} value={type.id}>
              {type.name}
            </option>
          ))}
        </select>
      </div>

      {/* Add Student Form */}
      <div className="registrations-form">
        <input
          className="registrations-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Student Name"
        />
        <select
          className="registrations-select"
          value={courseOfferingId}
          onChange={(e) => setCourseOfferingId(e.target.value)}
        >
          <option value="">Select Course Offering</option>
          {courseOfferings.map((o) => {
            const courseName = courses.find((c) => c.id === o.courseId)?.name;
            const typeName = courseTypes.find((t) => t.id === o.courseTypeId)?.name;
            return (
              <option key={o.id} value={o.id}>
                {typeName} - {courseName}
              </option>
            );
          })}
        </select>
        <button className="registrations-btn add-btn" onClick={addStudent}>
          Register
        </button>
      </div>

      {/* Registrations List */}
      {filteredRegistrations.length > 0 ? (
        <ul className="registrations-list">
          {filteredRegistrations.map((s) => {
            const offering = courseOfferings.find((o) => o.id === s.courseOfferingId);
            const courseName = courses.find((c) => c.id === offering?.courseId)?.name;
            const typeName = courseTypes.find((t) => t.id === offering?.courseTypeId)?.name;
            return (
              <li key={s.id} className="registrations-item">
                <span className="registrations-item-text">
                  <b>{s.name}</b> - {typeName} {courseName}
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="registrations-empty">No student registrations found.</p>
      )}
    </div>
  );
}
