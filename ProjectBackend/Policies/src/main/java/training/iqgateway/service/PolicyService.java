package training.iqgateway.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import training.iqgateway.PoliciesApplication;
import training.iqgateway.entity.Policy;
import training.iqgateway.repository.PolicyRepository;

@Service
public class PolicyService {


	@Autowired
	PolicyRepository policyRepository;

	
	public List<Policy> getAllPolicies(){
		return policyRepository.findAll();
	}
	
	public Optional<Policy> getPolicyById(String policyId) {
		return policyRepository.findById(policyId);
	}
	
	public List<Policy.EmbeddedPolicyPackage> getPackagesByEligibility(String policyId, String eligibility) {
		Optional<Policy> policy = getPolicyById(policyId);
		if (policy.isPresent()) {
			return policy.get().getPackages()
					.stream()
					.filter(pkg -> pkg.getEligibility() != null && pkg.getEligibility().equalsIgnoreCase(eligibility))
					.toList();
		}
		return List.of(); // Return an empty list if policy is not found
	}
	
	public List<Policy.EmbeddedPolicyPackage> getPackagesByEligible(String eligibility) {
		
		System.out.println("Method called");
		
		System.out.println("Policy all " + policyRepository.findAll());
		List<Policy.EmbeddedPolicyPackage> packages = policyRepository.findAll()
				.stream()
				.flatMap(policy -> policy.getPackages().stream())
				.filter(pkg -> pkg.getEligibility() != null && pkg.getEligibility().equalsIgnoreCase(eligibility))
				.toList();
		
		System.out.println("Packages: " + packages);
		 
		 return packages;
	}
	
	public Policy getPolicyByPackageId(String packageId) {
		return policyRepository.findAll()
				.stream()
				.filter(policy -> policy.getPackages()
						.stream()
						.anyMatch(pkg -> pkg.getPackageId().equals(packageId)))
				.findFirst()
				.orElse(null);
	}
	
	public Policy.EmbeddedPolicyPackage getPackageByPolicyId(String packageId, String policyId) {
		return policyRepository.findAll()
				.stream()
				.filter(policy -> policy.getId().equals(policyId))
				.flatMap(policy -> policy.getPackages().stream())
				.filter(pkg -> pkg.getPackageId().equals(packageId))
				.findFirst()
				.orElse(null);
		
	}
	
	public Policy.EmbeddedPolicyPackage getPackageById(String packageId) {
		return policyRepository.findAll()
				.stream()
				.flatMap(policy -> policy.getPackages().stream())
				.filter(pkg -> pkg.getPackageId().equals(packageId))
				.findFirst()
				.orElse(null);
	}
	
}
