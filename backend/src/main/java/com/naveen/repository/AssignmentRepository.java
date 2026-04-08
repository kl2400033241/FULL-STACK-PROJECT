package com.naveen.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.naveen.model.Assignment;

public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
}