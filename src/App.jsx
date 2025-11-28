import { useState } from "react";
import "./App.css";

const dummyStudent = {
  name: "Alex Johnson",
  id: "STU2025-001",
  program: "B.Tech Computer Science",
  semester: "4th Semester",
};

const dummyCourses = [
  { code: "CS201", name: "Data Structures", credits: 4, grade: "A" },
  { code: "CS202", name: "Operating Systems", credits: 3, grade: "B+" },
  { code: "CS203", name: "Database Systems", credits: 3, grade: "A-" },
  { code: "MA204", name: "Discrete Mathematics", credits: 4, grade: "B" },
];

const dummyAttendance = [
  { course: "Data Structures", attended: 24, total: 26 },
  { course: "Operating Systems", attended: 20, total: 24 },
  { course: "Database Systems", attended: 23, total: 25 },
];

function App() {
  const [theme, setTheme] = useState("light"); // 'light' or 'dark'

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const calcAttendancePercent = (a, t) =>
    t === 0 ? "0%" : `${Math.round((a / t) * 100)}%`;

  return (
    <div className={`app app-${theme}`}>
      <header className="app-header">
        <div>
          <h1>Student Portal ERP</h1>
          <p className="subtitle">Welcome back, {dummyStudent.name.split(" ")[0]} 👋</p>
        </div>

        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </header>

      <main className="app-main">
        {/* Left Column */}
        <section className="column">
          <div className="card">
            <h2>Student Info</h2>
            <p>
              <strong>Name:</strong> {dummyStudent.name}
            </p>
            <p>
              <strong>ID:</strong> {dummyStudent.id}
            </p>
            <p>
              <strong>Program:</strong> {dummyStudent.program}
            </p>
            <p>
              <strong>Semester:</strong> {dummyStudent.semester}
            </p>
          </div>

          <div className="card">
            <h2>Quick Actions</h2>
            <div className="pill-container">
              <button className="pill">View Fees</button>
              <button className="pill">Download Marksheet</button>
              <button className="pill">Request Bonafide</button>
              <button className="pill">Update Profile</button>
            </div>
          </div>
        </section>

        {/* Right Column */}
        <section className="column">
          <div className="card">
            <h2>Courses & Grades</h2>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Course Name</th>
                    <th>Credits</th>
                    <th>Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {dummyCourses.map((course) => (
                    <tr key={course.code}>
                      <td>{course.code}</td>
                      <td>{course.name}</td>
                      <td>{course.credits}</td>
                      <td>{course.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <h2>Attendance Overview</h2>
            <div className="attendance-list">
              {dummyAttendance.map((item) => (
                <div key={item.course} className="attendance-item">
                  <div>
                    <p className="course-name">{item.course}</p>
                    <p className="attendance-text">
                      {item.attended}/{item.total} classes
                    </p>
                  </div>
                  <span className="attendance-badge">
                    {calcAttendancePercent(item.attended, item.total)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        © {new Date().getFullYear()} Campus ERP · All rights reserved
      </footer>
    </div>
  );
}

export default App;
