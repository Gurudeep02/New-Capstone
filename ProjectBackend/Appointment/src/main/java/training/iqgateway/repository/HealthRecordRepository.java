package training.iqgateway.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import training.iqgateway.entities.HealthCard;
import training.iqgateway.entities.HealthRecord;

public interface HealthRecordRepository extends MongoRepository<HealthRecord, String> {

	HealthRecord findByEmployeeId(String employeeId);

	List<HealthRecord> findAllByEmployeeId(String employeeId);

	HealthRecord findByAppointmentId(String appointmentId);


	List<HealthRecord> findAllByHospitalId(String hospitalId);


}
