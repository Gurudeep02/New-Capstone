package training.iqgateway.entities;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;

import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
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

    private LocalDate bookingDate;
    private LocalTime timeSlot;

    private String status;
    private boolean verificationStatus;
    private String specialRequirements;

    private List<StatusHistory> statusHistory;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Data
    public static class StatusHistory {
        private String status;
        private String updatedBy;
        private String reason;
        private LocalDateTime timestamp;

        // Getters and setters
    }
}
