package training.iqgateway.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import training.iqgateway.entity.Policy;
import training.iqgateway.entity.Policy.EmbeddedPolicyPackage;
import training.iqgateway.service.PolicyService;

@RestController
@RequestMapping("/policy")
public class PolicyController {

	@Autowired
	PolicyService policyService;
	
	@GetMapping("/{policyId}")
	ResponseEntity<Policy> fetchByPolicyId(@PathVariable("policyId") String policyId){
		Optional<Policy> policy = policyService.getPolicyById(policyId);
		if(policy.isEmpty()) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(policy.get());
	}
	
	@GetMapping
	ResponseEntity<List<Policy>> fetchAllPolicies(){
		List<Policy> policies = policyService.getAllPolicies();
		if(policies.isEmpty()) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(policies);
	}

	
	  
	    @GetMapping("/{policyId}/packages")
	    public ResponseEntity<List<Policy.EmbeddedPolicyPackage>> getPackagesByEligibility(
	            @PathVariable String policyId,
	            @RequestParam String eligibility) {

	      List<EmbeddedPolicyPackage> packages =  policyService.getPackagesByEligibility(policyId, eligibility); 
	      
	      return packages.isEmpty() ? ResponseEntity.notFound().build() : ResponseEntity.ok(packages);
	      
	    }
	    
	    @GetMapping("/packages/{eligibility}")
	    public ResponseEntity<List<Policy.EmbeddedPolicyPackage>> getPackagesByEligible(
	            @PathVariable("eligibility") String eligibility) {
	    	System.out.println("Eligibility: " + eligibility);

	      List<EmbeddedPolicyPackage> packages =  policyService.getPackagesByEligible(eligibility); 
	      
	      return packages.isEmpty() ? ResponseEntity.notFound().build() : ResponseEntity.ok(packages);
	      
	    }
	    
	    @GetMapping("/package/{packageId}")
	    public ResponseEntity<Policy> getPolicyByPackageId(@PathVariable("packageId") String packageId) {
	        Policy policy = policyService.getPolicyByPackageId(packageId);
	        if (policy == null) {
	            return ResponseEntity.notFound().build();
	        }
	        return ResponseEntity.ok(policy);
	    }
	    
	    @GetMapping("/{policyId}/package/{packageId}")
	    public ResponseEntity<EmbeddedPolicyPackage> getPackageByPolicyId(
	            @PathVariable("packageId") String packageId,
	            @PathVariable("policyId") String policyId) {
	        EmbeddedPolicyPackage embeddedPackage = policyService.getPackageByPolicyId(packageId, policyId);
	        if (embeddedPackage == null) {
	            return ResponseEntity.notFound().build();
	        }
	        return ResponseEntity.ok(embeddedPackage);
	    }
	    
	    @GetMapping("/package/{packageId}/details")
	    public ResponseEntity<EmbeddedPolicyPackage> getPackageById(@PathVariable("packageId") String packageId) {
	        EmbeddedPolicyPackage embeddedPackage = policyService.getPackageById(packageId);
	        if (embeddedPackage == null) {
	            return ResponseEntity.notFound().build();
	        }
	        return ResponseEntity.ok(embeddedPackage);
	    }
	    
}
