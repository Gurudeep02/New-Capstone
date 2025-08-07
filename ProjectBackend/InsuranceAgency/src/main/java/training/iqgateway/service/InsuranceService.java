package training.iqgateway.service;

import java.io.UnsupportedEncodingException;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import lombok.Data;
import training.iqgateway.entity.Appointment;
import training.iqgateway.entity.Company;
import training.iqgateway.entity.Company.AgencyPartnership.ProvidedPolicy;
import training.iqgateway.entity.HospitalAdmin;
import training.iqgateway.entity.InsuranceAgency;
import training.iqgateway.entity.Notification;
import training.iqgateway.entity.InsuranceAgency.HospitalPartner;
import training.iqgateway.entity.Policy;
import training.iqgateway.entity.Policy.EmbeddedPolicyPackage;
import training.iqgateway.repository.InsuranceRepository;

@Service
public class InsuranceService {
	
	@Autowired
	InsuranceRepository insuranceRepository;
	
	@Autowired
	RestTemplate restTemplate;
	
	@Autowired
	NotificationService notificationService;
	
	public List<HospitalAdmin> getAllHospitalsByAgencyId(String agencyId) {
		
	List<HospitalAdmin> hospitalIds = insuranceRepository.findAll()
		.stream()
		.filter(insuranceAgency -> insuranceAgency.getId().equals(agencyId))
		.flatMap(insuranceAgency -> insuranceAgency.getHospitalPartners().stream())
		.map(hospitalPartner -> {
			String hospitalId = hospitalPartner.getHospitalId();
			return restTemplate.getForObject("http://localhost:9093/hospital/getHospitalById/" + hospitalId, HospitalAdmin.class);
		})
		.toList();
		
		return hospitalIds;
	}
	
	
	public List<String> getAllCompanyIds(String agencyId) {
	    return insuranceRepository.findById(agencyId)
	            .map(InsuranceAgency::getCompanyPartners)
	            .orElse(Collections.emptyList())
	            .stream()
	            .map(InsuranceAgency.CompanyPartner::getCompanyId)
	            .distinct()
	            .toList();
	}
	
	public Company getCompanyById(String companyId) {
		return restTemplate.getForObject("http://localhost:9092/company/" + companyId,Company.class);
	}
	
	public List<ProvidedPolicy> getPolicyBycompanyIdAndAgencyId(String compnayId, String agencyId){
		return Arrays.asList(restTemplate.getForObject("http://localhost:9092/company/" + compnayId + "/agencies/"+ agencyId + "/policies", ProvidedPolicy[].class));
		
	}
	
	public InsuranceAgency addHospitalToAgency(String agencyId, InsuranceAgency.HospitalPartner hospitalAdmin) {
		Optional<InsuranceAgency> agency =  insuranceRepository.findById(agencyId);
		if(agency.isPresent()) {
			InsuranceAgency insuranceAgency = agency.get();
			insuranceAgency.getHospitalPartners().add(hospitalAdmin);
			insuranceAgency.setUpdatedAt(LocalDateTime.now());
			insuranceRepository.save(insuranceAgency);
			return insuranceAgency;
		}
		return null;
	}
	
