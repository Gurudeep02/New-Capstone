package training.iqgateway.entities;

import java.time.LocalDateTime;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;

@Document(collection = "Employee")
@Data
public class Employee {

    @Id
    private String id;  // corresponds to _id in MongoDB

    private String name;

    private String email;

    private String companyId;

    private String department;

    private String experience;

    private String employmentType;

    private boolean isEligible;

    private String phoneNumber;

    private double utilizedAmount;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    // New field: list of policies for this employee
    private List<PolicyEntry> policies;

    @Data
    public static class PolicyEntry {
        private String policyId;
        private String packageId;
        private LocalDateTime policyStartDate;
        private LocalDateTime policyEndDate;

        // Optional: add constructors or builder for easier usage
    }
}
