import { useEffect, useMemo, useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";

const STORAGE_KEY = "students";

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export default function App() {
  const [students, setStudents] = useState(load);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? students.filter((s) => s.name.toLowerCase().includes(q)) : students;
  }, [students, query]);

  const saveStudent = (data) => {
    if (editing) {
      setStudents((list) => list.map((s) => (s.id === editing.id ? { ...s, ...data } : s)));
      setEditing(null);
    } else {
      setStudents((list) => [{ id: crypto.randomUUID(), ...data }, ...list]);
    }
  };

  const deleteStudent = (id) => {
    setStudents((list) => list.filter((s) => s.id !== id));
    if (editing?.id === id) setEditing(null);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Student Management</h1>
        <span className="count" aria-live="polite">
          Total students: <strong>{students.length}</strong>
        </span>
      </header>

      <main className="layout">
        <section className="panel">
          <h2>{editing ? "Edit student" : "Add student"}</h2>
          <StudentForm
            key={editing?.id ?? "new"}
            initial={editing}
            onSubmit={saveStudent}
            onCancel={() => setEditing(null)}
          />
        </section>

        <section className="panel">
          <div className="list-head">
            <h2>Students</h2>
            <input
              type="search"
              className="search"
              placeholder="Search by name"
              aria-label="Search students by name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <StudentList
            students={filtered}
            isSearching={query.trim() !== ""}
            onEdit={setEditing}
            onDelete={deleteStudent}
          />
        </section>
      </main>
    </div>
  );
}
