export default function StudentList({ students, isSearching, onEdit, onDelete }) {
  if (!students.length) {
    return (
      <p className="empty">
        {isSearching
          ? "No student matches that name."
          : "No students yet. Add one using the form."}
      </p>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th className="col-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td data-label="Name">{s.name}</td>
              <td data-label="Email">{s.email}</td>
              <td data-label="Phone">{s.phone}</td>
              <td data-label="Department">{s.department}</td>
              <td data-label="Actions" className="col-actions">
                <button className="btn small" onClick={() => onEdit(s)}>
                  Edit
                </button>
                <button className="btn small danger" onClick={() => onDelete(s.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
