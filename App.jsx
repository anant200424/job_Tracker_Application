import { useState, useEffect } from "react";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";
import { getAllJobs, addJob, deleteJob, updateJob } from "./api";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load all jobs when page opens
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const data = await getAllJobs();
      setJobs(data);
    } catch (error) {
      console.error("Backend not connected. Using demo data.");
      // Demo data so UI works even without backend running
      setJobs([
        { id: 1, companyName: "Google", jobRole: "Frontend Developer", status: "Interview", appliedDate: "2024-04-10", notes: "Applied via LinkedIn" },
        { id: 2, companyName: "Amazon", jobRole: "Java Developer", status: "Applied", appliedDate: "2024-04-15", notes: "" },
        { id: 3, companyName: "Infosys", jobRole: "React Developer", status: "Selected", appliedDate: "2024-04-01", notes: "Got offer letter!" },
        { id: 4, companyName: "TCS", jobRole: "Full Stack Dev", status: "Rejected", appliedDate: "2024-03-20", notes: "Will try again next year" },
      ]);
    }
    setLoading(false);
  };

  const handleAdd = async (job) => {
    try {
      const newJob = await addJob(job);
      setJobs([...jobs, newJob]);
    } catch {
      // Offline mode - add with fake id
      setJobs([...jobs, { ...job, id: Date.now() }]);
    }
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this application?")) return;
    try { await deleteJob(id); } catch {}
    setJobs(jobs.filter((j) => j.id !== id));
  };

  const handleUpdate = async (id, updatedJob) => {
    try { await updateJob(id, updatedJob); } catch {}
    setJobs(jobs.map((j) => (j.id === id ? updatedJob : j)));
  };

  // Count by status for dashboard
  const counts = {
    All: jobs.length,
    Applied: jobs.filter((j) => j.status === "Applied").length,
    Interview: jobs.filter((j) => j.status === "Interview").length,
    Selected: jobs.filter((j) => j.status === "Selected").length,
    Rejected: jobs.filter((j) => j.status === "Rejected").length,
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div>
            <h1>Job Tracker 🎯</h1>
            <p>Track all your job applications in one place</p>
          </div>
          <button className="btn-new" onClick={() => setShowForm(!showForm)}>
            {showForm ? "✕ Close" : "+ New Application"}
          </button>
        </div>
      </header>

      <main className="main">
        {/* Add Form */}
        {showForm && <JobForm onAdd={handleAdd} />}

        {/* Stats Cards */}
        <div className="stats-grid">
          {Object.entries(counts).map(([label, count]) => (
            <div
              key={label}
              className={`stat-card ${filter === label ? "active" : ""}`}
              onClick={() => setFilter(label)}
            >
              <span className="stat-number">{count}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>

        {/* Jobs List */}
        {loading ? (
          <p className="loading">Loading...</p>
        ) : (
          <JobList
            jobs={jobs}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
            filter={filter}
          />
        )}
      </main>
    </div>
  );
}

export default App;
