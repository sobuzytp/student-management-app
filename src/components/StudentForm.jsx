import { useState } from "react";

const EMPTY = { name: "", email: "", phone: "", department: "" };

const FIELDS = [
  { key: "name", label: "Student name", type: "text", autoComplete: "name" },
  { key: "email", label: "Email", type: "email", autoComplete: "email" },
  { key: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { key: "department", label: "Department", type: "text", autoComplete: "off" },
];

export default function StudentForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial ? { ...EMPTY, ...initial } : EMPTY);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Enter the student's name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "Enter a valid email address.";
    if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number.";
    if (!form.department.trim()) e.department = "Enter the department.";
    return e;
  };

  const handleChange = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;
    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      department: form.department.trim(),
    });
    if (!initial) setForm(EMPTY);
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {FIELDS.map(({ key, label, type, autoComplete }) => (
        <div className="field" key={key}>
          <label htmlFor={key}>{label}</label>
          <input
            id={key}
            type={type}
            autoComplete={autoComplete}
            value={form[key]}
            onChange={handleChange(key)}
            aria-invalid={!!errors[key]}
          />
          {errors[key] && <p className="error">{errors[key]}</p>}
        </div>
      ))}
      <div className="actions">
        <button type="submit" className="btn primary">
          {initial ? "Save changes" : "Add student"}
        </button>
        {initial && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
