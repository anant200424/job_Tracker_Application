import JobCard from "./JobCard";

function JobList({ jobs, onDelete, onUpdate, filter }) {
  // Filter jobs based on selected status
  const filteredJobs = filter === "All"
    ? jobs
    : jobs.filter((job) => job.status === filter);

  if (filteredJobs.length === 0) {
    return (
      <div className="empty-state">
        <p>😕 No applications found for "{filter}"</p>
      </div>
    );
  }

  return (
    <div className="job-list">
      {filteredJobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}

export default JobList;
