package training.iqgateway.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import com.fasterxml.jackson.databind.ObjectMapper;

import lombok.Data;
import training.iqgateway.entity.Appointment;
import training.iqgateway.entity.Employee;
import training.iqgateway.entity.HealthCard;
import training.iqgateway.entity.HealthRecord;
import training.iqgateway.entity.HospitalAdmin;
import training.iqgateway.entity.Notification;
import training.iqgateway.repository.EmployeeRepository;
import training.iqgateway.repository.NotificationRepository;

@Service
public class EmployeeService {

	@Autowired
	RestTemplate restTemplate;
	
	@Autowired
	NotificationRepository notificationRepository;

	@Autowired
	EmployeeRepository employeeRepository;

	@Autowired
    NotificationService notificationService;

	public List<Appointment> getAppointmentsByEmployeeId(String employeeId) {
	    String url = "http://localhost:9091/health/allAppointments/" + employeeId;

	    RestTemplate restTemplate = new RestTemplate();
	    try {
	        ResponseEntity<List<Appointment>> response = restTemplate.exchange(
	            url,
	            HttpMethod.GET,
	            null,
	            new ParameterizedTypeReference<List<Appointment>>() {}
	        );

	        List<Appointment> appointments = response.getBody();
	        if (appointments == null) {
	            return Collections.emptyList();
	        }

	        return appointments;
	    } catch (HttpClientErrorException.NotFound ex) {
	        // Handle 404 Not Found - return empty list or do any fallback logic here
	        return Collections.emptyList();
	    } 
	}

	public List<HospitalAdmin> getAllHospitalByPolicyId(String policyId) {
		// Assuming the Hospital service is available at this URL
		String url = "http://localhost:9093/hospital/getAllHospitals/" + policyId;

		// Fetching all hospitals associated with the given policy ID
		List<HospitalAdmin> hospitals = restTemplate.getForObject(url, List.class);

		return hospitals;
	}

//	public Appointment getAppointment(Appointment appointment) {
//		String url = "http://localhost:9091/health/addAppointment";
//
//		return restTemplate.postForObject(url, appointment, Appointment.class);
//	}

	
	
	public Appointment getAppointment(Appointment appointment) {
	    String url = "http://localhost:9091/health/addAppointment";
	    Appointment createdAppointment = restTemplate.postForObject(url, appointment, Appointment.class);

	    if (createdAppointment != null) {
	        Notification notification = new Notification();
	        notification.setEmployeeId(createdAppointment.getEmployeeId());
	        notification.setAppointmentId(createdAppointment.getAppointmentId());
	        notification.setTitle("Appointment Booked");
	        notification.setMessage(
	            "Your appointment has been successfully booked."
	        );
	        notification.setType("appointment");
	        notification.setRead(false);
	        notification.setCreatedAt(LocalDateTime.now());

	        // Convert status history list
	        notification.setStatusHistory(convertStatusHistory(createdAppointment.getStatusHistory()));
	        System.out.println("Notification: " + notification);
	        notificationService.saveNotification(notification);
	    }
	    return createdAppointment;
	}

	
	
	
	
	
//	public Appointment changeStatusOfAppointment(String appointmentId, String newStatus, String historyStatus,
//			String updatedBy, String reason) {
//
//		StatusUpdateRequest request = new StatusUpdateRequest();
//		request.setNewStatus(newStatus);
//		request.setHistoryStatus(historyStatus);
//		request.setUpdatedBy(updatedBy);
//		request.setReason(reason);
//
//		String url = "http://localhost:9091/health/appointments/{appointmentId}/status";
//
//		ResponseEntity<Appointment> response = restTemplate.exchange(url, HttpMethod.PUT, new HttpEntity<>(request),
//				Appointment.class, appointmentId);
//
//		if (response.getStatusCode().is2xxSuccessful() && response.hasBody()) {
//			Appointment updatedAppointment = response.getBody();
//			updatedAppointment.setUpdatedAt(LocalDateTime.now());
//			return updatedAppointment;
//		}
//		return null;
//	}
//
	@Data
	private static class StatusUpdateRequest {
		private String newStatus;
		private String historyStatus;
		private String updatedBy;
		private String reason;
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
	            case "SENT_TO_AGENCY":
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

	// Utility function (add to your service or as a private method)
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

	
	public List<HealthRecord> getAllHealthRecordsByEmployeeId(String employeeId) {
		String url = "http://localhost:9091/healthrecord/getHealthRecordByEmployeeId/" + employeeId;

		HealthRecord[] healthRecords = restTemplate.getForObject(url, HealthRecord[].class);
		return List.of(healthRecords);
	}

