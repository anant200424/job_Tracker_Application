// All API calls to Spring Boot backend in one place

const BASE_URL = "http://localhost:8080/api/jobs";

// Get all jobs
export const getAllJobs = async () => {
  const response = await fetch(BASE_URL);
  return response.json();
};

// Add new job
export const addJob = async (job) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(job),
  });
  return response.json();
};

// Update job
export const updateJob = async (id, job) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(job),
  });
  return response.json();
};

// Delete job
export const deleteJob = async (id) => {
  await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
};
