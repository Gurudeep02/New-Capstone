package training.iqgateway.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import training.iqgateway.entities.HealthRecord;

public interface HealthRecordRepository extends MongoRepository<HealthRecord, String> {

}
