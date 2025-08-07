package training.iqgateway.repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import training.iqgateway.entities.Appointment;

@Repository
public interface AppointmentRepository extends MongoRepository<Appointment, String> {

	List<Appointment> findAllByEmployeeId(String employeeId);

	List<Appointment> findAllByHealthCardId(String healthCardId);

	List<Appointment> findAllByStatusIgnoreCase(String status);

	Appointment findByAppointmentId(String appointmentId);

	List<Appointment> findAllByHospitalId(String hospitalId);
	
	@Query("{'bookingDate': { $gte: ?0, $lte: ?1 } }")
	List<Appointment> findAllByBookingDateBetween(LocalDateTime startDate, LocalDateTime endDate);
	
	@Query("{'appointmentId': ?0, 'bookingDate': { $gte: ?1, $lte: ?2 } }")
	List<Appointment> findByAppointmentIdAndBookingDateBetween(
		        String appointmentId,
		        LocalDateTime startDate,
		        LocalDateTime endDate
		    );

	@Query("{'hospitalId': ?0, 'bookingDate': { $gte: ?1, $lte: ?2 } }")
	 List<Appointment> findAllByHospitalIdAndBookingDateBetween(String hospitalId, LocalDateTime of, LocalDateTime of2);

	@Query("{'healthCardId': ?0, 'bookingDate': { $gte: ?1, $lte: ?2 } }")
	List<Appointment> findAllByHealthCardIdAndBookingDate(String healthCardId, LocalDateTime of, LocalDateTime of2);

	@Query("{'healthCardId': ?0, 'bookingDate': { $gte: ?1, $lte: ?2 }, 'status': ?3 }")
	List<Appointment> findAllByHealthCardIdAndBookingDateAndStatus(String healthCardId, LocalDateTime of, LocalDateTime of2,
			String status);

	@Query("{'hospitalId': ?0, 'bookingDate': { $gte: ?1, $lte: ?2 }, 'status': ?3 }")
	List<Appointment> findAllByHospitalIdAndBookingDateBetweenAndStatusIgnoreCase(String hospitalId,
			LocalDateTime startDate, LocalDateTime endDate, String status);
	
	
	@Query("{'employeeId': ?0, 'bookingDate': { $gte: ?1, $lte: ?2 } }")
	List<Appointment> findAllAppointmentsByEmployeeIdAndBookingDateBetween(
			String employeeId, LocalDateTime startDate, LocalDateTime endDate);

	@Query("{'healthCardId': ?0, 'bookingDate': { $gte: ?1, $lte: ?2 } }")
	List<Appointment> findAllByHealthCardNoAndBookingDate(String healthCardId, LocalDateTime startDate,
			LocalDateTime endDate);

	@Query("{'hospitalId': ?0, " +
		       "'bookingDate': { $gte: ?1, $lte: ?2 }, " +
		       "'status': { $regex: ?3, $options: 'i' } }")
		List<Appointment> findAllByHospitalIdAndBookingDateBetweenAndStatus(
		    String hospitalId,
		    LocalDateTime startDate,
		    LocalDateTime endDate,
		    String status);
}
