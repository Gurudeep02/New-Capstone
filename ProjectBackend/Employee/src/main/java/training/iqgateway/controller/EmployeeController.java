package training.iqgateway.controller;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import training.iqgateway.entity.Appointment;

import training.iqgateway.entity.*;
import training.iqgateway.service.EmployeeService;

@RestController
@RequestMapping("/employee")
public class EmployeeController {

    @Autowired
    EmployeeService employeeService;

    @GetMapping("/getAppointments/{employeeId}")
    public ResponseEntity<List<Appointment>> getAppointmentsByEmployeeId(@PathVariable String employeeId) {
        List<Appointment> appointments = employeeService.getAppointmentsByEmployeeId(employeeId);
        if (appointments == null || appointments.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(appointments);
    }

    @GetMapping("/getAllHospitals/{policyId}")
    public ResponseEntity<List<HospitalAdmin>> getAllHospitalsByPolicyId(@PathVariable String policyId) {
        List<HospitalAdmin> hospitals = employeeService.getAllHospitalByPolicyId(policyId);
        if (hospitals == null || hospitals.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(hospitals);
    }

    @GetMapping("/getAppointment/{appointmentId}")
    public ResponseEntity<Appointment> getAppointment(@PathVariable String appointmentId) {
        Appointment appointment = employeeService.getAppointmentById(appointmentId);
        if (appointment == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(appointment);
    }

    @GetMapping("/changeStatusOfAppointment/{appointmentId}/{newStatus}/{historyStatus}/{updatedBy}/{reason}")
    public ResponseEntity<Appointment> changeStatusOfAppointment(@PathVariable String appointmentId,
            @PathVariable String newStatus, @PathVariable String historyStatus, @PathVariable String updatedBy,
            @PathVariable String reason) {
        Appointment appointment = employeeService.changeStatusOfAppointment(appointmentId, newStatus, historyStatus,
                updatedBy, reason);
        if (appointment == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(appointment);
    }

    @GetMapping("/getHealthCard/{healthCardId}")
    public ResponseEntity<HealthCard.Document> getHealthCard(@PathVariable("healthCardId") String healthCardId) {
        HealthCard.Document document = employeeService.getDocuments(healthCardId);
        if (document == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(document);
    }

    @GetMapping("/getHealthRecord/{employeeId}")
    public ResponseEntity<List<HealthRecord>> getHealthRecord(@PathVariable String employeeId) {
        List<HealthRecord> records = employeeService.getAllHealthRecordsByEmployeeId(employeeId);
        if (records == null || records.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(records);
    }

    @GetMapping("/getAllAppointmentsByHealthCardId/{healthCardId}/{year}")
    public ResponseEntity<List<Appointment>> getAllAppointmentsByHealthCardId(@PathVariable String healthCardId,
            @PathVariable int year) {
        List<Appointment> appointments = employeeService.getAllAppointmentsByHealthCardAndByYear(healthCardId, year);
        if (appointments == null || appointments.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(appointments);
    }

    @GetMapping("/getAllAppointmentsByEmployeeId/{employeeId}/{year}")
    public ResponseEntity<List<Appointment>> getAllAppointmentsByEmployeeIdAndYear(@PathVariable String employeeId,
            @PathVariable int year) {
        List<Appointment> appointments = employeeService.getAllAppointmentsByEmployeeIdAndByYear(employeeId, year);
        if (appointments == null || appointments.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(appointments);
    }

    @GetMapping("/getEmployeeByEmail/{email}")
    public ResponseEntity<Employee> getEmployeeByEmail(@PathVariable String email) {
        Employee employee = employeeService.getEmployeeByEmail(email);
        if (employee == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(employee);
    }

    @PostMapping("/addAppointment/{hospitalId}/{employeeId}")
    public ResponseEntity<Appointment> addAppointment(@RequestBody Appointment appointment,
            @PathVariable("hospitalId") String hospitalId, @PathVariable("employeeId") String employeeId) {
        System.out.println("Employee Controller: ....");
    	
        Appointment created = employeeService.addAppointment(appointment, hospitalId, employeeId);
        
        if (created == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(created);
    }

    @GetMapping("/getEmployeeById/{employeeId}")
    public ResponseEntity<Employee> getEmployeeById(@PathVariable String employeeId) {
        Employee employee = employeeService.getEmployeeById(employeeId);
        if (employee == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(employee);
    }

    @PutMapping("/addPolicyToEmployee/{employeeId}")
    public ResponseEntity<Employee> addPolicyToEmployee(@PathVariable("employeeId") String employeeId,
            @RequestBody Employee.PolicyEntry policyEntry) {
        Employee employee = employeeService.addPolicyToEmployee(employeeId, policyEntry);
        if (employee == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(employee);
    }

    @GetMapping("/getAllEmployees")
    public ResponseEntity<List<Employee>> getAllEmployees() {
        List<Employee> employees = employeeService.getAllEmployees();
        if (employees == null || employees.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(employees);
    }

    @PutMapping("/updateBooking/{appointmentId}/{bookingDate}/{bookingTime}")
    public ResponseEntity<Appointment> updateBooking(@PathVariable String appointmentId,
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate bookingDate,
            @PathVariable @DateTimeFormat(pattern = "HH:mm") LocalTime bookingTime) {

        LocalDateTime bookingDateTime = LocalDateTime.of(bookingDate, bookingTime);

        Appointment updated = employeeService.updateBooking(appointmentId, bookingDateTime);
        if (updated == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(updated);
    }
}
