package com.naveen.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.naveen.model.Submission;
import com.naveen.repository.SubmissionRepository;

@Service
public class SubmissionService {

    @Autowired
    private SubmissionRepository repo;

    // ✅ SAVE OR UPDATE (FIXED)
    public Submission save(Submission s) {

        Submission existing = repo
            .findByStudentIdAndAssignmentId(s.getStudentId(), s.getAssignmentId())
            .orElse(null);

        if (existing != null) {
            // UPDATE existing record
            existing.setFileUrl(s.getFileUrl());
            existing.setMarks(s.getMarks());
            existing.setFeedback(s.getFeedback());

            return repo.save(existing);
        }

        // INSERT new record
        return repo.save(s);
    }

    // ✅ teacher view
    public List<Submission> getAll() {
        return repo.findAll();
    }

    // ✅ update marks (by ID)
    public Submission updateMarks(Long id, Submission updated) {

        Submission sub = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Submission not found"));

        sub.setMarks(updated.getMarks());
        sub.setFeedback(updated.getFeedback());

        return repo.save(sub);
    }
}