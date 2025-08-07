package training.iqgateway.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import training.iqgateway.entities.InsuranceAgency;

public interface InsuranceAgencyRepository extends MongoRepository<InsuranceAgency, String> {

}
