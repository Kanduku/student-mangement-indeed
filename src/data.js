// src/data.js

// Helper to load from localStorage or fallback to defaults
const loadFromStorage = (key, defaultData) => {
  try {
    const stored = localStorage.getItem(key);
    if (stored) {
      return JSON.parse(stored);
    } else {
      // Store defaults first time
      localStorage.setItem(key, JSON.stringify(defaultData));
      return defaultData;
    }
  } catch {
    return defaultData;
  }
};

// Helper to save to localStorage
export const saveToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving ${key} to localStorage`, error);
  }
};

// Default data
const defaultCourseTypes = [
  { id: 1, name: "Individual" },
  { id: 2, name: "Group" },
  { id: 3, name: "Special" },
];

const defaultCourses = [
  { id: 1, name: "Hindi" },
  { id: 2, name: "English" },
  { id: 3, name: "Urdu" },
];

const defaultCourseOfferings = [
  { id: 1, courseId: 1, courseTypeId: 1 }, // Individual - Hindi
  { id: 2, courseId: 2, courseTypeId: 2 }, // Group - English
];

const defaultStudentRegistrations = [
  { id: 1, name: "John Doe", courseOfferingId: 1 },
];

// Load initial values (also store defaults if missing)
export const initialCourseTypes = loadFromStorage(
  "courseTypes",
  defaultCourseTypes
);
export const initialCourses = loadFromStorage("courses", defaultCourses);
export const initialCourseOfferings = loadFromStorage(
  "courseOfferings",
  defaultCourseOfferings
);
export const initialStudentRegistrations = loadFromStorage(
  "studentRegistrations",
  defaultStudentRegistrations
);
