package training.iqgateway.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import training.iqgateway.entities.HealthRecord;
import training.iqgateway.service.HealthRecordService;

@RestController
@RequestMapping("/healthrecord")
public class HealthRecordController {
	@Autowired
	HealthRecordService healthRecordService;
	
	
	@PostMapping("/addHealthRecord")
	public ResponseEntity<HealthRecord> addHealthRecord(@RequestBody HealthRecord record) {
		System.out.println("Received Health Record: " + record);
		HealthRecord healthRecord = healthRecordService.saveRecord(record);
		if (healthRecord == null) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(healthRecord);
	}
	
	@GetMapping("/getHealthRecordByEmployeeId/{employeeId}")
	public ResponseEntity<List<HealthRecord>> fetchHealthRecordById(@PathVariable("employeeId") String employeeId) {
		List<HealthRecord> healthRecord = healthRecordService.getAllByEmployeeId(employeeId);
		if (healthRecord == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(healthRecord);
	}
	
	@GetMapping("/getHealthRecordByAppointmentId/{appointmentId}")
	public ResponseEntity<HealthRecord> fetchHealthRecordByEmployeeId(@PathVariable("appointmentId") String appointmentId) {
		HealthRecord healthRecord = healthRecordService.getByAppointmentId(appointmentId);
		if (healthRecord == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(healthRecord);
	}
	
	@GetMapping("/getAllHealthRecords")
	public ResponseEntity<List<HealthRecord>> fetchAllHealthRecords() {
		List<HealthRecord> healthRecords = healthRecordService.getAllHealthRecords();
		if (healthRecords.isEmpty()) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(healthRecords);
	}
	
	@GetMapping("/getAllByHospitalId/{hospitalId}")
	public ResponseEntity<List<HealthRecord>> fetchAllByHospitalId(@PathVariable("hospitalId") String hospitalId) {
		List<HealthRecord> healthRecords = healthRecordService.getAllByHospitalId(hospitalId);
		if (healthRecords.isEmpty()) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(healthRecords);
	}
	
	@PutMapping("/addDocuments/{appointmentId}")
	public ResponseEntity<HealthRecord> addDocuments(@PathVariable("appointmentId") String appointmentId, @RequestBody HealthRecord.Document document) {
		HealthRecord healthRecord = healthRecordService.addDocuments(appointmentId, document);
		if (healthRecord == null) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(healthRecord);
	}
	
}
