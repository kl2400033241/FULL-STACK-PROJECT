package com.naveen.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.naveen.model.Student;
import com.naveen.repository.StudentRepository;

@Service
public class StudentService {

    @Autowired
    private StudentRepository repo;

    // get all students
    public List<Student> getAllStudents() {
        return repo.findAll();
    }

    // save student
    public Student saveStudent(Student s) {
        return repo.save(s);
    }

    // delete student
    public void deleteStudent(Long id) {
        repo.deleteById(id);
    }
}