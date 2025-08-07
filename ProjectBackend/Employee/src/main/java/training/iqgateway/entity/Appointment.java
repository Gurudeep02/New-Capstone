package training.iqgateway.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import lombok.Data;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Date;
import java.util.List;

@Document(collection = "appointments")
@Data
public class Appointment {

    @Id
    private String id;
    
    private String appointmentId;
    private String employeeId;
    private String hospitalId;
    private String healthCardId;
    private String packageId;

    @Field("bookingDate")
    private LocalDateTime bookingDate;  // Using Date for proper MongoDB date mapping

    @Field("timeSlot")
    private LocalDateTime timeSlot;     // Using Date instead of LocalTime for full datetime

    private String status;
    private boolean verificationStatus;
    private String specialRequirements;

    private List<StatusHistory> statusHistory;

    @Field("createdAt")
    private LocalDateTime createdAt;
    
    @Field("updatedAt")
    private LocalDateTime updatedAt;

    @Data
    public static class StatusHistory {
        private String status;
        private String updatedBy;
        private String reason;
        
        @Field("timestamp")
        private LocalDateTime timestamp;  // Using Date for MongoDB date mapping
    }
    
    public String toString() {
		return "Appointment{" +
				"id='" + id + '\'' +
				", appointmentId='" + appointmentId + '\'' +
				", employeeId='" + employeeId + '\'' +
				", hospitalId='" + hospitalId + '\'' +
				", healthCardId='" + healthCardId + '\'' +
				", packageId='" + packageId + '\'' +
				", bookingDate=" + bookingDate +
				", timeSlot=" + timeSlot +
				", status='" + status + '\'' +
				", verificationStatus=" + verificationStatus +
				", specialRequirements='" + specialRequirements + '\'' +
				", statusHistory=" + statusHistory +
				", createdAt=" + createdAt +
				", updatedAt=" + updatedAt +
				'}';
	} 
}