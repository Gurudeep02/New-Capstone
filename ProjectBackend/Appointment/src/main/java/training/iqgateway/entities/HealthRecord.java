package training.iqgateway.entities;

import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Date;
import java.util.List;
import java.util.Map;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import lombok.Data;

@Data
@Document(collection = "HealthRecords") // Matches the collection name in MongoDB
public class HealthRecord {

    @Id
    private String id;
    private String recordId;
    private String appointmentId; 
    private String employeeId; 
    private String healthCardId; 
    private String hospitalId;  
    @Field("testDate")
    private LocalDateTime testDate;
    private String packageId;    
    private Map<String, String> testResults; 
    
    private String doctorNotes; 
    private boolean updatedByHospital; 
    
    private List<Document> documents;
    @Field("createdAt")
    private LocalDateTime createdAt; 
    @Field("updatedAt")
    private LocalDateTime updatedAt; 

    @Data
    public static class Document {
        private String fileName; 
        private String fileType;
        private String fileUrl;
        @Field("uploadedAt")
        private LocalDateTime uploadedAt; 
        }
}