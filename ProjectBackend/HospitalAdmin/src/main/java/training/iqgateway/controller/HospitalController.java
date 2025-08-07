package training.iqgateway.controller;

import java.security.Policy;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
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
import training.iqgateway.entities.HealthRecord;
import training.iqgateway.entities.HospitalAdmin;
import training.iqgateway.service.HospitalService;

@RestController
@RequestMapping("/hospital")
public class HospitalController {
	
	@Autowired
	HospitalService hospitalService;
	
	@GetMapping("/allAppointments/byHospitalIdAndYear/{hospitalId}/{year}")
	public ResponseEntity<List<Appointment>> getAllAppointmentsByHospitalIdAndYear(@PathVariable("hospitalId") String hospitalId, @PathVariable("year")int year) {
		List<Appointment> appointments = hospitalService.findAllAppointmentsByHospitalIdAndYear(hospitalId, year);
		if(appointments.isEmpty()) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(appointments);
	}
	
	@GetMapping("/allAppointments/byHospitalIdAndYearAndStatus/{hospitalId}/{year}/{status}")
	public ResponseEntity<List<Appointment>> getAllAppointmentsByHospitalIdAndYearAndStatus(
			@PathVariable("hospitalId") String hospitalId, @PathVariable("year") int year,
			@PathVariable("status") String status) {
		List<Appointment> appointments = hospitalService.findAllAppointmentsByHospitalIdAndYearAndStatus(hospitalId, year, status);
		if (appointments.isEmpty()) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(appointments);
	}
	
	@GetMapping("/allAppointments/byHealthCardIdAndYear/{healthCardId}/{year}")
	public ResponseEntity<List<Appointment>> getAllAppointmentsByHealthCardIdAndYear(
			@PathVariable("healthCardId") String healthCardId, @PathVariable("year") int year) {
		List<Appointment> appointments = hospitalService.findAllAppointmentsByHealthCardIdAndYear(healthCardId, year);
		if (appointments.isEmpty()) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(appointments);
	}
	
	@GetMapping("/allAppointments/getAppointmentByHealthCardIdAndStatus/{healthCardId}/{status}/{year}")
	public ResponseEntity<List<Appointment>> getAppointmentByHealthCardIdAndStatus(
			@PathVariable("healthCardId") String healthCardId, @PathVariable("status") String status,
			@PathVariable("year") int year) {
		List<Appointment> appointment = hospitalService.findAppointmentByHealthCardAndYearAndStatus(healthCardId, status, year);
		if (appointment == null) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(appointment);
	}
	
	@GetMapping("/healthRecords/byAppointmentId/{appointmentId}")
	public ResponseEntity<HealthRecord> getHealthRecordByAppointmentId(@PathVariable("appointmentId") String appointmentId) {
		HealthRecord healthRecord = hospitalService.findHealthRecordByAppointmentId(appointmentId);
		if (healthRecord == null) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(healthRecord);
	}
	
	@GetMapping("/healthRecords/byHospitalId/{hospitalId}")
	public ResponseEntity<List<HealthRecord>> getAllHealthRecordsByHospitalId(@PathVariable("hospitalId") String hospitalId) {
		List<HealthRecord> healthRecords = hospitalService.findAllHealthRecordsByHospitalId(hospitalId);
		if (healthRecords.isEmpty()) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(healthRecords);
	}
	
	@PostMapping("/addHealthRecord")
	public ResponseEntity<HealthRecord> addHealthRecord(@RequestBody HealthRecord record) {
		System.out.println("Entered into the add method of HospitalController" + record);
		HealthRecord createdRecord = hospitalService.addHealthRecord(record);
		if (createdRecord == null) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(createdRecord);
	}
	
	@GetMapping("/getAppointmentByAppointmentId/{appointmentId}")
	public ResponseEntity<Appointment> getAppointmentByAppointmentId(@PathVariable("appointmentId") String appointmentId) {
		Appointment appointment = hospitalService.findAppointmentByAppointmentId(appointmentId);
		if (appointment == null) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(appointment);
	}
	
