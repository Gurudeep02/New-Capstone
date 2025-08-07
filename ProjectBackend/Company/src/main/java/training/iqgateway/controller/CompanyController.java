package training.iqgateway.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import training.iqgateway.entities.Company;
import training.iqgateway.entities.Company.AgencyPartnership.ProvidedPolicy;
import training.iqgateway.entities.Employee;
import training.iqgateway.entities.HealthCard;
import training.iqgateway.entities.InsuranceAgency;
import training.iqgateway.entities.Policy;
import training.iqgateway.service.CompanyService;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@RestController
@RequestMapping("/company")
public class CompanyController {

    private final RestTemplate getRRestTemplate;

    @Autowired
    private CompanyService companyService;

    CompanyController(RestTemplate getRRestTemplate) {
        this.getRRestTemplate = getRRestTemplate;
    }

    @PostMapping
    public ResponseEntity<Company> createCompany(@RequestBody Company company) {
        return ResponseEntity.ok(companyService.createCompany(company));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Company> getCompany(@PathVariable String id) {
        return companyService.getCompanyById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping
    public ResponseEntity<List<Company>> getAllCompanies() {
        return ResponseEntity.ok(companyService.getAllCompanies());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Company> updateCompany(@PathVariable String id, 
                                               @RequestBody Company company) {
        company.setId(id);
        return ResponseEntity.ok(companyService.updateCompany(company));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCompany(@PathVariable String id) {
        companyService.deleteCompany(id);
        return ResponseEntity.noContent().build();
    }

//    
//    @PostMapping("/{companyId}/agencies")
//    public ResponseEntity<Company> addAgencyToCompany(
//            @PathVariable String companyId,
//            @RequestBody Company.AgencyPartnership agencyPartnership) {
//
//    	System.out.println("Entering addAgencyToCompany method with companyId: " + companyId);
//    	System.out.println("AgencyPartnership: ");
//    	System.out.println(agencyPartnership);
//		
//		// Validate the agencyPartnership object
//		if (agencyPartnership == null || agencyPartnership.getAgencyId() == null) {
//			return ResponseEntity.badRequest().build();
//		}
//
//		// Set the current date as the partnership start date
//		agencyPartnership.setPartnershipStartDate(LocalDateTime.now());
//
//		// Optionally, set a default end date or leave it null
//		if (agencyPartnership.getPartnershipEndDate() == null) {
//			agencyPartnership.setPartnershipEndDate(LocalDateTime.MAX); // or any other default value
//		}
//    	System.out.println("AgencyPartnership: " + agencyPartnership);
//        Company updated = companyService.addAgencyToCompany(companyId, agencyPartnership);
//        return ResponseEntity.ok(updated);
//    }

    

    @PostMapping("/{companyId}/agencies")
    public ResponseEntity<Company> addAgencyToCompany(
            @PathVariable String companyId,
            @RequestBody Company.AgencyPartnership agencyPartnership) {
        if (agencyPartnership == null || agencyPartnership.getAgencyId() == null) {
            return ResponseEntity.badRequest().build();
        }
        Company updated = companyService.addAgencyToCompany(companyId, agencyPartnership);
        return ResponseEntity.ok(updated);
    }
    
    @DeleteMapping("/{companyId}/agencies/{agencyId}")
    public ResponseEntity<Company> removeAgencyFromCompany(@PathVariable String companyId,@PathVariable String agencyId) {
        return ResponseEntity.ok(companyService.removeAgencyFromCompany(companyId, agencyId));
    }

    @PutMapping("/{companyId}/agencies/{agencyId}")
    public ResponseEntity<Company> updateAgencyPartnership(
        @PathVariable String companyId,
        @PathVariable String agencyId,
        @RequestParam String endDate,  // Changed to String
        @RequestParam String partnershipType) {
        
        LocalDateTime parsedEndDate = LocalDateTime.parse(endDate, DateTimeFormatter.ISO_DATE_TIME);
        
        return ResponseEntity.ok(companyService.updateAgencyPartnership(
            companyId,
            agencyId,
            parsedEndDate,
            partnershipType
        ));
    }

    @PostMapping("/{companyId}/agencies/{agencyId}/policies")
    public ResponseEntity<Company> addPolicyToAgenciesOfCompany(@PathVariable String companyId,@PathVariable String agencyId,@RequestBody Company.AgencyPartnership.ProvidedPolicy providedPolicy ) {
        
        return ResponseEntity.ok(companyService.addPolicyToAgency(
            companyId, 
            agencyId, 
            providedPolicy
        ));
    }

    @DeleteMapping("/{companyId}/agencies/{agencyId}/policies/{policyId}")
    public ResponseEntity<Company> removePolicyFromAgency(
            @PathVariable String companyId,
            @PathVariable String agencyId,
            @PathVariable String policyId) {
        return ResponseEntity.ok(companyService.removePolicyFromAgency(
            companyId, 
            agencyId, 
            policyId
        ));
    }

//    @PutMapping("/{companyId}/agencies/{agencyId}/policies/{policyId}")
//    public ResponseEntity<Company> updateAgencyPolicy(
//            @PathVariable String companyId,
//            @PathVariable String agencyId,
//            @PathVariable String policyId,
//            @RequestParam String endDate,
//            @RequestParam String status) {
//    	
//        LocalDateTime parsedEndDate = LocalDateTime.parse(endDate, DateTimeFormatter.ISO_DATE_TIME);
//
//        return ResponseEntity.ok(companyService.updateAgencyPolicy(
//            companyId, 
//            agencyId, 
//            policyId, 
//            parsedEndDate, 
//            status
//        ));
//    }
    
    @GetMapping("/{companyId}/agencies/{agencyId}/policies")
    public ResponseEntity<List<ProvidedPolicy>> getPoliciesByAgency(
        @PathVariable("companyId") String companyId,
        @PathVariable("agencyId") String agencyId) {

        List<ProvidedPolicy> policies = companyService.getPoliciesByAgency(companyId, agencyId);
        if (policies == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(policies);
    }

    @GetMapping("/{companyId}/agencies/{agencyId}/packages")
    public ResponseEntity<List<Policy.EmbeddedPolicyPackage>> fetchAllPackagesByAgency(
        @PathVariable("companyId") String companyId,
        @PathVariable("agencyId") String agencyId) {

        List<Policy.EmbeddedPolicyPackage> packages = companyService.getAllPackagesByAgency(companyId, agencyId);
        if (packages == null || packages.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(packages);
    }
    
//    @GetMapping("/getPolicyByEligibility/{eligibility}")
//    public ResponseEntity<List<Policy.PolicyPackage>> getPolicyByEligibility(@PathVariable String eligibility) {
//    	List<Policy.PolicyPackage> policyPackage = companyService.getPolicyByEligibility(eligibility);
//		if (policyPackage == null) {
//			return ResponseEntity.notFound().build();
//		}
//		return ResponseEntity.ok(policyPackage);
//	}
    
    @GetMapping("/getPolicyByEligibility")
    public ResponseEntity<List<Policy.EmbeddedPolicyPackage>> getPolicyByEligibility(@RequestParam String eligibility) {
        List<Policy.EmbeddedPolicyPackage> policyPackage = companyService.getPolicyByEligibility(eligibility);
        if (policyPackage == null || policyPackage.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(policyPackage);
    }
    
    @GetMapping("/getUtilizedEmployee/{utilized}")
    public ResponseEntity<List<Employee>> getUtilizedEmployee(@PathVariable("utilized") boolean utilized) {
		List<Employee> utilizedEmployees = companyService.getUtilizedEmployee(utilized);
		if (utilizedEmployees == null || utilizedEmployees.isEmpty()) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(utilizedEmployees);
	}
    
    @GetMapping("/getAllPackagesByPolicyId/{policyId}")
	public ResponseEntity<Policy> getAllPackagesByPolicyId(@PathVariable("policyId") String policyId) {
		Policy packages = companyService.getAllPackagesByPolicyId(policyId);
		if (packages == null ) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(packages);
		}
    
    @GetMapping("getCompanyByAgencyId/{agencyId}/companies/{companyId}")
    public ResponseEntity<String> getCompanyByAgencyId(@PathVariable("agencyId") String agencyId, @PathVariable String companyId) {
		String companyName = companyService.getCompanyByAgencyId(agencyId, companyId);
		if (companyName == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(companyName);
	}
    
    @GetMapping("/getAllByAgencyId/{agencyId}")
    public ResponseEntity<List<InsuranceAgency>> getAllAgenciesByCompanyId(@PathVariable String agencyId) {
		List<InsuranceAgency> agencies = companyService.getAgenciesByAgencyId(agencyId);
		if (agencies == null || agencies.isEmpty()) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(agencies);
	}
    
    
    @GetMapping("/getAllPoliciesByAgencyId/{agencyId}")
    public ResponseEntity<List<Policy>> getAllPoliciesByAgencyId(@PathVariable String agencyId) {
		List<Policy> policies = companyService.getAllPoliciesByAgecncyId(agencyId);
		if (policies == null || policies.isEmpty()) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(policies);
	}
    
    @PutMapping("/addPolicyToEmployee/{employeeId}")
    public ResponseEntity<Employee> addPolicyToEmployee(@PathVariable("employeeId") String employeeId, @RequestBody Employee.PolicyEntry policyEntry) { 
		Employee updatedEmployee = companyService.addPolicyToEmployee(employeeId, policyEntry);
		if (updatedEmployee == null) {
			return ResponseEntity.notFound().build();
		}
		updatedEmployee.setUpdatedAt(LocalDateTime.now());
		return ResponseEntity.ok(updatedEmployee);
	}
    
    @GetMapping("/getPolicyByPackageId/{packageId}")
    public ResponseEntity<Policy> getPolicyByPackageId(@PathVariable("packageId") String packageId) {
		Policy policy = companyService.getPolicyByPackageId(packageId);
		System.out.println("Policy: " + policy);
		if (policy == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(policy);
	}
    
    @GetMapping("/{companyId}/packages")
    public ResponseEntity<List<Policy.EmbeddedPolicyPackage>> getPackagesByCompanyAndEligibility(
            @PathVariable String companyId,
            @RequestParam("eligibility") String eligibility) {

        List<Policy.EmbeddedPolicyPackage> packages = companyService.getPackagesByCompanyAndEligibility(companyId, eligibility);

        if (packages.isEmpty()) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.ok(packages);
    }
    
    @GetMapping("/getInsuranceAgencyByagencyId/{agencyId}")
    public ResponseEntity<InsuranceAgency> getInsuranceAgencyByAgencyId(@PathVariable("agencyId") String agencyId) {
		InsuranceAgency agency = companyService.getAgencyByAgencyId(agencyId);
		System.out.println(agency);
		if (agency == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(agency);
    }
    
    @GetMapping("/getAllPackagesByPolicyIdAndAgencyId/{policyId}/{agencyId}")
   	public ResponseEntity<Policy> getAllPackagesByPolicyIdAndAgencyId(@PathVariable("policyId") String policyId, @PathVariable("agencyId") String agencyId) {
   		Policy packages = companyService.getAllPackagesByPolicyIdAndAgencyId(policyId, agencyId);
   		if (packages == null ) {
   			return ResponseEntity.notFound().build();
   		}
   		return ResponseEntity.ok(packages);
   		}
    
 // Controller snippet
    @GetMapping("/agency/byPolicyNumber/{policyNumber}")
    public ResponseEntity<String> getAgencyIdByPolicyNumber(@PathVariable String policyNumber) {
        String agencyId = companyService.findAgencyIdByPolicyNumber(policyNumber);
        if (agencyId != null) {
            return ResponseEntity.ok(agencyId);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/getHealthCardbyEmployeeId/{employeeId}")
    public ResponseEntity<HealthCard> getHealthCardByEmployeeId(@PathVariable("employeeId") String employeeId) {
		HealthCard healthCard = companyService.getHealthCardByEmployeeId(employeeId);
		if (healthCard == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(healthCard);
	}
    
    

}