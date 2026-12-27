package com.tolga.backend;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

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

    @GetMapping("/{id}")
    public JobApplication findById(@PathVariable Long id){
        return jobApplicationRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    public JobApplication save(@Valid @RequestBody JobApplication jobApplication) {
        return jobApplicationRepository.save(jobApplication);
    }

    @PutMapping("/{id}")
    public JobApplication update(@Valid @RequestBody JobApplication jobApplication, @PathVariable Long id) {
        JobApplication updateJobApplication = findById(id);
        updateJobApplication.setCompany(jobApplication.getCompany());
        updateJobApplication.setPosition(jobApplication.getPosition());
        updateJobApplication.setJobUrl(jobApplication.getJobUrl());
        updateJobApplication.setNotes(jobApplication.getNotes());
        updateJobApplication.setBookmarked(jobApplication.isBookmarked());
        updateJobApplication.setStatus(jobApplication.getStatus());
        updateJobApplication.setDateApplied(jobApplication.getDateApplied());
        updateJobApplication.setLastResponseDate(jobApplication.getLastResponseDate());
        return jobApplicationRepository.save(updateJobApplication);
    }

    @DeleteMapping("/{id}")
    public void deleteById(@PathVariable Long id){
        jobApplicationRepository.deleteById(id);
    }
}
