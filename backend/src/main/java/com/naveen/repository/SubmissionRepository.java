package com.naveen.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.naveen.model.Submission;

public interface SubmissionRepository extends JpaRepository<Submission, Long> {

    // 🔥 important for checking existing submission
    Optional<Submission> findByStudentIdAndAssignmentId(Long studentId, Long assignmentId);
}