package com.naveen.controller;

import java.util.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.naveen.model.Submission;
import com.naveen.model.Student;
import com.naveen.repository.StudentRepository;
import com.naveen.service.SubmissionService;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "http://localhost:5173")
public class AnalyticsController {

    @Autowired
    private SubmissionService service;

    @Autowired
    private StudentRepository studentRepository;

    // 👨‍🏫 TEACHER ANALYTICS
    @GetMapping
    public Map<String, Object> getAnalytics() {

        List<Submission> submissions = service.getAll();

        Map<Long, List<Integer>> studentMarks = new HashMap<>();
        Map<String, List<Integer>> subjectMarks = new HashMap<>();

        for (Submission s : submissions) {
            if (s.getMarks() != null) {
                studentMarks.computeIfAbsent(s.getStudentId(), k -> new ArrayList<>()).add(s.getMarks());
                subjectMarks.computeIfAbsent("General", k -> new ArrayList<>()).add(s.getMarks());
            }
        }

        List<String> labels = new ArrayList<>();
        List<Double> averages = new ArrayList<>();

        List<Long> sortedIds = new ArrayList<>(studentMarks.keySet());
        Collections.sort(sortedIds);

        for (Long studentId : sortedIds) {
            List<Integer> marks = studentMarks.get(studentId);
            double avg = marks.stream().mapToInt(i -> i).average().orElse(0);

            Optional<Student> studentOpt = studentRepository.findById(studentId);
            String studentName = studentOpt.map(Student::getName).orElse("Student " + studentId);

            labels.add(studentName);
            averages.add(avg);
        }

        List<String> subjectLabels = new ArrayList<>();
        List<Double> subjectAverages = new ArrayList<>();

        for (String subject : subjectMarks.keySet()) {
            List<Integer> marks = subjectMarks.get(subject);
            double avg = marks.stream().mapToInt(i -> i).average().orElse(0);
            subjectLabels.add(subject);
            subjectAverages.add(avg);
        }

        Map<String, Object> result = new HashMap<>();
        result.put("labels", labels);
        result.put("averages", averages);
        result.put("subjectLabels", subjectLabels);
        result.put("subjectAverages", subjectAverages);

        return result;
    }

    // 👨‍🎓 STUDENT ANALYTICS — accepts studentId (from student table)
    @GetMapping("/student/{studentId}")
    public Map<String, Object> getStudentAnalytics(@PathVariable Long studentId) {

        List<Submission> submissions = service.getAll();

        List<String> labels = new ArrayList<>();
        List<Integer> marks = new ArrayList<>();

        for (Submission s : submissions) {
            if (s.getStudentId().equals(studentId) && s.getMarks() != null) {
                labels.add("Assignment " + s.getAssignmentId());
                marks.add(s.getMarks());
            }
        }

        Map<String, Object> result = new HashMap<>();
        result.put("labels", labels);
        result.put("marks", marks);

        return result;
    }

    // ✅ NEW: Student analytics by userId — resolves userId→studentId automatically
    @GetMapping("/user/{userId}")
    public Map<String, Object> getAnalyticsByUserId(@PathVariable Long userId) {

        Optional<Student> studentOpt = studentRepository.findByUserId(userId);

        if (studentOpt.isEmpty()) {
            Map<String, Object> empty = new HashMap<>();
            empty.put("labels", List.of());
            empty.put("marks", List.of());
            return empty;
        }

        return getStudentAnalytics(studentOpt.get().getId());
    }
}
