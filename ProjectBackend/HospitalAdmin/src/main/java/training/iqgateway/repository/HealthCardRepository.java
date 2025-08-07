package training.iqgateway.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import training.iqgateway.entities.HealthCard;

public interface HealthCardRepository extends MongoRepository<HealthCard, String> {

}
