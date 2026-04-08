package com.naveen.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.naveen.model.Student;
import com.naveen.repository.StudentRepository;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin
public class StudentController {

    @Autowired
    private StudentRepository repo;

    // ✅ Get all students
    @GetMapping
    public List<Student> getAll() {
        return repo.findAll();
    }

    // ✅ Add student
    @PostMapping
    public Student create(@RequestBody Student student) {
        return repo.save(student);
    }
}