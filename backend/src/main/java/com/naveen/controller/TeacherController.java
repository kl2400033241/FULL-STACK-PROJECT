package com.naveen.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.naveen.model.Assignment;
import com.naveen.model.User;
import com.naveen.repository.UserRepository;
import com.naveen.service.AssignmentService;

@RestController
@RequestMapping("/api/assignments")
@CrossOrigin(origins = "http://localhost:5173")
public class TeacherController {

    @Autowired
    private AssignmentService service;

    @Autowired
    private UserRepository userRepository;

    // ✅ GET all assignments
    @GetMapping
    public List<Assignment> getAll() {
        return service.getAllAssignments();
    }

    // ✅ CREATE assignment
    @PostMapping
    public Assignment add(@RequestBody Assignment a) {
        return service.saveAssignment(a);
    }

    // ✅ DELETE assignment
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteAssignment(id);
    }

    // 🔥 IMPORTANT: GET STUDENTS FROM USER TABLE
    @GetMapping("/students")
    public List<User> getStudents() {
        return userRepository.findByRole("STUDENT");
    }
}