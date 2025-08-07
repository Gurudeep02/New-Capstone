package training.iqgateway.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
//import org.springframework.data.mongodb.repository.Query;
import training.iqgateway.entities.Company;

import java.util.List;
import java.util.Optional;

public interface CompanyRepository extends MongoRepository<Company, String> {
    
//    @Query("{'agencies.agency.$id': ?0}")
    List<Company> findByAgenciesAgencyId(String agencyId);
    
    
//    @Query("{'agencies.policiesProvided.policy.$id': ?0}")
    List<Company> findByAgenciesPoliciesProvidedPolicyId(String policyId);
    
    List<Company> findByPartnershipStatus(Boolean status);
    
    List<Company> findByNameContainingIgnoreCase(String name);
    
    Company findByIdAndAgenciesAgencyId(String companyId, String agencyId);
}


