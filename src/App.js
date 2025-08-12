import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CourseTypes from "./components/CourseTypes";
import Courses from "./components/Courses";
import CourseOfferings from "./components/CourseOfferings";
import StudentRegistrations from "./components/StudentRegistrations";
import Home from "./components/Home";

import {
  initialCourseTypes,
  initialCourses,
  initialCourseOfferings,
  initialStudentRegistrations,
} from "./data";

import "./styles.css";

export default function App() {
  // Load from localStorage if available, otherwise from initial data
  const [courseTypes, setCourseTypes] = useState(() => {
    const stored = localStorage.getItem("courseTypes");
    return stored ? JSON.parse(stored) : initialCourseTypes;
  });

  const [courses, setCourses] = useState(() => {
    const stored = localStorage.getItem("courses");
    return stored ? JSON.parse(stored) : initialCourses;
  });

  const [courseOfferings, setCourseOfferings] = useState(() => {
    const stored = localStorage.getItem("courseOfferings");
    return stored ? JSON.parse(stored) : initialCourseOfferings;
  });

  const [studentRegistrations, setStudentRegistrations] = useState(() => {
    const stored = localStorage.getItem("studentRegistrations");
    return stored ? JSON.parse(stored) : initialStudentRegistrations;
  });

  // Persist to localStorage when any state changes
  useEffect(() => {
    localStorage.setItem("courseTypes", JSON.stringify(courseTypes));
  }, [courseTypes]);

  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem("courseOfferings", JSON.stringify(courseOfferings));
  }, [courseOfferings]);

  useEffect(() => {
    localStorage.setItem("studentRegistrations", JSON.stringify(studentRegistrations));
  }, [studentRegistrations]);

  return (
    <Router>
      <Navbar />

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/course-types"
            element={
              <CourseTypes
                courseTypes={courseTypes}
                setCourseTypes={setCourseTypes}
              />
            }
          />

          <Route
            path="/courses"
            element={<Courses courses={courses} setCourses={setCourses} />}
          />

          <Route
            path="/course-offerings"
            element={
              <CourseOfferings
                courses={courses}
                courseTypes={courseTypes}
                courseOfferings={courseOfferings}
                setCourseOfferings={setCourseOfferings}
              />
            }
          />

          <Route
            path="/student-registrations"
            element={
              <StudentRegistrations
                studentRegistrations={studentRegistrations}
                setStudentRegistrations={setStudentRegistrations}
                courseOfferings={courseOfferings}
                courses={courses}
                courseTypes={courseTypes}
              />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}
