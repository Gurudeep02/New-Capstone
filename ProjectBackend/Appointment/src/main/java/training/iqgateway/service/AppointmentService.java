package training.iqgateway.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.crossstore.ChangeSetPersister.NotFoundException;
import org.springframework.stereotype.Service;

import training.iqgateway.entities.Appointment;
import training.iqgateway.entities.Appointment.StatusHistory;
import training.iqgateway.entities.HealthCard;
import training.iqgateway.repository.AppointmentRepository;
import training.iqgateway.repository.HealthCardRepository;
import training.iqgateway.repository.HealthRecordRepository;

@Service
public class AppointmentService {

	@Autowired
	AppointmentRepository appointmentRepository;
	
	@Autowired
	HealthCardRepository cardRepository;
	
	@Autowired
	HealthRecordRepository healthRecordRepository;
	
	public Appointment addAppointment(Appointment appointment) {
		
		 String dateString = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
		     
		 String appointmentId = appointment.getEmployeeId() + "_" + dateString;
				 
		 appointment.setAppointmentId(appointmentId);
		appointment.setCreatedAt(LocalDateTime.now());
		appointment.setUpdatedAt(LocalDateTime.now());
		return appointmentRepository.save(appointment);
	}
	
	public List<Appointment> getAllAppointments(){
		return appointmentRepository.findAll();
	}
	
	public List<Appointment> getAllAppointmentsByEmployeeId(String employeeId){
		return appointmentRepository.findAllByEmployeeId(employeeId);
	}
	
	public List<Appointment> getAllAppointmentsByHealthCardId(String healthCardId, int year) {
		LocalDateTime startDate = LocalDateTime.of(year, 1, 1, 0, 0);
	    LocalDateTime endDate = LocalDateTime.of(year, 12, 31, 23, 59, 59);
		return appointmentRepository.findAllByHealthCardNoAndBookingDate(healthCardId,startDate,endDate);
	}
	
	public List<Appointment> getAllAppointmentsByStatus(String status){
		return appointmentRepository.findAllByStatusIgnoreCase(status);
	}
	
	public List<Appointment> getAllAppointmentsByHealthCardIdAndByStatus(String healthCardId, String status,int year) {
		return appointmentRepository.findAllByHealthCardIdAndBookingDateAndStatus(healthCardId, LocalDateTime.of(year, 1, 1, 0, 0), LocalDateTime.of(year, 12, 31, 23, 59, 59), status);
	}
	
	public Appointment addStatusHistory(String appointmentId, Appointment.StatusHistory history) {
		Appointment appointment = appointmentRepository.findByAppointmentId(appointmentId);
		
		if(appointment != null) {
			appointment.getStatusHistory().add(history);
			appointment.setUpdatedAt(LocalDateTime.now());
			return appointment;
		}
		return null;
	}
	
	public Appointment modifyStatus(String appointmentId, String status) {
		Appointment appointment = appointmentRepository.findByAppointmentId(appointmentId);
		
		if(appointment != null) {
			appointment.setStatus(status);
			appointment.setUpdatedAt(LocalDateTime.now());
			return appointment;
		}
		return null;
	}
	
	public List<Appointment> getAllAppointmentsByHospital(String hospitalId){
		return appointmentRepository.findAllByHospitalId(hospitalId);
	}
	
	public Appointment modifyVerificationStatus(String appointmentId, boolean status) {
		Appointment appointment = appointmentRepository.findByAppointmentId(appointmentId);
		
		if(appointment != null) {
			appointment.setVerificationStatus(status);
			appointment.setUpdatedAt(LocalDateTime.now());
			return appointment;
		}
		return null;
	}
	
