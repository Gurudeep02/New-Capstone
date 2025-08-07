package training.iqgateway.service;

import java.security.Policy;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import lombok.Data;
import training.iqgateway.entities.Appointment;
import training.iqgateway.entities.HealthCard;
import training.iqgateway.entities.HealthRecord;
import training.iqgateway.entities.HospitalAdmin;
import training.iqgateway.entities.HospitalAdmin.Agency;
import training.iqgateway.entities.Notification;
import training.iqgateway.repository.AppointmentRepository;
import training.iqgateway.repository.HealthCardRepository;
import training.iqgateway.repository.HealthRecordRepository;
import training.iqgateway.repository.HospitalRepository;

@Service
public class HospitalService {
	
	@Autowired
	HospitalRepository hospitalRepository;

	@Autowired
	RestTemplate restTemplate;
	
	@Autowired
	NotificationService notificationService;

	public List<Appointment> findAllAppointmentsByHospitalIdAndYear(String hospitalId, int year) {
		List<Appointment> appointments = restTemplate.getForObject(
				"http://localhost:9091/health/allAppointments/byHospitalIdAndYear/" + hospitalId + "/" + year,
				List.class);
		return appointments;
	}

	 public List<Appointment> findAllAppointmentsByHospitalIdAndYearAndStatus(
	            String hospitalId, int year, String status) {
	        
	        String url = String.format(
	            "http://localhost:9091/health/allAppointmentsByHospitalIdAndYearAndStatus/"+"/"+
	            hospitalId+"/"+ year+"/"+ status);
	        
	        return restTemplate.getForObject(url, List.class);
	    }

//	public List<Appointment> findAllAppointmentsByEmployeeId(String employeeId) {
//		Appointment[] appointments = restTemplate
//				.getForObject("http://localhost:9091/health/allAppointments/" + employeeId, Appointment[].class);
//		return List.of(appointments);
//	}


	public List<Appointment> findAllAppointmentsByHealthCardIdAndYear(String healthCardId, int year) {
		List<Appointment>  appointments = restTemplate.getForObject(
				"http://localhost:9091/health/allAppointments/byHealthCardId/" + healthCardId + "/" + year,
			List.class);
		return appointments;
	}

	public List<Appointment> findAppointmentByHealthCardAndYearAndStatus(String healthCardId, String status, int year) {
		String url = "http://localhost:9091/health/getAppointmentByHealthCardIdAndStatus/"
						+ healthCardId + "/" + status + "/" + year;
		System.out.println("Fetching appointment from URL: " + url);
		List<Appointment> appointment = restTemplate.getForObject(url, List.class);
		System.out.println("Appointment found: " + appointment);
		return appointment;
	}

//	public List<HealthRecord> findAllHealthRecordsByEmployeeId(String employeeId) {
//		HealthRecord[] healthRecords = restTemplate.getForObject(
//				"http://localhost:9091/healthrecord/getHealthRecordByEmployeeId/" + employeeId, HealthRecord[].class);
//		return List.of(healthRecords);
//	}

	public HealthRecord findHealthRecordByAppointmentId(String appointmentId) {
		HealthRecord healthRecords = restTemplate.getForObject(
				"http://localhost:9091/healthrecord/getHealthRecordByAppointmentId/" + appointmentId,
				HealthRecord.class);
		return healthRecords;
	}

	public List<HealthRecord> findAllHealthRecordsByHospitalId(String hospitalId) {
		HealthRecord[] healthRecords = restTemplate.getForObject(
				"http://localhost:9091/healthrecord/getAllByHospitalId/" + hospitalId, HealthRecord[].class);
		return List.of(healthRecords);
	}
	

	public HealthRecord addHealthRecord(HealthRecord record) {
		System.out.println("Entered into the add method of HospitalService: " + record);
		System.out.println("Health Record to be added: " + record.getTestDate());
		return restTemplate.postForObject("http://localhost:9091/healthrecord/addHealthRecord", record,
				HealthRecord.class);
	}

	public HealthRecord addDocuments(String appointmentId, HealthRecord.Document document) {
	    HttpEntity<HealthRecord.Document> request = new HttpEntity<>(document);
	    ResponseEntity<HealthRecord> response = restTemplate.exchange(
	        "http://localhost:9091/healthrecord/addDocuments/" + appointmentId,
	        HttpMethod.PUT,
	        request,
	        HealthRecord.class
	    );
	    return response.getBody();
	}

	public Appointment findAppointmentByAppointmentId(String appointmentId) {
		// TODO Auto-generated method stub
		Appointment appointment = restTemplate.getForObject(
				"http://localhost:9091/health/getAppointment/" + appointmentId, Appointment.class);
		return appointment;
	}

	public Optional<HospitalAdmin> getHospitalById(String hospitalId) {
		// TODO Auto-generated method stub
		return hospitalRepository.findByHospitalId(hospitalId);
	}

	public HospitalAdmin addHospital(HospitalAdmin hospitalAdmin) {
		// TODO Auto-generated method stub
		return hospitalRepository.save(hospitalAdmin);
	}
	
	
	public List<HospitalAdmin> getAllHospitalsByPolicyId(String policyId) {
	    return hospitalRepository.findAll().stream()
	        .filter(hospital -> hospital.getAgencies().stream()
	            .anyMatch(agency -> agency.getPolicies().contains(policyId)))
	        .toList();
	}