	@PutMapping("/addDocuments/{appointmentId}")
	public ResponseEntity<HealthRecord> addDocuments(@PathVariable("appointmentId") String appointmentId, 
			@RequestBody HealthRecord.Document document) {
		HealthRecord updatedRecord = hospitalService.addDocuments(appointmentId, document);
		if (updatedRecord == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(updatedRecord);
	}
	
	@GetMapping("/getHospitalById/{hospitalId}")
	public ResponseEntity<HospitalAdmin> getHospitalById(@PathVariable("hospitalId") String hospitalId) {
		Optional<HospitalAdmin> hospital = hospitalService.getHospitalById(hospitalId);
		if (hospital == null) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(hospital.get());
	}
	
	@PostMapping("/addHospital")
	public ResponseEntity<HospitalAdmin> addHospital(@RequestBody HospitalAdmin hospitalAdmin) {
		HospitalAdmin createdHospital = hospitalService.addHospital(hospitalAdmin);
		if (createdHospital == null) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(createdHospital);
	}
	
	@GetMapping("/getAllHospitals/{policyId}")
	public ResponseEntity<List<HospitalAdmin>> getAllHospitalsByPolicyId(@PathVariable("policyId") String policyId) {
		List<HospitalAdmin> hospitals = hospitalService.getAllHospitalsByPolicyId(policyId);
		if (hospitals.isEmpty()) {
			return ResponseEntity.noContent().build();
		}	
		return ResponseEntity.ok(hospitals);
	}
	
	@PutMapping("/appointments/{appointmentId}/status")
	public ResponseEntity<Appointment> updateAppointmentStatus(
	    @PathVariable String appointmentId,
	    @RequestBody StatusUpdateRequest request) {

	    Appointment updated = hospitalService.changeStatusOfAppointment(
	        appointmentId,
	        request.getNewStatus(),
	        request.getHistoryStatus(),
	        request.getUpdatedBy(),
	        request.getReason()
	    );
	    return ResponseEntity.ok(updated);
	}
	@Data
	private static class StatusUpdateRequest {
	private String newStatus;
	private String historyStatus;
	private String updatedBy;
	private String reason;
	}
	 @GetMapping("/agencies/byHospitalId/{hospitalId}")
	    public ResponseEntity<List<HospitalAdmin.Agency>> getAllAgenciesByHospitalId(
	            @PathVariable("hospitalId") String hospitalId) {
		 System.out.println("Entered into the getAllAgenciesByHospitalId method of HospitalController with hospitalId: " + hospitalId);
	        List<HospitalAdmin.Agency> agencies = hospitalService.getAllAgenciesByHospitalId(hospitalId);
	        if (agencies.isEmpty()) {
	            return ResponseEntity.noContent().build();
	        }
	        return ResponseEntity.ok(agencies);
	    }

	    // 2. Get policy details by policyId
	    @GetMapping("/policy/{policyId}")
	    public ResponseEntity<training.iqgateway.entities.Policy> getPolicyById(@PathVariable("policyId") String policyId) {
	    	training.iqgateway.entities.Policy policy = hospitalService.getPolicyById(policyId);
	        if (policy == null) {
	            return ResponseEntity.notFound().build();
	        }
	        return ResponseEntity.ok(policy);
	    }
	
//	@GetMapping("/policies/byAgencies")
//	public ResponseEntity<List<Policy>> getAllPoliciesByAgencies(@RequestParam("agencyIds") List<HospitalAdmin.Agency> agencies) {
//		List<Policy> policies = hospitalService.getAllPoliciesByAgencies(agencies);
//		if (policies.isEmpty()) {
//			return ResponseEntity.noContent().build();
//		}
//		return ResponseEntity.ok(policies);
//	}
	    
	    public ResponseEntity<HealthCard> updateHealthCard(String appointmentId){
	    		        HealthCard updatedHealthCard = hospitalService.updateHealthCard(appointmentId);
	        if (updatedHealthCard == null) {
	            return ResponseEntity.notFound().build();
	        }
	        return ResponseEntity.ok(updatedHealthCard);
	    }
	    
	    @GetMapping("/healthCard/{employeeId}")
	    public ResponseEntity<HealthCard> getHealthCardById(@PathVariable("employeeId") String employeeId) {
	    	HealthCard healthCard = hospitalService.getAllHealthCardsByEmployeeId(employeeId);
	        if (healthCard == null) {
	            return ResponseEntity.notFound().build();
	        }
	        return ResponseEntity.ok(healthCard);
	    }
	    
	    @PutMapping("/healthCard/{healthCardNo}/status/{status}")
	    public ResponseEntity<HealthCard> updateHealthCardStatus(
	            @PathVariable("healthCardNo") String healthCardNo,
	            @PathVariable("status") boolean status) {
	        HealthCard updatedHealthCard = hospitalService.updateHealthCard(healthCardNo, status);
	        if (updatedHealthCard == null) {
	            return ResponseEntity.notFound().build();
	        }
	        return ResponseEntity.ok(updatedHealthCard);
	    }
	
}