	 public Appointment getAppointmentsByEmployeeIdAndBookingYear(String appointmentId,int year,Appointment.StatusHistory statusHistory) {
		    LocalDateTime startDate = LocalDateTime.of(year, 1, 1, 0, 0);
		    LocalDateTime endDate = LocalDateTime.of(year, 12, 31, 23, 59, 59);
	        List<Appointment> appointments = appointmentRepository.findByAppointmentIdAndBookingDateBetween(appointmentId,startDate, endDate);
	        appointments.stream()
			.filter(appointment -> !appointment.getStatus().equalsIgnoreCase("cancelled"))
			.findFirst()
			.ifPresent(appointment -> {
				appointment.getStatusHistory().add(statusHistory);
				appointment.setUpdatedAt(LocalDateTime.now());
				appointmentRepository.save(appointment);
			});
	        return appointments.isEmpty() ? null : appointments.get(0);
	    }

	 public List<Appointment> getAppointmentsByBookingYear(int year) {
		    LocalDateTime startDate = LocalDateTime.of(year, 1, 1, 0, 0);
		    LocalDateTime endDate = LocalDateTime.of(year, 12, 31, 23, 59, 59);
		    return appointmentRepository.findAllByBookingDateBetween(startDate, endDate);
		}

	 public Appointment getAppointmentById(String appointmentId) {
		// TODO Auto-generated method stub
		return appointmentRepository.findByAppointmentId(appointmentId);
	 }

	 public List<Appointment> getAllAppointmentsByHospitalAndYear(String hospitalId, int year) {
		    LocalDateTime startDate = LocalDateTime.of(year, 1, 1, 0, 0);
		    LocalDateTime endDate = LocalDateTime.of(year, 12, 31, 23, 59, 59);
	     return appointmentRepository.findAllByHospitalIdAndBookingDateBetween(hospitalId, startDate, endDate);
	 }
	 
	 public List<Appointment> getAllAppointmentsByHospitalIdAndYearAndStatus(String hospitalId, int year, String status) {
		    LocalDateTime startDate = LocalDateTime.of(year, 1, 1, 0, 0);
		    LocalDateTime endDate = LocalDateTime.of(year, 12, 31, 23, 59, 59);
	     return appointmentRepository.findAllByHospitalIdAndBookingDateBetweenAndStatus(hospitalId, startDate, endDate, status);
	 }

	 public Appointment updateStatus(String appointmentId,
             String newStatus,
             String updatedBy,
             String reason) {

Appointment appointment = appointmentRepository.findByAppointmentId(appointmentId);

if (appointment == null) {
throw new RuntimeException("Appointment not found!");
}

// Update current status
appointment.setStatus(newStatus);

// Add *only* one new status object (not whole array!)
StatusHistory historyEntry = new StatusHistory();
historyEntry.setStatus(newStatus);
historyEntry.setUpdatedBy(updatedBy);
historyEntry.setReason(reason);
historyEntry.setTimestamp(LocalDateTime.now());

if (appointment.getStatusHistory() == null) {
appointment.setStatusHistory(new ArrayList<>());
}
appointment.getStatusHistory().add(historyEntry);

appointment.setUpdatedAt(LocalDateTime.now());

return appointmentRepository.save(appointment);
}

	 public List<Appointment> getAllAppointmentsByEmployeeIdAndByYear(String employeeId, int year) {
		// TODO Auto-generated method stub
		return appointmentRepository.findAllAppointmentsByEmployeeIdAndBookingDateBetween(
				employeeId, 
				LocalDateTime.of(year, 1, 1, 0, 0), 
				LocalDateTime.of(year, 12, 31, 23, 59, 59));
	 }

	 public Appointment updateBookingDate(String appointmentId, LocalDateTime bookingDate, LocalDateTime bookingTime) {
	        Appointment optAppointment = appointmentRepository.findByAppointmentId(appointmentId);
	        if (optAppointment != null) {
	            Appointment appointment = optAppointment;
	            if (bookingDate != null) {
	                appointment.setBookingDate(bookingDate);
	                appointment.setTimeSlot(bookingTime);
	            }
	            appointment.setUpdatedAt(LocalDateTime.now());
	            return appointmentRepository.save(appointment);
	        }
	        return null;
	    }

}