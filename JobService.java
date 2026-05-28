package com.jobtracker.service;

import com.jobtracker.model.JobApplication;
import com.jobtracker.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    // Get all job applications
    public List<JobApplication> getAllJobs() {
        return jobRepository.findAll();
    }

    // Get job by ID
    public Optional<JobApplication> getJobById(Long id) {
        return jobRepository.findById(id);
    }

    // Add new job application
    public JobApplication addJob(JobApplication job) {
        return jobRepository.save(job);
    }

    // Update existing job application
    public JobApplication updateJob(Long id, JobApplication updatedJob) {
        updatedJob.setId(id);
        return jobRepository.save(updatedJob);
    }

    // Delete job application
    public void deleteJob(Long id) {
        jobRepository.deleteById(id);
    }

    // Get jobs by status
    public List<JobApplication> getJobsByStatus(String status) {
        return jobRepository.findByStatus(status);
    }
}