	public List<Appointment> getAllAppointmentsByAgencyIdAndYearAndStatus(String agencyId, int year, String status) {
		List<Appointment> appointment = new ArrayList<>();
		insuranceRepository.findById(agencyId).ifPresent(insuranceAgency -> {
			List<HospitalAdmin> hospitals = getAllHospitalsByAgencyId(insuranceAgency.getId());
			for (HospitalAdmin hospital : hospitals) {
				Appointment[] appointments = restTemplate.getForObject(
						"http://localhost:9091/health/allAppointmentsByHospitalIdAndYearAndStatus/" + hospital.getHospitalId() + "/" + year + "/" + status,
						Appointment[].class);
				if (appointments != null) {
					appointment.addAll(Arrays.asList(appointments));
				}
			}
		});
		return appointment;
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
	            case "VERIFIED":
	                notification.setTitle("Appointment Verified");
	                notification.setMessage("Your appointment has been approved by the agency.");
	                break;
	            case "REJECTED":
	                notification.setTitle("Appointment Rejected");
	                notification.setMessage("Your appointment has been rejected by the agency.");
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
			
			@Data
			private static class StatusUpdateRequest {
			private String newStatus;
			private String historyStatus;
			private String updatedBy;
			private String reason;
			}
			
			public List<Policy> getAllPoliciesByAgencyId(String agencyId) {
				Optional<InsuranceAgency> agency = insuranceRepository.findById(agencyId);
				if (agency.isPresent()) {
					List<String> policyIds = agency.get().getPolicyIds();
					List<Policy> allPolicies = new ArrayList<>();
					for (String policy : policyIds) {
						allPolicies.add(restTemplate.getForObject("http://localhost:9094/policy/" + policy, Policy.class));
					}
					return allPolicies;
				}
				return Collections.emptyList();
			}


			public String getCompanyByAgencyId(String agencyId, String companyId) {
				// TODO Auto-generated method stub
				Optional<InsuranceAgency> agency = insuranceRepository.findById(agencyId);
				if (agency.isPresent()) {
					 String companyPartners = agency.get().getCompanyPartners().stream()
							 .filter(partner -> partner.getCompanyId().equals(companyId))
							 .findFirst()
							 .map(partner -> partner.getCompanyId())
							 .orElse(null);
					 System.out.println("Company Partners: " + companyPartners);
					if (companyPartners != null) {
						return companyPartners;
					}
				}
				return null;
			}


			public List<InsuranceAgency> getAllByAgencyId(String agencyId) {
				// TODO Auto-generated method stub
				return (List<InsuranceAgency>)insuranceRepository.findAllById(agencyId);
			}


			public InsuranceAgency getInsuranceAgencyById(String agencyId) {
				// TODO Auto-generated method stub
				return insuranceRepository.findById(agencyId)
						.orElseThrow(() -> new RuntimeException("Insurance Agency not found with id: " + agencyId));
			}


			public Policy getAllPackagesByAgencyIdAndPolicyId(String agencyId, String policyId) {
				// TODO Auto-generated method stub
				Optional<InsuranceAgency> agency = insuranceRepository.findById(agencyId);
				if (agency.isPresent()) {
					List<String> policyIds = agency.get().getPolicyIds();
					if (policyIds.contains(policyId)) {
						return restTemplate.getForObject("http://localhost:9094/policy/" + policyId, Policy.class);
					} else {
						throw new RuntimeException("Policy not found with id: " + policyId);
					}
				}
				return null;
			}


			public InsuranceAgency updateHospitalPartner(String agencyId, HospitalPartner hospitalPartner) {
				// TODO Auto-generated method stub
				Optional<InsuranceAgency> agency = insuranceRepository.findById(agencyId);
				if (agency.isPresent()) {
					InsuranceAgency insuranceAgency = agency.get();
					List<HospitalPartner> hospitalPartners = insuranceAgency.getHospitalPartners();
					for (int i = 0; i < hospitalPartners.size(); i++) {
						if (hospitalPartners.get(i).getHospitalId().equals(hospitalPartner.getHospitalId())) {
							hospitalPartners.set(i, hospitalPartner);
							insuranceAgency.setUpdatedAt(LocalDateTime.now());
							insuranceRepository.save(insuranceAgency);
							return insuranceAgency;
						}
					}
				}
				return null;
			}

			public HospitalAdmin getHospitalById(String hospitalId) {
				// TODO Auto-generated method stub
				return restTemplate.getForObject("http://localhost:9093/hospital/getHospitalById/" + hospitalId, HospitalAdmin.class);
			}


			public List<HospitalPartner> getAllPartnerHospitalsByAgencyId(String agencyId) {
				// TODO Auto-generated method stub
				return insuranceRepository.findById(agencyId)
						.map(InsuranceAgency::getHospitalPartners)
						.orElse(Collections.emptyList());
			}


			public List<Appointment> findAllAppointmentsByAgencyIdAndYearAndStatus(String agencyId, int year,
					String status) {
				// TODO Auto-generated method stub
				List<Appointment> appointments = new ArrayList<>();
				insuranceRepository.findById(agencyId).ifPresent(insuranceAgency -> {
					List<HospitalPartner> hospitalPartners = insuranceAgency.getHospitalPartners();
					for (HospitalPartner hospitalPartner : hospitalPartners) {
						String hospitalId = hospitalPartner.getHospitalId();
						Appointment[] appointmentArray = restTemplate.getForObject(
								"http://localhost:9091/health/allAppointmentsByHospitalIdAndYearAndStatus/" + hospitalId + "/" + year + "/" + status,
								Appointment[].class);
						if (appointmentArray != null) {
							appointments.addAll(Arrays.asList(appointmentArray));
						}
					}
				});
				return appointments;
			}


			public List<Appointment> findAllAppointmentsByAgencyIdAndYear(String agencyId, int year) {
				// TODO Auto-generated method stub
				List<Appointment> appointments = new ArrayList<>();
				insuranceRepository.findById(agencyId).ifPresent(insuranceAgency -> {
					List<HospitalPartner> hospitalPartners = insuranceAgency.getHospitalPartners();
					for (HospitalPartner hospitalPartner : hospitalPartners) {
						String hospitalId = hospitalPartner.getHospitalId();
						Appointment[] appointmentArray = restTemplate.getForObject(
								"http://localhost:9091/health/allAppointmentsByHospitalIdAndYear/" + hospitalId + "/" + year,
								Appointment[].class);
						if (appointmentArray != null) {
							appointments.addAll(Arrays.asList(appointmentArray));
						}
					}
				});
				return null;
			}
			
			
			public EmbeddedPolicyPackage getPackageByPolicyId(String policyId, String packageId) {
				// TODO Auto-generated method stub
				return restTemplate.getForObject("http://localhost:9094/policy/" + policyId +"/package/" + packageId, EmbeddedPolicyPackage.class);
				
				 
			}
			
			public Policy.EmbeddedPolicyPackage getPackageById(String packageId) {
				// TODO Auto-generated method stub
				return restTemplate.getForObject("http://localhost:9094/policy/package/" + packageId +"/details", Policy.EmbeddedPolicyPackage.class);
			}
			
			public InsuranceAgency addCompany(String agencyId, InsuranceAgency.CompanyPartner comapany){
				Optional<InsuranceAgency> agency = insuranceRepository.findById(agencyId);
				InsuranceAgency insuranceAgency = agency.get();
				if(insuranceAgency != null) {
					insuranceAgency.getCompanyPartners().add(comapany);
				insuranceRepository.save(insuranceAgency);
				return insuranceAgency;
				}
				return insuranceAgency;
				
			}
}