	public List<Appointment> getAllAppointmentsByHealthCardAndByYear(String healthCardId, int year) {
		String url = "http://localhost:9091/health/allAppointments/byHealthCardId/" + healthCardId + "/" + year;

		Appointment[] appointments = restTemplate.getForObject(url, Appointment[].class);

		return List.of(appointments);
	}

	public List<Appointment> getAllAppointmentsByHealthCardIdAndByStatus(String healthCardId, String status, int year) {
		String url = "http://localhost:9091/health/getAppointmentByHealthCardIdAndStatus/" + healthCardId + "/" + status
				+ "/" + year;

		Appointment[] appointments = restTemplate.getForObject(url, Appointment[].class);

		return List.of(appointments);
	}

	public HealthCard.Document getDocuments(String healthCardNo) {
		String url = "http://localhost:9091/healthcard/getDocuments/" + healthCardNo;

		HealthCard.Document document = restTemplate.getForObject(url, HealthCard.Document.class);

		return document;
	}

	public List<Appointment> getAllAppointmentsByEmployeeIdAndByYear(String employeeId, int year) {
		String url = "http://localhost:9091/health/getAllAppointmentsByEmployeeIdAndByYear/" + employeeId + "/" + year;

		Appointment[] appointments = restTemplate.getForObject(url, Appointment[].class);

		return List.of(appointments);
	}

	public Employee getEmployeeByEmail(String email) {
		return employeeRepository.findByEmail(email);
	}

	public Appointment getAppointmentById(String appointmentId) {
		String url = "http://localhost:9091/health/getAppointment/" + appointmentId;

		Appointment appointment = restTemplate.getForObject(url, Appointment.class);

		return appointment;
	}

	public Appointment addAppointment(Appointment appointment, String hospitalId, String employeeId) {
		// Set employee and hospital IDs
		appointment.setHospitalId(hospitalId);
		appointment.setEmployeeId(employeeId);

		// Fetch existing appointments
		List<Appointment> existingAppointments = getAppointmentsByEmployeeId(employeeId);

		// Check if all appointments are cancelled
		boolean allCancelled = true;
		if (existingAppointments != null && !existingAppointments.isEmpty()) {
			for (Appointment existingAppointment : existingAppointments) {
				if (!"CANCELLED".equalsIgnoreCase(existingAppointment.getStatus())) {
					allCancelled = false;
					break;
				}
			}
			if (!allCancelled) {
				return null; // Employee has active appointment(s), not allowed to book new one
			}
		}

		try {
			// Fetch health card
			String healthCardUrl = "http://localhost:9091/healthcard/getAllHealthCardsByEmployeeId/" + employeeId;
			HealthCard card = restTemplate.getForObject(healthCardUrl, HealthCard.class);

			if (card == null || card.getPackageCoverages() == null || card.getPackageCoverages().isEmpty()) {
				throw new RuntimeException("No health card or package coverages found for employee: " + employeeId);
			}

			// Find first unused package coverage and create appointment
			for (HealthCard.PackageCoverage coverage : card.getPackageCoverages()) {
				if (!coverage.isUtilized()) {
					String appointmentUrl = "http://localhost:9091/health/addAppointment";
					Appointment createdAppointment =  restTemplate.postForObject(appointmentUrl, appointment, Appointment.class);
					
					if (createdAppointment != null) {
				        Notification notification = new Notification();
				        notification.setEmployeeId(createdAppointment.getEmployeeId());
				        notification.setAppointmentId(createdAppointment.getAppointmentId());
				        notification.setTitle("Appointment Booked");
				        notification.setMessage(
				            "Your appointment at " + createdAppointment.getHospitalId() + 
				            " on " + createdAppointment.getBookingDate() + " has been successfully booked."
				        );
				        notification.setType("appointment");
				        notification.setRead(false);
				        notification.setCreatedAt(LocalDateTime.now());

				        // Convert status history list
				        notification.setStatusHistory(convertStatusHistory(createdAppointment.getStatusHistory()));
				        System.out.println("Notification: " + notification);
				        notificationService.saveNotification(notification);
				        
				        return createdAppointment;
				    }
				}
			}
			throw new RuntimeException("No available package coverage for employee: " + employeeId);
		} catch (Exception ex) {
			throw new RuntimeException("Failed to create appointment: " + ex.getMessage(), ex);
		}
	}

	
	
	
	private void createBookingNotification(Appointment appointment) {
	    Notification notification = new Notification();

    notification.setEmployeeId(appointment.getEmployeeId());
	    notification.setAppointmentId(appointment.getAppointmentId());
	    notification.setTitle("Appointment Booked");

	    String hospitalName = appointment.getHospitalId() != null ? appointment.getHospitalId() : "your hospital";
	    String bookingDate = appointment.getBookingDate() != null ? appointment.getBookingDate().toString() : "the selected date";

	    notification.setMessage("Your appointment at " + hospitalName + " on " + bookingDate + " has been successfully booked.");

	    // Optionally copy status history if available
	    
	    notification.setRead(false);
	    notification.setCreatedAt(LocalDateTime.now());

	    notificationRepository.save(notification);
	}
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	public Employee getEmployeeById(String employeeId) {
		return employeeRepository.findById(employeeId).orElse(null);
	}

//			public Employee addPolicyToEmployee(String employeeId, Employee.PolicyEntry policyEntry) {
//				Employee employee = employeeRepository.findById(employeeId).orElse(null);
//				if (employee != null) {
//					employee.getPolicies().clear();
//					employee.getPolicies().add(policyEntry);
//					employee.setUpdatedAt(LocalDateTime.now());
//					employeeRepository.save(employee);
//				}
//				return employee;
//			}