	public Appointment changeStatusOfAppointment(
	        String appointmentId,
	        String newStatus,
	        String historyStatus,
	        String updatedBy,
	        String reason) {

	    StatusUpdateRequest request = new StatusUpdateRequest();
	    request.setNewStatus(newStatus);
	    request.setHistoryStatus(historyStatus);
	    request.setUpdatedBy(updatedBy);
	    request.setReason(reason);

	    String url = "http://localhost:9091/health/appointments/{appointmentId}/status";
	    ResponseEntity<Appointment> response =
	            restTemplate.exchange(url, HttpMethod.PUT, new HttpEntity<>(request),
	                    Appointment.class, appointmentId);

	    if (response.getStatusCode().is2xxSuccessful() && response.hasBody()) {
	        Appointment updatedAppointment = response.getBody();
	        updatedAppointment.setUpdatedAt(LocalDateTime.now());

	        // Convert Appointment.StatusHistory to Notification.StatusHistory
	        List<Notification.StatusHistory> notifHist = convertStatusHistory(updatedAppointment.getStatusHistory());

	        Notification notification = new Notification();
	        notification.setEmployeeId(updatedAppointment.getEmployeeId());
	        notification.setAppointmentId(updatedAppointment.getAppointmentId());
	        notification.setRead(false);
	        notification.setCreatedAt(LocalDateTime.now());
	        notification.setStatusHistory(notifHist);

	        // Set fields based on newStatus
	        notification.setType("appointment");
	        switch (newStatus) {
	            case "CONFIRMED":
	                notification.setTitle("Appointment Confirmed");
	                notification.setMessage("Your appointment at " + updatedAppointment.getHospitalId() + " has been confirmed.");
	                break;
	            case "PENDING":
	                notification.setTitle("Appointment Referred to Agency");
	                notification.setMessage("Your appointment has been sent to the agency for processing.");
	                break;
	            case "APPROVED":
	                notification.setTitle("Appointment Approved");
	                notification.setMessage("Your appointment at " + updatedAppointment.getHospitalId() + " has been approved by the agency.");
	                break;
	            case "REJECTED":
	                notification.setTitle("Appointment Rejected");
	                notification.setMessage("Your appointment at " + updatedAppointment.getHospitalId() + " has been rejected by the agency.");
	                break;
	            default:
	                notification.setTitle("Appointment Status Updated");
	                notification.setMessage("Your appointment status was updated to " + newStatus + ".");
	                break;
	        }

	        notificationService.saveNotification(notification);

	        return updatedAppointment;
	    }
	    return null;
	}
			
			@Data
			private static class StatusUpdateRequest {
			private String newStatus;
			private String historyStatus;
			private String updatedBy;
			private String reason;
			}
			
			
			private static List<Notification.StatusHistory> convertStatusHistory(List<Appointment.StatusHistory> appointmentStatusHistory) {
			    if (appointmentStatusHistory == null) return null;
			    return appointmentStatusHistory.stream().map(ash -> {
			        Notification.StatusHistory nsh = new Notification.StatusHistory();
			        nsh.setStatus(ash.getStatus());
			        nsh.setUpdatedBy(ash.getUpdatedBy());
			        nsh.setReason(ash.getReason());
			        nsh.setTimestamp(ash.getTimestamp());
			        return nsh;
			    }).collect(java.util.stream.Collectors.toList());
			}
			
			public List<HospitalAdmin.Agency> getAllAgenciesByHospitalId(String hospitalId) {
				// TODO Auto-generated method stub
				Optional<HospitalAdmin> hospital = hospitalRepository.findByHospitalId(hospitalId);
				if (hospital != null) {
					return hospital.get().getAgencies();
				}
				return Arrays.asList();
			}

			public List<training.iqgateway.entities.Policy> getAllPoliciesByAgencies(List<Agency> agencies) {
			    RestTemplate restTemplate = new RestTemplate();
			    List<training.iqgateway.entities.Policy> policyList = new ArrayList();

			    for (Agency agency : agencies) {
			        List<String> policyIds = agency.getPolicies(); // Assuming getPolicies returns List<String>
			        for (String policyId : policyIds) {
			            training.iqgateway.entities.Policy policy = restTemplate.getForObject("http://localhost:9094/policy/" + policyId, training.iqgateway.entities.Policy.class);
			            if (policy != null) {
			                policyList.add(policy);
			            }
			        }
			    }
			    return policyList;
			}

			public training.iqgateway.entities.Policy getPolicyById(String policyId) {
				// TODO Auto-generated method stub
				return restTemplate.getForObject("http://localhost:9094/policy/" + policyId, training.iqgateway.entities.Policy.class);
			}

			public HealthCard updateHealthCard(String appointmentId) {
				// TODO Auto-generated method stub
				Appointment appointment = findAppointmentByAppointmentId(appointmentId);
				if (appointment != null) {
//				   	restTemplate.getForObject("http://localhost:9096/employee/getEmployeeById/" + appointment.getEmployeeId(), Employee.class);
				}
				return null;
			}

			 public HealthCard getAllHealthCardsByEmployeeId(String employeeId) {

				    System.out.println("Fetching health cards for employee ID: " + employeeId);
			        String url = "http://localhost:9091/healthcard/getAllHealthCardsByEmployeeId/" + employeeId;

			        ResponseEntity<HealthCard> response = restTemplate.exchange(
			            url,
			            HttpMethod.GET,
			            null,
			            new ParameterizedTypeReference<HealthCard>() {}
			        );

			        HealthCard healthCards = response.getBody();
			        return healthCards;
			    }
			
			
			public HealthCard updateHealthCard(String healthCardNo, boolean status) {
			    String url = "http://localhost:9091/healthcard/updateHealthCardStatus/{healthCardNo}/{status}";

			    ResponseEntity<HealthCard> response = restTemplate.exchange(
			        url,
			        HttpMethod.PUT,
			        null,
			        HealthCard.class,
			        healthCardNo,
			        status
			    );

			    return response.getBody();
			}

}
