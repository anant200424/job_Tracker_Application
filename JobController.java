package com.jobtracker.controller;

import com.jobtracker.model.JobApplication;
import com.jobtracker.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "http://localhost:5173") // Allow React frontend
public class JobController {

    @Autowired
    private JobService jobService;

    // GET all jobs → http://localhost:8080/api/jobs
    @GetMapping
    public List<JobApplication> getAllJobs() {
        return jobService.getAllJobs();
    }

    // POST add new job → http://localhost:8080/api/jobs
    @PostMapping
    public JobApplication addJob(@RequestBody JobApplication job) {
        return jobService.addJob(job);
    }

    // PUT update job → http://localhost:8080/api/jobs/1
    @PutMapping("/{id}")
    public JobApplication updateJob(@PathVariable Long id, @RequestBody JobApplication job) {
        return jobService.updateJob(id, job);
    }

    // DELETE job → http://localhost:8080/api/jobs/1
    @DeleteMapping("/{id}")
    public String deleteJob(@PathVariable Long id) {
        jobService.deleteJob(id);
        return "Job deleted successfully";
    }

    // GET jobs by status → http://localhost:8080/api/jobs/status/Applied
    @GetMapping("/status/{status}")
    public List<JobApplication> getByStatus(@PathVariable String status) {
        return jobService.getJobsByStatus(status);
    }
}
