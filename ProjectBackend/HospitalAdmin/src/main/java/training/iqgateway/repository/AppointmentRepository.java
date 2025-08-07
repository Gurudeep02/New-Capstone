package training.iqgateway.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import training.iqgateway.entities.Appointment;

public interface AppointmentRepository extends MongoRepository<Appointment, String> {

}
