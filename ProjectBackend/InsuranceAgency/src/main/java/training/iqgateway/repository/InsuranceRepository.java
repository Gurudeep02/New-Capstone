package training.iqgateway.repository;

import java.util.Collection;
import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import training.iqgateway.entity.HospitalAdmin;
import training.iqgateway.entity.InsuranceAgency;

@Repository
public interface InsuranceRepository extends MongoRepository<InsuranceAgency, String> {

	List<HospitalAdmin> findByHospitalPartners();

	List<InsuranceAgency> findAllById(String agencyId);
	
}
