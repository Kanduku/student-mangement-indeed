import React, { useState, useEffect } from "react";
import "./CourseTypes.css";

const CourseTypes = () => {
  const [courseTypes, setCourseTypes] = useState(() => {
    const saved = localStorage.getItem("courseTypes");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, name: "Individual" },
          { id: 2, name: "Group" },
          { id: 3, name: "Special" }
        ];
  });

  const [newCourseType, setNewCourseType] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  // Save to localStorage whenever courseTypes changes
  useEffect(() => {
    localStorage.setItem("courseTypes", JSON.stringify(courseTypes));
  }, [courseTypes]);

  // Generate next small ID
  const getNextId = () => {
    if (courseTypes.length === 0) return 1;
    return Math.max(...courseTypes.map((t) => t.id)) + 1;
  };

  const handleAdd = () => {
    if (!newCourseType.trim()) return alert("Course type name cannot be empty");
    const newType = {
      id: getNextId(),
      name: newCourseType.trim()
    };
    setCourseTypes([...courseTypes, newType]);
    setNewCourseType("");
  };

  const handleUpdate = (id) => {
    if (!editName.trim()) return alert("Name cannot be empty");
    setCourseTypes(
      courseTypes.map((type) =>
        type.id === id ? { ...type, name: editName.trim() } : type
      )
    );
    setEditingId(null);
    setEditName("");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this course type?")) {
      setCourseTypes(courseTypes.filter((type) => type.id !== id));
    }
  };

  return (
    <div className="course-types-container">
      <h2 className="course-types-title">Course Types</h2>

      <div className="course-types-form">
        <input
          className="course-types-input"
          type="text"
          placeholder="Enter course type"
          value={newCourseType}
          onChange={(e) => setNewCourseType(e.target.value)}
        />
        <button className="course-types-add-btn" onClick={handleAdd}>
          Add
        </button>
      </div>

      <table className="course-types-table">
        <thead>
          <tr>
            <th style={{ width: "15%" }}>ID</th>
            <th style={{ width: "55%" }}>Course Type</th>
            <th style={{ width: "30%" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {courseTypes.map((type) => (
            <tr key={type.id}>
              <td>{type.id}</td>
              <td>
                {editingId === type.id ? (
                  <input
                    className="course-types-edit-input"
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                ) : (
                  type.name
                )}
              </td>
              <td>
                {editingId === type.id ? (
                  <>
                    <button
                      className="course-types-save-btn"
                      onClick={() => handleUpdate(type.id)}
                    >
                      Save
                    </button>
                    <button
                      className="course-types-cancel-btn"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <div className="course-types-action-buttons">
                    <button
                      className="course-types-edit-btn"
                      onClick={() => {
                        setEditingId(type.id);
                        setEditName(type.name);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="course-types-delete-btn"
                      onClick={() => handleDelete(type.id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CourseTypes;
