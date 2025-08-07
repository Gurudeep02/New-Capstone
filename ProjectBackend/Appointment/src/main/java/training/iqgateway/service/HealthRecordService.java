package training.iqgateway.service;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import training.iqgateway.entities.HealthRecord;
import training.iqgateway.entities.HealthRecord.Document;
import training.iqgateway.repository.HealthRecordRepository;

@Service
public class HealthRecordService {

	@Autowired
	HealthRecordRepository healthRecordRepository;

	public HealthRecord saveRecord(HealthRecord record) {
		
		System.out.println("Saving Health Record: " + record);
		// TODO Auto-generated method stub
		String dateString = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
		
		String healthCardId = "HREC" + record.getEmployeeId() + "_" + dateString;
		record.setRecordId(healthCardId);
		record.setCreatedAt(LocalDateTime.now());
		record.setUpdatedAt(LocalDateTime.now());
			return healthRecordRepository.save(record);
		
	}

	public List<HealthRecord> getAllByEmployeeId(String employeeId) {
		// TODO Auto-generated method stub
		List<HealthRecord> records = healthRecordRepository.findAllByEmployeeId(employeeId);
		if (records != null && !records.isEmpty()) {
			return records;
		}
		return null;
	}

	public HealthRecord getByAppointmentId(String appointmentId) {
		// TODO Auto-generated method stub
		HealthRecord record = healthRecordRepository.findByAppointmentId(appointmentId);
		if (record != null) {
			return record;
		}
		return null;
	}

	public List<HealthRecord> getAllHealthRecords() {
		// TODO Auto-generated method stub
		return healthRecordRepository.findAll();
	}

	public List<HealthRecord> getAllByHospitalId(String hospitalId) {
		// TODO Auto-generated method stub
		List<HealthRecord> records = healthRecordRepository.findAllByHospitalId(hospitalId);
		return records;
	}

	public HealthRecord addDocuments(String appointmentId, Document document) {
		// TODO Auto-generated method stub
		HealthRecord healthRecord = healthRecordRepository.findByAppointmentId(appointmentId);
		if (healthRecord != null) {
			healthRecord.getDocuments().add(document);
			healthRecord.setUpdatedAt(LocalDateTime.now());
			return healthRecordRepository.save(healthRecord);
		}
		return null;
	}
}
