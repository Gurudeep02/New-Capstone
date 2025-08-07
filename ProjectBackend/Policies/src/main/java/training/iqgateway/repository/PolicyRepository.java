package training.iqgateway.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import training.iqgateway.entity.Policy;

@Repository
public interface PolicyRepository extends MongoRepository<Policy, String>{


}
