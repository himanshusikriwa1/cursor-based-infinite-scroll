
package com.learning.infinite_scroll.employee;

import java.util.List;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    List<Employee> findByIdGreaterThanOrderByIdAsc(
            Long cursor,
            Pageable pageable
    );
}
