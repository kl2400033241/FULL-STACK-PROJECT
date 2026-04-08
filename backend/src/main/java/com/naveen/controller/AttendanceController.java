package com.naveen.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.naveen.model.Attendance;
import com.naveen.model.Student;
import com.naveen.repository.StudentRepository;
import com.naveen.service.AttendanceService;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "http://localhost:5173")
public class AttendanceController {

    @Autowired
    private AttendanceService service;

    @Autowired
    private StudentRepository studentRepository;

 
    @PostMapping
    public List<Attendance> saveAll(@RequestBody List<Attendance> list) {
        return service.saveAll(list);
    }


    @GetMapping("/student/{id}")
    public List<Attendance> getByStudent(@PathVariable Long id) {
        return service.getByStudentId(id);
    }


    @GetMapping("/user/{userId}")
    public List<Attendance> getByUserId(@PathVariable Long userId) {
        return studentRepository.findByUserId(userId)
                .map(student -> service.getByStudentId(student.getId()))
                .orElse(List.of());
    }
}
