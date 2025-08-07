package training.iqgateway.entities;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;

@Data
@Document(collection = "HealthCards") // Maps to the "HealthCard" collection in MongoDB
public class HealthCard {

    @Id
    private String id; // "_id": "HCARD001"
    private String healthCardNo; // "HC-WS-EMP001-2025"
    private String employeeId; // "EMP001"
    private String policyId; // "POL10045TN"
    private String companyId; // "COMP001"
    private String insuranceAgencyId; // "AGENCY001"
    
    private List<PackageCoverage> packageCoverages; // List of package coverages
    private String status; // "ACTIVE"
    private LocalDate issuedDate; // "2025-01-01"
    private LocalDate expiryDate; // "2025-12-31"
    private boolean isPrimary; // true
    
    private List<Document> documents; // List of uploaded documents
    private LocalDateTime createdAt; // "2025-01-01T10:00:00Z"
    private LocalDateTime updatedAt; // "2025-07-23T12:00:00Z"

    // Nested class for PackageCoverage
    @Data
    public static class PackageCoverage {
        private String packageId; // "PKG001"
        private boolean utilized; // 0 (assuming it's a numeric value)
        private LocalDate validFrom; // "2025-01-01"
        private LocalDate validTo; // "2025-12-31"
    }

    // Nested class for Document
    @Data
    public static class Document {
        private String name; // "HealthCard.pdf"
        private String fileType; // "application/pdf"
        private String fileUrl; // URL to the document
        private LocalDateTime uploadedAt; // "2025-01-01T10:00:00Z"
    }
}