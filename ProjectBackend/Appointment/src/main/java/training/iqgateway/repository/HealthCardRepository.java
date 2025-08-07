package training.iqgateway.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import training.iqgateway.entities.HealthCard;

public interface HealthCardRepository extends MongoRepository<HealthCard, String> {

	HealthCard findByHealthCardNo(String healthCardNo);

	HealthCard findByEmployeeId(String employeeId);

}
