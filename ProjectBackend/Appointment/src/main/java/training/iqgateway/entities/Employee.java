package training.iqgateway.entities;

import java.time.LocalDate;
import java.time.LocalDateTime;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;

@Document(collection = "employees")
@Data
public class Employee {

    @Id
    private String id;  // corresponds to _id in MongoDB

    private String name;

    private String email;

    private String companyId;

    private String department;

    private String policyId;

    private String experience;

    private String employmentType;

    private boolean isEligible;

    private String phoneNumber;

    private double annualCoverageLimit;

    private double utilizedAmount;

    private LocalDate lastCheckupDate;

    private LocalDate nextCheckupDue;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
    
}