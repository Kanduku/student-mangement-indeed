import React, { useState, useEffect } from "react";
import "./Courses.css";

const Courses = () => {
  const [courses, setCourses] = useState(() => {
    const storedCourses = localStorage.getItem("courses");
    if (storedCourses) return JSON.parse(storedCourses);

    // Default courses with unique IDs
    const now = Date.now();
    return [
      { id: now, name: "Hindi" },
      { id: now + Math.floor(Math.random() * 1000) + 1, name: "English" },
      { id: now + Math.floor(Math.random() * 2000) + 2, name: "Urdu" }
    ];
  });

  const [newCourse, setNewCourse] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Persist courses to localStorage
  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(courses));
  }, [courses]);

  const handleAddCourse = () => {
    if (!newCourse.trim()) {
      setError("Course name cannot be empty!");
      return;
    }
    if (courses.some(c => c.name.toLowerCase() === newCourse.toLowerCase())) {
      setError("Course already exists!");
      return;
    }
    const newType = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      name: newCourse.trim()
    };
    setCourses([...courses, newType]);
    setNewCourse("");
    setError("");
  };

  const handleEditCourse = (id, name) => {
    setEditId(id);
    setEditName(name);
    setError("");
  };

  const handleSaveCourse = (id) => {
    if (!editName.trim()) {
      setError("Course name cannot be empty!");
      return;
    }
    if (
      courses.some(
        c => c.name.toLowerCase() === editName.toLowerCase() && c.id !== id
      )
    ) {
      setError("Course already exists!");
      return;
    }
    setCourses(
      courses.map(c => (c.id === id ? { ...c, name: editName.trim() } : c))
    );
    setEditId(null);
    setEditName("");
    setError("");
  };

  const handleDeleteCourse = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="courses-section">
      <h2 className="courses-title">📘 Courses</h2>

      {/* Add Course */}
      <div className="form-row">
        <input
          className="input-field"
          type="text"
          placeholder="Enter course name"
          value={newCourse}
          onChange={(e) => setNewCourse(e.target.value)}
        />
        <button className="btn btn-add" onClick={handleAddCourse}>Add</button>
      </div>

      {/* Search */}
      <div className="form-row">
        <input
          className="input-field"
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Error */}
      {error && <p className="error-message">{error}</p>}

      {/* List */}
      {filteredCourses.length > 0 ? (
        <ul className="courses-list">
          {filteredCourses.map(course => (
            <li key={course.id} className="course-item">
              {editId === course.id ? (
                <>
                  <input
                    className="input-field"
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                  <button className="btn btn-save" onClick={() => handleSaveCourse(course.id)}>Save</button>
                  <button className="btn btn-cancel" onClick={() => setEditId(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <span className="course-name">{course.name}</span>
                  <div className="action-buttons">
                    <button className="btn btn-edit" onClick={() => handleEditCourse(course.id, course.name)}>Edit</button>
                    <button className="btn btn-delete" onClick={() => handleDeleteCourse(course.id)}>Delete</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="no-courses">No courses found.</p>
      )}
    </div>
  );
};

export default Courses;
