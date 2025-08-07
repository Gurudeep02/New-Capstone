package training.iqgateway.entities;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Document(collection = "Policy")
public class Policy {
    
    @Id
    private String id;
    
    private String name;
    private String description;
    private Coverage coverage;
    private List<EmbeddedPolicyPackage> packages;
    
    private LocalDate validFrom;  // e.g. "2025-01-01"
    private LocalDate validTo;    // e.g. "2025-12-31"
    
    private String status;
    private LocalDateTime createdAt; // e.g. "2025-01-01T08:00:00"
    private LocalDateTime updatedAt; // e.g. "2025-01-01T08:00:00"
    
    @Data
    public static class Coverage {
        private Integer amount;      // e.g. 100000
        private String currency;     // e.g. "INR"
    }
    
    @Data
    public static class EmbeddedPolicyPackage {
        private String packageId;
        private String name;
        private String description;
        private List<String> testsIncluded;
        private PackagePricing pricing;
        private List<String> features;
        private Boolean isActive;
        private LocalDateTime createdAt; // e.g. "2025-01-01T10:00:00"
        private LocalDateTime updatedAt; // e.g. "2025-01-01T10:00:00"
        private String eligibility;      // e.g. "less than 2 yrs"
        
        @Data
        public static class PackagePricing {
            private Double mrp;          // e.g. 2499
            private Double offerPrice;   // e.g. 1099
            private String currency;     // e.g. "INR"
            private Double discount;     // e.g. 56
        }
    }
}
