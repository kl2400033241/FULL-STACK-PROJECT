package com.naveen.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.naveen.model.Submission;
import com.naveen.model.Student;
import com.naveen.model.User;
import com.naveen.repository.StudentRepository;
import com.naveen.repository.UserRepository;
import com.naveen.service.SubmissionService;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/submissions")
@CrossOrigin(origins = "http://localhost:5173")
public class SubmissionController {

    @Autowired
    private SubmissionService service;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentRepository studentRepository;

    // ✅ Student submit — resolves studentId from JWT token via userId→studentId
    @PostMapping
    public Submission submit(@RequestBody Submission s, HttpServletRequest request) {

        // Get logged-in user email from JWT token (set by JwtFilter)
        String email = (String) request.getAttribute("email");

        if (email != null) {
            Optional<User> userOpt = userRepository.findByEmail(email);

            if (userOpt.isPresent()) {
                User user = userOpt.get();

                // ✅ Look up student directly by userId — no name matching needed
                Optional<Student> studentOpt = studentRepository.findByUserId(user.getId());

                if (studentOpt.isPresent()) {
                    s.setStudentId(studentOpt.get().getId()); // ✅ correct student table ID
                }
            }
        }

        return service.save(s);
    }

    // ✅ Teacher view all
    @GetMapping
    public List<Submission> getAll() {
        return service.getAll();
    }

    // ✅ Update marks
    @PutMapping("/{id}")
    public Submission updateMarks(@PathVariable Long id, @RequestBody Submission updated) {
        return service.updateMarks(id, updated);
    }

    // ✅ Teacher save marks directly
    @PostMapping("/marks")
    public Submission saveMarks(@RequestBody Submission s) {
        return service.save(s);
    }
}
