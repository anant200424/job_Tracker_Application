package com.jobtracker.repository;

import com.jobtracker.model.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<JobApplication, Long> {
    // JPA automatically gives us: save, findAll, findById, delete — no code needed!
    
    // Custom method: find jobs by status
    List<JobApplication> findByStatus(String status);
}