	public Employee addPolicyToEmployee(String employeeId, Employee.PolicyEntry policyEntry) {
		Employee employee = employeeRepository.findById(employeeId).orElse(null);
		if (employee == null)
			return null;

		// Clear old policies and add the new one (or modify as desired)
		if (employee.getPolicies() != null) {
			employee.getPolicies().clear();
		} else {
			employee.setPolicies(new ArrayList<>());
		}
		employee.getPolicies().add(policyEntry);
		employee.setUpdatedAt(LocalDateTime.now());
		employeeRepository.save(employee);

		// Find existing HealthCard for this employee
		HealthCard healthCard = restTemplate.getForObject(
				"http://localhost:9091/healthcard/getAllHealthCardsByEmployeeId/" + employeeId, HealthCard.class);

		if (healthCard == null) {
			// Create new HealthCard
			healthCard = buildHealthCard(employee, policyEntry);
			// Save via your REST call (or you could also persist directly if repository is
			// connected)
			try {
				ResponseEntity<HealthCard> response = restTemplate
						.postForEntity("http://localhost:9091/healthcard/addHealthCard", healthCard, HealthCard.class);
				if (!response.getStatusCode().is2xxSuccessful()) {
					System.err.println("Failed to create health card for employee: " + employeeId);
				}
			} catch (Exception e) {
				System.err.println("Error calling healthcard service: " + e.getMessage());
			}
		} else {
//			            updateHealthCardWithPolicy(healthCard, policyEntry);

			try {
				HttpEntity<Employee.PolicyEntry> requestEntity = new HttpEntity<>(policyEntry);
				ResponseEntity<HealthCard> response = restTemplate.exchange(
						"http://localhost:9091/healthcard/updatePackages/" + healthCard.getHealthCardNo(),
						HttpMethod.PUT, requestEntity, HealthCard.class);
				if (!response.getStatusCode().is2xxSuccessful()) {
					System.err.println("Failed to update health card for employee: " + employeeId);
				}
			} catch (Exception e) {
				System.err.println("Error calling healthcard service: " + e.getMessage());
			}

		}

		return employee;
	}

