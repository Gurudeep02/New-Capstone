package training.iqgateway.entities;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import lombok.Data;

@Data
@Document(collection = "InsuranceAgency")
public class InsuranceAgency {

    @Id
    private String id;
    
    private String name;
    
    private List<String> policyIds;  // Added field for policy IDs
    
    private Contact contact;
    
    private List<HospitalPartner> hospitalPartners;
    
    private List<CompanyPartner> companyPartners;
    
    private LocalDateTime createdAt;
    
    @Field("updatedAt")
    private LocalDateTime updatedAt;

    @Data
    public static class Contact {
        private String phone;
        private String email;
        private String website;
    }

    @Data
    public static class HospitalPartner {
        private String hospitalId;
        private LocalDateTime partnershipStartDate;
        private LocalDateTime partnershipEndDate;
        private LocalDateTime updatedAt;
        private String status;
    }

    @Data
    public static class CompanyPartner {
        private String companyId;
        private LocalDateTime partnershipStartDate;
        private LocalDateTime partnershipEndDate;
        private LocalDateTime updatedAt;
    }
}