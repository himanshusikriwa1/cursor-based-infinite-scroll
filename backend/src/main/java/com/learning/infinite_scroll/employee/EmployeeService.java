package com.learning.infinite_scroll.employee;

import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Employee createEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    public EmployeePageResponse getEmployeesByCursor(Long cursor, int limit) {

        // Fetch one extra record to check whether more data exists
        List<Employee> employees =
                employeeRepository.findByIdGreaterThanOrderByIdAsc(
                        cursor,
                        PageRequest.of(0, limit + 1)
                );

        // Check if more employees are available
        boolean hasMore = employees.size() > limit;

        // Remove the extra employee
        if (hasMore) {
            employees.remove(limit);
        }

        // Get the last employee ID
        Long nextCursor = employees.isEmpty()
                ? null
                : employees.get(employees.size() - 1).getId();

        return new EmployeePageResponse(
                employees,
                nextCursor,
                hasMore
        );
    }
}