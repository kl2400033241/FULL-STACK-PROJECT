package com.naveen.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.naveen.model.Attendance;
import com.naveen.repository.AttendanceRepository;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository repo;

    public Attendance save(Attendance a) {
        return repo.save(a);
    }

    public List<Attendance> saveAll(List<Attendance> list) {
        return repo.saveAll(list);
    }

    public List<Attendance> getByStudentId(Long id) {
        return repo.findByStudentId(id);
    }
}