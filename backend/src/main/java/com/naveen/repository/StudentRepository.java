package com.naveen.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.naveen.model.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {

    // ✅ Find student by their User account ID
    Optional<Student> findByUserId(Long userId);
}
