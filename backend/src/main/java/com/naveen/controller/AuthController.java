package com.naveen.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.naveen.jwt.JwtUtil;
import com.naveen.model.Student;
import com.naveen.model.User;
import com.naveen.repository.StudentRepository;
import com.naveen.repository.UserRepository;
import com.naveen.service.EmailService;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository repo;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private EmailService emailService;
    
    @PostMapping("/register")
    public Map<String, Object> register(@RequestBody User user) {

        Map<String, Object> response = new HashMap<>();

        if (repo.findByEmail(user.getEmail()).isPresent()) {
            response.put("message", "User already exists ❌");
            return response;
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        if ("TEACHER".equalsIgnoreCase(user.getRole())) {
            user.setRole("TEACHER");
        } else {
            user.setRole("STUDENT");
        }

        User savedUser = repo.save(user);

        if ("STUDENT".equalsIgnoreCase(savedUser.getRole())) {
            Student student = new Student();
            student.setName(savedUser.getName());
            student.setClassName("10");
            student.setRollNumber(String.valueOf(savedUser.getId()));
            student.setUserId(savedUser.getId()); 
            studentRepository.save(student);
        }

        try {
            emailService.sendEmail(user.getEmail(), user.getName());
        } catch (Exception e) {
            System.out.println("Email sending failed: " + e.getMessage());
        }

        response.put("message", "User Registered Successfully ✅");
        return response;
    }

  
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody User request) {

        Map<String, Object> response = new HashMap<>();

        Optional<User> optionalUser = repo.findByEmail(request.getEmail());

        if (optionalUser.isEmpty()) {
            response.put("message", "User not found ❌");
            return response;
        }

        User user = optionalUser.get();

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            response.put("message", "Invalid password ❌");
            return response;
        }

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole());

        response.put("token", token);
        response.put("role", user.getRole());
        response.put("id", user.getId());
        response.put("email", user.getEmail());
        response.put("name", user.getName()); 

        if ("STUDENT".equalsIgnoreCase(user.getRole())) {
            studentRepository.findByUserId(user.getId()).ifPresent(student -> {
                response.put("studentId", student.getId()); // ✅ real student table ID
            });
        }

        response.put("message", "Login successful ✅");
        return response;
    }
}