	private HealthCard buildHealthCard(Employee employee, Employee.PolicyEntry policyEntry) {
		HealthCard card = new HealthCard();

		card.setId("HCARD-" + employee.getId() + "-" + LocalDate.now().getYear());
		card.setHealthCardNo("HC-WS-" + employee.getId() + "-" + LocalDate.now().getYear());
		card.setEmployeeId(employee.getId());
		card.setPolicyId(policyEntry.getPolicyId());
		card.setCompanyId(employee.getCompanyId());

		// Fetch insuranceAgencyId from an external service call to your company service
		String insuranceAgencyId = null;
		try {
			insuranceAgencyId = restTemplate.getForObject(
					"http://localhost:9092/company/agency/byPolicyNumber/" + policyEntry.getPolicyId(), String.class);
		} catch (Exception e) {
			System.err.println("Failed to fetch insurance agency id: " + e.getMessage());
		}
		card.setInsuranceAgencyId(insuranceAgencyId);

		// Initialize packageCoverages list to avoid NullPointerException
		if (card.getPackageCoverages() == null) {
			card.setPackageCoverages(new ArrayList<>());
		}

		HealthCard.PackageCoverage pkgCoverage = new HealthCard.PackageCoverage();
		pkgCoverage.setPackageId(policyEntry.getPackageId());
		if (policyEntry.getPolicyStartDate() != null) {
			pkgCoverage.setValidFrom(policyEntry.getPolicyStartDate().toLocalDate());
		}
		if (policyEntry.getPolicyEndDate() != null) {
			pkgCoverage.setValidTo(policyEntry.getPolicyEndDate().toLocalDate());
		}
		pkgCoverage.setUtilized(false); // New package coverage assumed unused

		// Add package coverage safely
		card.getPackageCoverages().add(pkgCoverage);

		card.setStatus("ACTIVE");
		card.setIssuedDate(LocalDate.now());
		card.setExpiryDate(pkgCoverage.getValidTo());
		card.setPrimary(true);
		card.setDocuments(Collections.emptyList());

		LocalDateTime now = LocalDateTime.now();
		card.setCreatedAt(now);
		card.setUpdatedAt(now);

		return card;
	}

//			    private void updateHealthCardWithPolicy(HealthCard card, Employee.PolicyEntry policyEntry) {
//			        if (card.getPackageCoverages() == null) {
//			            card.setPackageCoverages(new ArrayList<>());
//			        }
//
//			        // Check if package coverage with this packageId already exists
//			        HealthCard.PackageCoverage existingCoverage = card.getPackageCoverages().stream()
//			            .filter(pc -> pc.getPackageId().equals(policyEntry.getPackageId()))
//			            .findFirst()
//			            .orElse(null);
//
//			        if (existingCoverage != null) {
//			            // Update coverage dates if needed
//			            if (policyEntry.getPolicyStartDate() != null) {
//			                existingCoverage.setValidFrom(policyEntry.getPolicyStartDate().toLocalDate());
//			            }
//			            if (policyEntry.getPolicyEndDate() != null) {
//			                existingCoverage.setValidTo(policyEntry.getPolicyEndDate().toLocalDate());
//			            }
//			            // reset utilized flag if applicable
//			            existingCoverage.setUtilized(false);
//			        } else {
//			            // Add new package coverage entry
//			            HealthCard.PackageCoverage newCoverage = new HealthCard.PackageCoverage();
//			            newCoverage.setPackageId(policyEntry.getPackageId());
//			            if (policyEntry.getPolicyStartDate() != null) {
//			                newCoverage.setValidFrom(policyEntry.getPolicyStartDate().toLocalDate());
//			            }
//			            if (policyEntry.getPolicyEndDate() != null) {
//			                newCoverage.setValidTo(policyEntry.getPolicyEndDate().toLocalDate());
//			            }
//			            newCoverage.setUtilized(false);
//
//			            card.getPackageCoverages().add(newCoverage);
//			        }
//
//			        // Update expiryDate if new coverage extends it
//			        LocalDate maxExpiry = card.getPackageCoverages().stream()
//			                .map(HealthCard.PackageCoverage::getValidTo)
//			                .max(LocalDate::compareTo)
//			                .orElse(LocalDate.now().plusYears(1));
//			        card.setExpiryDate(maxExpiry);
//
//			        card.setUpdatedAt(LocalDateTime.now());
//			    }

	public List<Employee> getAllEmployees() {
		// TODO Auto-generated method stub
		return employeeRepository.findAll();
	}

	public Appointment updateBooking(String appointmentId, LocalDateTime bookingDateTime) {
		String urlTemplate = "http://localhost:9091/health/updateBookingDate/{appointmentId}/{bookingDate}/{bookingTime}";

		Map<String, String> uriVariables = new HashMap<>();
		uriVariables.put("appointmentId", appointmentId);
		uriVariables.put("bookingDate", bookingDateTime.toLocalDate().toString()); // e.g. "2025-08-02"
		uriVariables.put("bookingTime", bookingDateTime.toLocalTime().format(DateTimeFormatter.ofPattern("HH:mm"))); // e.g.
																														// "16:00"

		ResponseEntity<Appointment> response = restTemplate.exchange(urlTemplate, HttpMethod.PUT, null,
				Appointment.class, uriVariables);

		if (response.getStatusCode().is2xxSuccessful()) {
			return response.getBody();
		} else {
			return null;
		}
	}
}
