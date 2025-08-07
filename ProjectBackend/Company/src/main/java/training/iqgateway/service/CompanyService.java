package training.iqgateway.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import jakarta.persistence.EntityNotFoundException;
import training.iqgateway.entities.Company;
import training.iqgateway.entities.Company.AgencyPartnership.ProvidedPolicy;
import training.iqgateway.entities.Employee;
import training.iqgateway.entities.HealthCard;
import training.iqgateway.entities.InsuranceAgency;
import training.iqgateway.entities.Policy;
import training.iqgateway.entities.Policy.EmbeddedPolicyPackage;
import training.iqgateway.repository.CompanyRepository;
import training.iqgateway.repository.EmployeeRepository;
import training.iqgateway.repository.InsuranceAgencyRepository;
import training.iqgateway.repository.PolicyRepository;

import java.io.UnsupportedEncodingException;
import java.net.URI;
import java.net.URISyntaxException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class CompanyService {

	@Autowired
	RestTemplate restTemplate;

	@Autowired
	private CompanyRepository companyRepository;

	@Autowired
	private InsuranceAgencyRepository agencyRepository;

	@Autowired
	private PolicyRepository policyRepository;

	@Autowired
	EmployeeRepository employeeRepository;

	// Company CRUD operations
	public Company createCompany(Company company) {
		company.setCreatedAt(LocalDateTime.now());
		company.setUpdatedAt(LocalDateTime.now());
		return companyRepository.save(company);
	}

	public Optional<Company> getCompanyById(String id) {
		return companyRepository.findById(id);
	}

	public List<Company> getAllCompanies() {
		return companyRepository.findAll();
	}

	public Company updateCompany(Company company) {
		company.setUpdatedAt(LocalDateTime.now());
		return companyRepository.save(company);
	}

	public void deleteCompany(String id) {
		companyRepository.deleteById(id);
	}

//	public Company addAgencyToCompany(String companyId, Company.AgencyPartnership newPartnership) {
//		Company company = companyRepository.findById(companyId)
//				.orElseThrow(() -> new RuntimeException("Company not found"));
//		System.out.println("Adding new agency partnership: " + newPartnership);
//		company.getAgencies().add(newPartnership);
//		company.setUpdatedAt(LocalDateTime.now());
//
//		return companyRepository.save(company);
//	}
	 public Company addAgencyToCompany(String companyId, Company.AgencyPartnership agencyPartnership) {
	        Company company = companyRepository.findById(companyId)
	                .orElseThrow(() -> new RuntimeException("Company not found"));
	        if (company.getAgencies() == null) company.setAgencies(new java.util.ArrayList<>());
	        company.getAgencies().add(agencyPartnership);
	        company.setUpdatedAt(LocalDateTime.now());
	        return companyRepository.save(company);
	    }
	public Company removeAgencyFromCompany(String companyId, String agencyId) {
		Company company = companyRepository.findById(companyId)
				.orElseThrow(() -> new RuntimeException("Company not found"));

		company.getAgencies().removeIf(agency -> agency.getAgencyId().equals(agencyId));

		company.setUpdatedAt(LocalDateTime.now());
		return companyRepository.save(company);
	}

	public Company updateAgencyPartnership(String companyId, String agencyId, LocalDateTime newEndDate,
			String newPartnershipType) {
		Company company = companyRepository.findById(companyId)
				.orElseThrow(() -> new RuntimeException("Company not found"));

		company.getAgencies().stream().filter(agency -> agency.getAgencyId().equals(agencyId)).findFirst()
				.ifPresent(agency -> {
					agency.setPartnershipEndDate(newEndDate);
					agency.setPartnershipType(newPartnershipType);
				});

		company.setUpdatedAt(LocalDateTime.now());
		return companyRepository.save(company);
	}

	public Company addPolicyToAgency(String companyId, String agencyId,
			Company.AgencyPartnership.ProvidedPolicy providedPolicy) {

		// Validate input parameters first
		if (providedPolicy == null || providedPolicy.getPolicyId() == null) {
			throw new IllegalArgumentException("Provided policy must not be null and must have a policyId");
		}

		return companyRepository.findById(companyId).map(company -> company.getAgencies().stream()
				.filter(agency -> agencyId.equals(agency.getAgencyId())).findFirst().map(agency -> {
					// Initialize policies list if null
					List<Company.AgencyPartnership.ProvidedPolicy> policies = Optional
							.ofNullable(agency.getPoliciesProvided()).orElseGet(() -> {
								List<Company.AgencyPartnership.ProvidedPolicy> newList = new ArrayList<>();
								agency.setPoliciesProvided(newList);
								return newList;
							});

					// Check for duplicate policy
					if (policies.stream().anyMatch(p -> providedPolicy.getPolicyId().equals(p.getPolicyId()))) {
						throw new RuntimeException(
								"Policy " + providedPolicy.getPolicyId() + " already exists for agency " + agencyId);
					}

					policies.add(providedPolicy);
					company.setUpdatedAt(LocalDateTime.now());
					return companyRepository.save(company);
				}).orElseThrow(
						() -> new EntityNotFoundException("Agency " + agencyId + " not found in company " + companyId)))
				.orElseThrow(() -> new EntityNotFoundException("Company " + companyId + " not found"));
	}

	public Company removePolicyFromAgency(String companyId, String agencyId, String policyId) {
		Company company = companyRepository.findById(companyId)
				.orElseThrow(() -> new RuntimeException("Company not found"));

		company.getAgencies().stream().filter(agency -> agency.getAgencyId().equals(agencyId)).findFirst().ifPresent(
				agency -> agency.getPoliciesProvided().removeIf(policy -> policy.getPolicyId().equals(policyId)));

		company.setUpdatedAt(LocalDateTime.now());
		return companyRepository.save(company);
	}

//	public Company updateAgencyPolicy(String companyId, String agencyId, String policyId, LocalDateTime newEndDate,
//			String newStatus) {
//		Company company = companyRepository.findById(companyId)
//				.orElseThrow(() -> new RuntimeException("Company not found"));
//
//		company.getAgencies().stream().filter(agency -> agency.getAgencyId().equals(agencyId)).findFirst()
//				.ifPresent(agency -> agency.getPoliciesProvided().stream()
//						.filter(policy -> policy.getPolicyId().equals(policyId)).findFirst().ifPresent(policy -> {
//							policy.setPolicyEndDate(newEndDate);
//							policy.setStatus(newStatus);
//						}));
//
//		company.setUpdatedAt(LocalDateTime.now());
//		return companyRepository.save(company);
//	}

	// Additional utility methods
	public List<Company> getCompaniesByAgency(String agencyId) {
		return companyRepository.findByAgenciesAgencyId(agencyId);
	}

	public List<Company> getCompaniesByPolicy(String policyId) {
		return companyRepository.findByAgenciesPoliciesProvidedPolicyId(policyId);
	}

	public List<Company.AgencyPartnership.ProvidedPolicy> getPoliciesByAgency(String companyId, String agencyId) {
		System.out.println("Enter into subpakage");
		Optional<Company> company = companyRepository.findById(companyId);
		if (company.isPresent()) {
			return company.get().getAgencies().stream().filter(agency -> agency.getAgencyId().equals(agencyId))
					.findFirst().map(Company.AgencyPartnership::getPoliciesProvided).orElse(null);
		}
		return null;
	}

	public List<Policy.EmbeddedPolicyPackage> getAllPackagesByAgency(String companyId, String agencyId) {
		System.out.println("Entered into main method");

		List<Company.AgencyPartnership.ProvidedPolicy> policies = getPoliciesByAgency(companyId, agencyId);
		if (policies == null || policies.isEmpty()) {
			System.out.println("No policies found.");
			return new ArrayList<>(); // safer than returning null
		}

		System.out.println("Policies found: " + policies.size());

		List<Policy.EmbeddedPolicyPackage> allPackages = new ArrayList<>();
		for (Company.AgencyPartnership.ProvidedPolicy policyInfo : policies) {
			System.out.println("Policy ID: " + policyInfo.getPolicyId());

			Optional<Policy> policy = policyRepository.findById(policyInfo.getPolicyId());
			System.out.println("Policy Details: " + policy);
			if (policy.isPresent()) {
				List<Policy.EmbeddedPolicyPackage> packages = policy.get().getPackages();
				if (packages != null) {
					allPackages.addAll(packages);
					System.out.println("Packages found: " + packages.size());
				} else {
					System.out.println("No packages found for policy: " + policyInfo.getPolicyId());
				}
			} else {
				System.out.println("Policy not found in DB: " + policyInfo.getPolicyId());
			}
		}

		return allPackages;
	}

	public List<EmbeddedPolicyPackage> getPolicyByEligibility(String eligibility) {

		// First get all policies
		EmbeddedPolicyPackage[] allPolicies = restTemplate
				.getForObject("http://localhost:9094/policy/packages/" + eligibility, EmbeddedPolicyPackage[].class);

		return Arrays.asList(allPolicies);

	}

//	public List<Employee> getUtilizedEmployee(boolean utilized) {
//		// TODO Auto-generated method stub
//		String[] empList = restTemplate.getForObject("http://localhost:9091/healthcard/getAllHealthCards/" + utilized, String[].class);
//		List<String> emplist = empList != null ? Arrays.asList(empList) : Collections.emptyList();
//		if(empList!= null) {
//			System.out.println("Employee" + emplist.get(0));
//			List<Employee> employees = new ArrayList<>();
//			for (String empId : emplist) {
//				System.out.println("Employee ID: " + empId);
//				Employee employee = employeeRepository.findById(empId).orElse(null);
//				employees.add(employee);
//			}
//			return employees;
//		}
//		return null;
//	}

	public List<Employee> getUtilizedEmployee(boolean utilized) {
		try {
			// Make the REST call with proper error handling
			ResponseEntity<String[]> response = restTemplate.exchange(
					"http://localhost:9091/healthcard/getAllHealthCards/" + utilized, HttpMethod.GET, null,
					String[].class);

			if (!response.getStatusCode().is2xxSuccessful() || response.getBody() == null) {
				return Collections.emptyList();
			}

			List<String> empIds = Arrays.asList(response.getBody());
			if (empIds.isEmpty()) {
				return Collections.emptyList();
			}

			// Fetch employees and filter out nulls
			return empIds.stream().map(empId -> employeeRepository.findById(empId).orElse(null))
					.filter(Objects::nonNull).collect(Collectors.toList());

		} catch (RestClientException e) {
			System.err.println("Error calling healthcard service: " + e.getMessage());
			return Collections.emptyList();
		}
	}

	public Policy getAllPackagesByPolicyId(String policyId) {
		// TODO Auto-generated method stub
		return restTemplate.getForObject("http://localhost:9094/policy/" + policyId, Policy.class);
	}

	public String getCompanyByAgencyId(String agencyId, String companyId) {
		// TODO Auto-generated method stub
		String compyId = restTemplate.getForObject(
				"http://localhost:9095/insurance/getCompanyByAgencyId/" + agencyId + "/companies/" + companyId,
				String.class);

		if (compyId != null) {
			System.out.println("Company ID: " + compyId);
			return compyId;
		}

		return null;
	}

	public List<InsuranceAgency> getAgenciesByAgencyId(String agencyId) {
		// TODO Auto-generated method stub
		List<InsuranceAgency> agencies = restTemplate
				.getForObject("http://localhost:9095/insurance/getAllByAgencyId/" + agencyId, List.class);
		return agencies;
	}

	public List<Policy> getAllPoliciesByAgecncyId(String agencyId) {
		// TODO Auto-generated method stub
		List<Policy> policies = restTemplate
				.getForObject("http://localhost:9095/insurance/getAllPoliciesByAgencyId/" + agencyId, List.class);
		if (policies != null && !policies.isEmpty()) {
			System.out.println("Policies found: " + policies.size());
			return policies;
		} else {
			System.out.println("No policies found for agency: " + agencyId);
			return Collections.emptyList();
		}

	}

	public Employee getEmployeeById(String employeeId) {
		restTemplate.getForObject("http://localhost:9096/employee/getEmployeeById/" + employeeId, Employee.class);
		return null;
	}
	
	public Employee addPolicyToEmployee(String employeeId, Employee.PolicyEntry policyEntry) {
	    String url = "http://localhost:9096/employee/addPolicyToEmployee/{employeeId}";

	    HttpEntity<Employee.PolicyEntry> requestEntity = new HttpEntity<>(policyEntry);

	    ResponseEntity<Employee> responseEntity = restTemplate.exchange(
	        url,
	        HttpMethod.PUT,
	        requestEntity,
	        Employee.class,
	        employeeId
	    );

	    return responseEntity.getBody();
	}


	public Policy getPolicyByPackageId(String packageId) {
		// TODO Auto-generated method stub
		return restTemplate.getForObject("http://localhost:9094/policy/package/" + packageId, Policy.class);
	}
	
	 public List<Policy.EmbeddedPolicyPackage> getPackagesByCompanyAndEligibility(String companyId, String eligibility) {
	        Company company = companyRepository.findById(companyId).orElse(null);
	        if (company == null || company.getAgencies() == null) {
	            return Collections.emptyList();
	        }

	        Set<String> uniquePolicyIds = new HashSet<>();
	        // Collect all policyIds from all partnered agencies
	        for (Company.AgencyPartnership agency : company.getAgencies()) {
	            if (agency.getPoliciesProvided() != null) {
	                for (Company.AgencyPartnership.ProvidedPolicy providedPolicy : agency.getPoliciesProvided()) {
	                    if (providedPolicy.getPolicyId() != null) {
	                        uniquePolicyIds.add(providedPolicy.getPolicyId());
	                    }
	                }
	            }
	        }

	        if (uniquePolicyIds.isEmpty()) {
	            return Collections.emptyList();
	        }

	        // Fetch all policies corresponding to those policyIds
	        List<Policy> policies = policyRepository.findAllById(uniquePolicyIds);

	        List<Policy.EmbeddedPolicyPackage> matchingPackages = new ArrayList<>();

	        // Iterate over policies, aggregate packages matching eligibility
	        for (Policy policy : policies) {
	            if (policy.getPackages() != null) {
	                for (Policy.EmbeddedPolicyPackage policyPackage : policy.getPackages()) {
	                    // Normalize eligibility string comparison if needed (ignore case, trim)
	                    if (policyPackage.getEligibility() != null &&
	                        policyPackage.getEligibility().trim().equalsIgnoreCase(eligibility.trim()) &&
	                        Boolean.TRUE.equals(policyPackage.getIsActive())) { // Include only active packages
	                        matchingPackages.add(policyPackage);
	                    }
	                }
	            }
	        }

	        return matchingPackages;
	    }
	 
	 public InsuranceAgency getAgencyByAgencyId(String agencyId) {
			// TODO Auto-generated method stub
		 InsuranceAgency agencies = restTemplate
					.getForObject("http://localhost:9095/insurance/getInsuranceAgencyById/" + agencyId, InsuranceAgency.class);
			return agencies;
		}

	 public Policy getAllPackagesByPolicyIdAndAgencyId(String policyId, String agencyId) {
		// TODO Auto-generated method stub
		return restTemplate.getForObject(
				"http://localhost:9095/insurance/getAllPackagesByAgencyIdAndPolicyId/" + agencyId + "/" + policyId,
				Policy.class);
	 }

	// Service snippet
	 public String findAgencyIdByPolicyNumber(String policyNumber) {
	     Optional<Company> optCompany = companyRepository.findById("COMP001"); // assume companyId is known/constant or passed
	     if (optCompany.isEmpty()) return null;
	     Company company = optCompany.get();

	     for (Company.AgencyPartnership agency : company.getAgencies()) {
	         if (agency.getPoliciesProvided() == null) continue;
	         for (Company.AgencyPartnership.ProvidedPolicy policy : agency.getPoliciesProvided()) {
	             if (policyNumber.equalsIgnoreCase(policy.getPolicyId())) {
	                 return agency.getAgencyId();
	             }
	         }
	     }
	     return null; // not found
	 }

	 public List<String> getAllEmployeeIdsWithHealthCards() {
		// TODO Auto-generated method stub
		 List<String> employeeIds = restTemplate.getForObject("http://localhost:9091/healthcard/getAllEmployeeIdsHealthCards", List.class);
		return employeeIds != null ? employeeIds : Collections.emptyList();
	 }


	 public HealthCard getHealthCardByEmployeeId(String employeeId) {
		// TODO Auto-generated method stub
		return restTemplate.getForObject("http://localhost:9091/healthcard/getAllHealthCardsByEmployeeId/" + employeeId, HealthCard.class);
	 }


}
