package training.iqgateway.controller;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import lombok.Data;
import training.iqgateway.entities.Appointment;
import training.iqgateway.entities.HealthCard;
import training.iqgateway.service.AppointmentService;

@RestController
@RequestMapping("/health")
public class AppointmentController {
	
	@Autowired
	AppointmentService appointmentService;
	
	
	
	// From here it will contain all the endpoints related to appointments
	
	@PostMapping("/addAppointment")
	public ResponseEntity<Appointment> addAppointment(@RequestBody Appointment appointment) {
		
		Appointment savedAppointment = appointmentService.addAppointment(appointment);
		
		if(savedAppointment == null) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(savedAppointment);
	}
	
	
	@GetMapping("/allAppoinments")
	public ResponseEntity<List<Appointment>> fetchAllAppointments(){
		List<Appointment> appointments = appointmentService.getAllAppointments();
		if(appointments.isEmpty()) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(appointments);
	}
	
	@GetMapping("/allAppointments/byYear/{year}")
	public ResponseEntity<List<Appointment>> fetchAllAppointmentsByYear(@PathVariable("year") int year){
		List<Appointment> appointments = appointmentService.getAppointmentsByBookingYear(year);
		if(appointments.isEmpty()) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(appointments);
	}
	
	@GetMapping("/allAppointments/{employeeId}")
	public ResponseEntity<List<Appointment>> fetchAllAppointmentsByEmployeeId(@PathVariable("employeeId")String employeeId){
		List<Appointment> appointments = appointmentService.getAllAppointmentsByEmployeeId(employeeId);
		if(appointments.isEmpty()) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(appointments);
	}
	
	@GetMapping("/allAppointments/byStatus/{status}")
	public ResponseEntity<List<Appointment>> fetchAllAppointmentsByStatus(@PathVariable("status")String status){
		List<Appointment> appointments = appointmentService.getAllAppointmentsByStatus(status);
		if(appointments.isEmpty()) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(appointments);
	}
	
	@GetMapping("/allAppoinments/byHospitalId/{hospitalId}")
	public ResponseEntity<List<Appointment>> fetchAllAppointmentsByHospital(@PathVariable("hospitalId")String hospitalId){
		List<Appointment> appointments = appointmentService.getAllAppointmentsByHospital(hospitalId);
		if(appointments.isEmpty()) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(appointments);
	}
	
	@GetMapping("/allAppointments/byHospitalIdAndYear/{hospitalId}/{year}")
	public ResponseEntity<List<Appointment>> fetchAllAppointmentsByHospitalAndYear(@PathVariable("hospitalId")String hospitalId, @PathVariable("year")int year){
		List<Appointment> appointments = appointmentService.getAllAppointmentsByHospitalAndYear(hospitalId, year);
		if(appointments.isEmpty()) {
	        return ResponseEntity.notFound().build(); // Changed from badRequest to notFound for empty results
		}
		return ResponseEntity.ok(appointments);
	}
	
	@GetMapping("/allAppointments/byHealthCardId/{healthCardId}/{year}")
	public ResponseEntity<List<Appointment>> fetchAllAppointmentsByHealthCardId(@PathVariable("healthCardId")String healthCardId, @PathVariable("year") int year) {
		List<Appointment> appointments = appointmentService.getAllAppointmentsByHealthCardId(healthCardId,year);
		if(appointments.isEmpty()) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(appointments);
	}
	
	@PatchMapping("/addStatusHistory/{appointmentId}/year")
	public ResponseEntity<Appointment> addStatusHistory(@PathVariable("appointmentId")String appointmentId,@RequestParam int year, @RequestBody Appointment.StatusHistory statusHistory) {
		
		Appointment appointments = appointmentService.getAppointmentsByEmployeeIdAndBookingYear(appointmentId, year, statusHistory);
		
		
		if(appointments == null) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(appointments);
	}
	
