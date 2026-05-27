import { useState } from "react";

function JobForm({ onAdd }) {
  const [form, setForm] = useState({
    companyName: "",
    jobRole: "",
    status: "Applied",
    appliedDate: "",
    notes: "",
  });

  // Update form field when user types
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.companyName || !form.jobRole || !form.appliedDate) {
      alert("Please fill all required fields!");
      return;
    }
    onAdd(form);
    // Reset form after submit
    setForm({ companyName: "", jobRole: "", status: "Applied", appliedDate: "", notes: "" });
  };

  return (
    <form className="job-form" onSubmit={handleSubmit}>
      <h2>Add New Application</h2>
      <div className="form-grid">
        <div className="form-group">
          <label>Company Name *</label>
          <input
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            placeholder="e.g. Google"
          />
        </div>
        <div className="form-group">
          <label>Job Role *</label>
          <input
            name="jobRole"
            value={form.jobRole}
            onChange={handleChange}
            placeholder="e.g. Frontend Developer"
          />
        </div>
        <div className="form-group">
          <label>Applied Date *</label>
          <input
            type="date"
            name="appliedDate"
            value={form.appliedDate}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Status</label>
          <select name="status" value={form.status} onChange={handleChange}>
            <option>Applied</option>
            <option>Interview</option>
            <option>Selected</option>
            <option>Rejected</option>
          </select>
        </div>
        <div className="form-group full-width">
          <label>Notes</label>
          <input
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Any notes about this application..."
          />
        </div>
      </div>
      <button type="submit" className="btn-add">+ Add Application</button>
    </form>
  );
}

export default JobForm;
