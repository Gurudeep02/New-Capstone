package training.iqgateway.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import training.iqgateway.entity.*;
import training.iqgateway.entity.Company.AgencyPartnership.ProvidedPolicy;
import training.iqgateway.entity.Policy.EmbeddedPolicyPackage;
import training.iqgateway.service.InsuranceService;

import java.util.List;

@RestController
@RequestMapping("/insurance")
public class InsuranceAgencyController {

	@Autowired
	private InsuranceService insuranceService;

	@GetMapping("/{agencyId}/hospitals")
	public ResponseEntity<List<HospitalAdmin>> getAllHospitalsByAgencyId(@PathVariable String agencyId) {
		return ResponseEntity.ok(insuranceService.getAllHospitalsByAgencyId(agencyId));
	}

	@GetMapping("/{agencyId}/company-ids")
	public List<String> getAllCompanyIds(@PathVariable String agencyId) {
		return insuranceService.getAllCompanyIds(agencyId);
	}

	@GetMapping("/companies/{companyId}")
	public Company getCompanyById(@PathVariable String companyId) {
		return insuranceService.getCompanyById(companyId);
	}

	@GetMapping("/{agencyId}/companies/{companyId}/policies")
	public List<ProvidedPolicy> getPoliciesByCompanyAndAgency(@PathVariable String agencyId,
			@PathVariable String companyId) {
		return insuranceService.getPolicyBycompanyIdAndAgencyId(companyId, agencyId);
	}

	@PostMapping("/{agencyId}/hospitals")
	public InsuranceAgency addHospitalToAgency(@PathVariable String agencyId,
			@RequestBody InsuranceAgency.HospitalPartner hospitalPartner) {
		return insuranceService.addHospitalToAgency(agencyId, hospitalPartner);
	}

	@GetMapping("/{agencyId}/appointments")
	public List<Appointment> getAppointmentsByAgencyYearAndStatus(@PathVariable String agencyId, @RequestParam int year,
			@RequestParam String status) {
		return insuranceService.getAllAppointmentsByAgencyIdAndYearAndStatus(agencyId, year, status);
	}

	@PutMapping("/appointments/{appointmentId}")
	public Appointment updateAppointmentStatus(@PathVariable("appointmentId") String appointmentId,
			@RequestParam String status, @RequestParam String statusHistory, @RequestParam String updatedBy,
			@RequestParam(required = false, name = "reason") String reason) {

		return insuranceService.changeStatusOfAppointment(appointmentId, status, statusHistory, updatedBy, reason);
	}

	@GetMapping("/getAllPoliciesByAgencyId/{agencyId}")
	public List<Policy> getAllPoliciesByAgencyId(@PathVariable String agencyId) {
		return insuranceService.getAllPoliciesByAgencyId(agencyId);
	}

	@GetMapping("getCompanyByAgencyId/{agencyId}/companies/{companyId}")
	public String getCompanyByAgencyId(@PathVariable("agencyId") String agencyId, @PathVariable String companyId) {
		return insuranceService.getCompanyByAgencyId(agencyId, companyId);
	}

	@GetMapping("/getAllByAgencyId/{agencyId}")
	public List<InsuranceAgency> getAllByAgencyId(@PathVariable String agencyId) {
		return insuranceService.getAllByAgencyId(agencyId);
	}

	@GetMapping("/getInsuranceAgencyById/{agencyId}")
	public InsuranceAgency getInsuranceAgencyById(@PathVariable("agencyId") String agencyId) {
		return insuranceService.getInsuranceAgencyById(agencyId);
	}

	@GetMapping("/getAllPackagesByAgencyIdAndPolicyId/{agencyId}/{policyId}")
	public Policy getAllPackagesByAgencyIdAndPolicyId(@PathVariable("agencyId") String agencyId,
			@PathVariable("policyId") String policyId) {
		return insuranceService.getAllPackagesByAgencyIdAndPolicyId(agencyId, policyId);
	}
	
	@PutMapping("/updateHospitalPartner/{agencyId}")
	public InsuranceAgency updateHospitalPartner(@PathVariable String agencyId, 
 @RequestBody InsuranceAgency.HospitalPartner hospitalPartner) {
		return insuranceService.updateHospitalPartner(agencyId,hospitalPartner);
	}
	
	@GetMapping("/getHospitalById/{hospitalId}")
	public ResponseEntity<HospitalAdmin> getHospitalById(@PathVariable("hospitalId") String hospitalId) {
		HospitalAdmin hospital = insuranceService.getHospitalById(hospitalId);
		if (hospital == null) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(hospital);
	}
	
	@GetMapping("/getAllPartnerHospitalsByAgencyId/{agencyId}")
	public ResponseEntity<List<InsuranceAgency.HospitalPartner>> getAllPartnerHospitalsByAgencyId(@PathVariable String agencyId) {
		return ResponseEntity.ok(insuranceService.getAllPartnerHospitalsByAgencyId(agencyId));
	}
	
	
	@GetMapping("/allAppointments/byAgencyIdAndYearAndStatus/{agencyId}/{year}/{status}")
	public ResponseEntity<List<Appointment>> getAllAppointmentsByAgencyIdAndYearAndStatus(
			@PathVariable("agencyId") String agencyId, @PathVariable("year") int year,
			@PathVariable("status") String status) {
		List<Appointment> appointments = insuranceService.findAllAppointmentsByAgencyIdAndYearAndStatus(agencyId, year, status);
		if (appointments.isEmpty()) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(appointments);
	}
	
	@GetMapping("/allAppointments/byAgencyIdAndYear/{agencyId}/{year}")
	public ResponseEntity<List<Appointment>> getAllAppointmentsByAgencyIdAndYear(
			@PathVariable("agencyId") String agencyId, @PathVariable("year") int year) {
		List<Appointment> appointments = insuranceService.findAllAppointmentsByAgencyIdAndYear(agencyId, year);
		if (appointments.isEmpty()) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(appointments);
	}
	
	@GetMapping("/getPackagesByPolicyId/{policyId}/{packageId}")
	public ResponseEntity<EmbeddedPolicyPackage> getPackagesByPolicyId(
			@PathVariable("policyId") String policyId, @PathVariable("packageId") String packageId) {
		EmbeddedPolicyPackage embeddedPackage = insuranceService.getPackageByPolicyId(policyId, packageId);
		if (embeddedPackage == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(embeddedPackage);
	}
	
	@GetMapping("/getPackageById/{packageId}")
	public ResponseEntity<Policy.EmbeddedPolicyPackage> getPackageById(@PathVariable("packageId") String packageId) {
		Policy.EmbeddedPolicyPackage embeddedPackage = insuranceService.getPackageById(packageId);
		if (embeddedPackage == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(embeddedPackage);
	}
	
	@PutMapping("/addCompany/{agencyId}")
	public ResponseEntity<InsuranceAgency> addCompanyPartner(@PathVariable("agencyId") String agencyId, @RequestBody InsuranceAgency.CompanyPartner company){
		InsuranceAgency agency = insuranceService.addCompany(agencyId, company);
		if(agency != null) {
			return ResponseEntity.ok(agency);
		}
		return ResponseEntity.notFound().build();
	}
	
}