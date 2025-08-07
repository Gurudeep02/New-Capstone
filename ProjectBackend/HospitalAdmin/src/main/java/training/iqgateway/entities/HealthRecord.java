package training.iqgateway.entities;

//import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;

@Data
@Document(collection = "HealthRecords") // Matches the collection name in MongoDB
public class HealthRecord {

    @Id
    private String id; // "_id": "REC001"
    private String recordId;
    private String appointmentId; // "APP001"
    private String employeeId; // "EMP001"
    private String healthCardId; // "HCARD001"
    private String hospitalId; // "HOSP001"
    private LocalDateTime testDate; // "2025-07-25" (parsed as LocalDate)
    private String packageId; // "PKG001"
    
    // Stores test results like {"bloodTest": "Normal", "ecg": "Stable"}
    private Map<String, String> testResults; 
    
    private String doctorNotes; // "All results within normal range..."
    private boolean updatedByHospital; // true
    
    private List<Document> documents; // List of embedded documents
    private LocalDateTime createdAt; // "2025-07-25T15:00:00Z"
    private LocalDateTime updatedAt; // "2025-07-25T15:00:00Z"

    @Data
    public static class Document {
        private String fileName; // "blood_test_report.pdf"
        private String fileType; // "application/pdf"
        private String fileUrl; // "https://yourserver.com/uploads/REC001_blood_test_report.pdf"
        private LocalDateTime uploadedAt; // "2025-07-25T15:00:00Z"
    }
}