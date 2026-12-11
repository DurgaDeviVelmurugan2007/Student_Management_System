
import { useState, useEffect } from "react";
import "./App.css";

import DashboardStats from "./components/DashboardStats";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {
  const [students, setStudents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("students")) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    course: "",
    address: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function resetForm() {
    setForm({
      name: "",
      email: "",
      phone: "",
      gender: "",
      course: "",
      address: "",
    });

    setErrors({});
    setEditingId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number";
    }

    if (!form.gender) newErrors.gender = "Select gender";
    if (!form.course) newErrors.course = "Select course";
    if (!form.address.trim()) newErrors.address = "Address is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    if (editingId !== null) {
      setStudents((previous) =>
        previous.map((student) =>
          student.id === editingId
            ? { ...form, id: editingId }
            : student
        )
      );

      alert("Student updated successfully!");
    } else {
      const newStudent = {
        ...form,
        id: Date.now(),
      };

      setStudents((previous) => [...previous, newStudent]);

      alert("Student registered successfully!");
    }

    resetForm();
  }

  function handleEdit(student) {
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone,
      gender: student.gender,
      course: student.course,
      address: student.address,
    });

    setEditingId(student.id);
    setErrors({});
    setMenuOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      setStudents((previous) =>
        previous.filter((student) => student.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      alert("Student deleted successfully!");
    }
  }

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.id}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="app-layout">

      {/* MOBILE MENU OVERLAY */}
      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeMenu}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>

        <div className="brand">
          <div className="brand-icon">S</div>

          <div>
            <h2>StudentHub</h2>
            <span>Management Portal</span>
          </div>

          <button
            className="close-menu"
            onClick={closeMenu}
            aria-label="Close navigation"
          >
            ×
          </button>
        </div>

        <p className="nav-heading">MAIN MENU</p>

        <nav className="sidebar-nav">

          <a href="#dashboard" className="nav-link" onClick={closeMenu}>
            <span>▦</span>
            Dashboard
          </a>

          <a href="#register" className="nav-link" onClick={closeMenu}>
            <span>＋</span>
            Add Student
          </a>

          <a href="#records" className="nav-link" onClick={closeMenu}>
            <span>♙</span>
            Student Records
          </a>

          <a href="#about" className="nav-link" onClick={closeMenu}>
            <span>ⓘ</span>
            About
          </a>

        </nav>

        <div className="sidebar-bottom">
          <div className="admin-avatar">A</div>

          <div>
            <strong>Administrator</strong>
            <span>Student Portal</span>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <div className="main-area">

        <header className="topbar">

          <div className="topbar-left">

            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation"
            >
              ☰
            </button>

            <div>
              <h1>Student Management System</h1>
              <p>Welcome! Manage your student records easily.</p>
            </div>

          </div>

          <div className="topbar-badge">
            <span>●</span> Online
          </div>

        </header>

        <main className="container">

          {/* DASHBOARD */}
          <section id="dashboard" className="dashboard-section">

            <div className="section-heading">
              <h2>Dashboard Overview</h2>
              <p>Here is your student summary.</p>
            </div>

            <DashboardStats totalStudents={students.length} />

          </section>

          {/* STUDENT REGISTRATION */}
          <div id="register">

            <StudentForm
              form={form}
              errors={errors}
              editingId={editingId}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
              resetForm={resetForm}
            />

          </div>

          {/* STUDENT RECORDS */}
          <div id="records">

            <StudentList
              students={filteredStudents}
              search={search}
              setSearch={setSearch}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
            />

          </div>

          {/* FOOTER */}
          <footer id="about" className="footer">

            <strong>StudentHub</strong>

            <p>
              Student Registration & Management Application
            </p>

            <span>
              Built with React.js | Week 2 Project
            </span>

          </footer>

        </main>

      </div>

    </div>
  );
}

export default App;
