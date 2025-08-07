package training.iqgateway.entities;
//
//import java.time.LocalDate;
//import java.time.LocalDateTime;
//import java.util.List;
//
//import org.springframework.data.annotation.Id;
//import org.springframework.data.mongodb.core.mapping.Document;
//
//import lombok.Data;
//
//@Document(collection = "Company")
//@Data
//public class Company {
//    @Id
//    private String id; // "COMP001"
//    private String name; // "WeSuccess"
//    private Boolean partnershipStatus;
//    private Boolean yearlyUtilizationVerified;
//    private List<AgencyPartnership> agencies;
//    private LocalDateTime createdAt;
//    private LocalDateTime updatedAt;
//
//    @Data
//    public static class AgencyPartnership {
//        private String agencyId; // Reference to Agency collection
//        
//        private LocalDateTime partnershipStartDate;
//        private LocalDateTime partnershipEndDate;
//        private String partnershipType;
//        private ContactPerson contactPerson;
//        private List<ProvidedPolicy> policiesProvided;
//
//        @Data
//        public static class ContactPerson {
//            private String name;
//            private String email;
//            private String phone;
//        }
//
//        @Data
//        public static class ProvidedPolicy {
//            private String policyId; // Reference to Policy collection
//            
//            private LocalDateTime policyStartDate;
//            private LocalDateTime policyEndDate;
//            private String status;
//            private String eligibility;
//            private List<String> packageIds; // Reference to Package collection
//
//        }
//    }
//}
// Company.java
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;

@Document(collection = "Company")
@Data
public class Company {
    @Id
    private String id;
    private String name;
    private Boolean partnershipStatus;
    private Boolean yearlyUtilizationVerified;
    private List<AgencyPartnership> agencies;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Data
    public static class AgencyPartnership {
        private String agencyId;
        private LocalDateTime partnershipStartDate;
        private LocalDateTime partnershipEndDate;
        private String partnershipType;
        private ContactPerson contactPerson;
        private List<ProvidedPolicy> policiesProvided;

        @Data
        public static class ContactPerson {
            private String name;
            private String email;
            private String phone;
        }

        @Data
        public static class ProvidedPolicy {
            private String policyId;
            private List<SelectedPackage> packages; // Multiple per policy!

            @Data
            public static class SelectedPackage {
                private String packageId;
                private String eligibility;
                private LocalDateTime packageStartDate;
                private LocalDateTime packageEndDate;
            }
        }
    }
}