	@PatchMapping("/modifyStatus/{appointmentId}")
	public ResponseEntity<Appointment> modifyStatus(@PathVariable("appointmentId")String appointmentId, @RequestParam String status) {
		
		Appointment appointment = appointmentService.modifyStatus(appointmentId, status);
		
		if(appointment == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(appointment);
	}
	
	
	
	@PatchMapping("/modifyVerificationStatus/{appointmentId}")
	public ResponseEntity<Appointment> modifyVerificationStatus(@PathVariable("appointmentId")String appointmentId, @RequestParam boolean status) {
		
		Appointment appointment = appointmentService.modifyVerificationStatus(appointmentId, status);
		if(appointment == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(appointment);
	}
	
	@GetMapping("/getAppointment/{appointmentId}")
	public ResponseEntity<Appointment> getAppointmentById(@PathVariable("appointmentId") String appointmentId) {
		Appointment appointment = appointmentService.getAppointmentById(appointmentId);
		if(appointment == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(appointment);
	}
	
	
	@GetMapping("/getAppointmentByHealthCardIdAndStatus/{healthCardId}/{status}/{year}")
	public ResponseEntity<List<Appointment>> getAppointmentByHealthCardIdAndStatus(
			@PathVariable("healthCardId") String healthCardId,
			@PathVariable("status") String status,
			@PathVariable("year") int year) {
		
		List<Appointment> appointment = appointmentService.getAllAppointmentsByHealthCardIdAndByStatus(healthCardId, status, year);
		
		if(appointment == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(appointment);
	}
	
	@GetMapping("/allAppointmentsByHospitalIdAndYearAndStatus/{hospitalId}/{year}/{status}")
	public ResponseEntity<List<Appointment>> getAllAppointmentsByHospitalIdAndYearAndStatus(
			@PathVariable("hospitalId") String hospitalId,
			@PathVariable("year") int year,
			@PathVariable("status") String status) {
		List<Appointment> appointments = appointmentService.getAllAppointmentsByHospitalIdAndYearAndStatus(hospitalId, year, status);
		if(appointments.isEmpty()) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(appointments);
	}
	
	@PutMapping("/appointments/{appointmentId}/status")
	public ResponseEntity<Appointment> updateAppointmentStatus(
            @PathVariable String appointmentId,
            @RequestBody StatusUpdateRequest request) {
        Appointment updated = appointmentService.updateStatus(
                appointmentId,
                request.getNewStatus(),
                request.getUpdatedBy(),
                request.getReason()
        );
        return ResponseEntity.ok(updated);
    }
	@Data
	static class StatusUpdateRequest {
	    private String newStatus;
	    private String historyStatus;
	    private String updatedBy;
	    private String reason;
	}
	
	
	@GetMapping("/getAllAppointmentsByEmployeeIdAndByYear/{employeeId}/{year}")
	public ResponseEntity<List<Appointment>> getAllAppointmentsByEmployeeIdAndByYear(
			@PathVariable("employeeId") String employeeId,
			@PathVariable("year") int year) {
		
		List<Appointment> appointments = appointmentService.getAllAppointmentsByEmployeeIdAndByYear(employeeId, year);
		
		if(appointments.isEmpty()) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(appointments);
	}
	

    @PutMapping("/updateBookingDate/{appointmentId}/{bookingDate}/{bookingTime}")
    public ResponseEntity<Appointment> updateBookingDate(
            @PathVariable("appointmentId") String appointmentId,
            @PathVariable @DateTimeFormat(iso=DateTimeFormat.ISO.DATE) LocalDate bookingDate,
            @PathVariable @DateTimeFormat(pattern = "HH:mm") LocalTime bookingTime) {

        LocalDateTime bookingDateTime = LocalDateTime.of(bookingDate, bookingTime);

        Appointment updatedAppointment = appointmentService.updateBookingDate(appointmentId, bookingDateTime, bookingDateTime);

        if (updatedAppointment == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(updatedAppointment);
    }

}
