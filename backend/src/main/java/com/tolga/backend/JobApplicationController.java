package com.tolga.backend;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {
    private final JobApplicationRepository jobApplicationRepository;

    public JobApplicationController(JobApplicationRepository jobApplicationRepository) {
        this.jobApplicationRepository = jobApplicationRepository;
    }

    @GetMapping
    public List<JobApplication> findAll() {
        return jobApplicationRepository.findAll();
    }

    @PostMapping
    public JobApplication save(@RequestBody JobApplication jobApplication) {
        return jobApplicationRepository.save(jobApplication);
    }
}
