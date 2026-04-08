package com.naveen.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.naveen.model.Attendance;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    List<Attendance> findByStudentId(Long studentId);
}