
package com.learning.infinite_scroll;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.learning.infinite_scroll.employee.Employee;
import com.learning.infinite_scroll.employee.EmployeePageResponse;
import com.learning.infinite_scroll.employee.EmployeeService;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    @GetMapping
    public List<Employee> getAllEmployees() {
        return employeeService.getAllEmployees();
    }

    @PostMapping
    public Employee createEmployee(@RequestBody Employee employee) {
        return employeeService.createEmployee(employee);
    }

    @GetMapping("/cursor")
    public EmployeePageResponse getEmployeesByCursor(
            @RequestParam(defaultValue = "0") Long cursor,
            @RequestParam(defaultValue = "2") int limit
    ) {
        return employeeService.getEmployeesByCursor(cursor, limit);
    }
}
