import { useState } from "react";
import "./CourseOfferings.css";

export default function CourseOfferings({
  courses = [],
  courseTypes = [],
  courseOfferings = [],
  setCourseOfferings,
}) {
  const [courseId, setCourseId] = useState("");
  const [courseTypeId, setCourseTypeId] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [listFilterType, setListFilterType] = useState(null);

  const addOrUpdateOffering = () => {
    if (!courseId || !courseTypeId) {
      setError("Please select both course and type.");
      return;
    }
    if (!description.trim()) {
      setError("Please enter a description for this offering.");
      return;
    }

    if (
      courseOfferings.some(
        (o) =>
          o.courseId === Number(courseId) &&
          o.courseTypeId === Number(courseTypeId) &&
          o.id !== editingId
      )
    ) {
      setError("This course offering already exists.");
      return;
    }

    if (editingId) {
      setCourseOfferings(
        courseOfferings.map((o) =>
          o.id === editingId
            ? {
                ...o,
                courseId: Number(courseId),
                courseTypeId: Number(courseTypeId),
                description,
              }
            : o
        )
      );
      setEditingId(null);
    } else {
      setCourseOfferings([
        ...courseOfferings,
        {
          id: Date.now(),
          courseId: Number(courseId),
          courseTypeId: Number(courseTypeId),
          description,
        },
      ]);
    }

    setCourseId("");
    setCourseTypeId("");
    setDescription("");
    setError("");
  };

  const deleteOffering = (id) => {
    setCourseOfferings(courseOfferings.filter((o) => o.id !== id));
  };

  const startEditing = (o) => {
    setCourseId(o.courseId);
    setCourseTypeId(o.courseTypeId);
    setDescription(o.description || "");
    setEditingId(o.id);
  };

  const cancelEditing = () => {
    setCourseId("");
    setCourseTypeId("");
    setDescription("");
    setEditingId(null);
    setError("");
  };

  const filteredOfferings = listFilterType
    ? courseOfferings.filter((o) => o.courseTypeId === Number(listFilterType))
    : courseOfferings;

  return (
    <div className="offerings-container">
      <h3 className="offerings-title">📚 Course Offerings</h3>
      {error && <p className="offerings-error">{error}</p>}

      {/* Form Section */}
      <div className="offerings-form">
        <select
          className="offerings-select"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
        >
          <option value="">Select Course</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          className="offerings-select"
          value={courseTypeId}
          onChange={(e) => setCourseTypeId(e.target.value)}
        >
          <option value="">Select Type</option>
          {courseTypes.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          className="offerings-input"
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          className="offerings-btn add-btn"
          onClick={addOrUpdateOffering}
        >
          {editingId ? "Update" : "Add"}
        </button>
        {editingId && (
          <button
            className="offerings-btn cancel-btn"
            onClick={cancelEditing}
          >
            Cancel
          </button>
        )}
      </div>

      {/* Filter */}
      <div className="offerings-filter">
        <label>Filter Offerings: </label>
        <select
          className="offerings-select"
          value={listFilterType || ""}
          onChange={(e) => setListFilterType(e.target.value || null)}
        >
          <option value="">All</option>
          {courseTypes.map((type) => (
            <option key={type.id} value={type.id}>
              {type.name}
            </option>
          ))}
        </select>
      </div>

      {/* Offerings List */}
      {filteredOfferings.length > 0 ? (
        <ul className="offerings-list">
          {filteredOfferings.map((o) => {
            const courseName =
              courses.find((c) => c.id === o.courseId)?.name || "Unknown";
            const typeName =
              courseTypes.find((t) => t.id === o.courseTypeId)?.name ||
              "Unknown";
            return (
              <li key={o.id} className="offerings-item">
                <div className="offerings-item-text">
                  <b>{typeName}</b> - {courseName}
                  <br />
                  <small className="offerings-description">
                    {o.description || "No description"}
                  </small>
                </div>
                <div className="offerings-item-actions">
                  <button
                    className="offerings-btn edit-btn"
                    onClick={() => startEditing(o)}
                  >
                    Edit
                  </button>
                  <button
                    className="offerings-btn delete-btn"
                    onClick={() => deleteOffering(o.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="offerings-empty">No course offerings found.</p>
      )}
    </div>
  );
}
