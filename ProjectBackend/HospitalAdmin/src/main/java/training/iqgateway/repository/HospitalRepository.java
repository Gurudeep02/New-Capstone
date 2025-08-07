package training.iqgateway.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import training.iqgateway.entities.HospitalAdmin;

@Repository
public interface HospitalRepository extends MongoRepository<HospitalAdmin, String> {

	Optional<HospitalAdmin> findByHospitalId(String hospitalId);

}
