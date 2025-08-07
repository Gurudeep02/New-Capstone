package training.iqgateway.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import training.iqgateway.entities.Employee;

@Repository
public interface EmployeeRepository extends MongoRepository<Employee, String> {
	
}
