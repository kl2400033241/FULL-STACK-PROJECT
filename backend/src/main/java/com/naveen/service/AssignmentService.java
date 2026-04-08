package com.naveen.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.naveen.model.Assignment;
import com.naveen.repository.AssignmentRepository;

@Service
public class AssignmentService {

    @Autowired
    private AssignmentRepository repo;

    // GET all
    public List<Assignment> getAllAssignments() {
        return repo.findAll();
    }

    // SAVE
    public Assignment saveAssignment(Assignment a) {
        return repo.save(a);
    }

    // DELETE (optional for later)
    public void deleteAssignment(Long id) {
        repo.deleteById(id);
    }
}