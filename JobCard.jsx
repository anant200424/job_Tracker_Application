import { useState } from "react";

// Status color mapping
const statusColors = {
  Applied: "#3b82f6",
  Interview: "#f59e0b",
  Selected: "#10b981",
  Rejected: "#ef4444",
};

function JobCard({ job, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editStatus, setEditStatus] = useState(job.status);

  const handleStatusSave = () => {
    onUpdate(job.id, { ...job, status: editStatus });
    setIsEditing(false);
  };

  return (
    <div className="job-card">
      <div className="card-header">
        <div>
          <h3>{job.companyName}</h3>
          <p className="job-role">{job.jobRole}</p>
        </div>
        <span
          className="status-badge"
          style={{ backgroundColor: statusColors[job.status] }}
        >
          {job.status}
        </span>
      </div>

      <p className="applied-date">📅 Applied: {job.appliedDate}</p>
      {job.notes && <p className="notes">📝 {job.notes}</p>}

      <div className="card-actions">
        {isEditing ? (
          <div className="edit-row">
            <select value={editStatus} onChange={(e) => setEditStatus(e.target.value)}>
              <option>Applied</option>
              <option>Interview</option>
              <option>Selected</option>
              <option>Rejected</option>
            </select>
            <button className="btn-save" onClick={handleStatusSave}>Save</button>
            <button className="btn-cancel" onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        ) : (
          <>
            <button className="btn-edit" onClick={() => setIsEditing(true)}>✏️ Update Status</button>
            <button className="btn-delete" onClick={() => onDelete(job.id)}>🗑️ Delete</button>
          </>
        )}
      </div>
    </div>
  );
}

export default JobCard;
