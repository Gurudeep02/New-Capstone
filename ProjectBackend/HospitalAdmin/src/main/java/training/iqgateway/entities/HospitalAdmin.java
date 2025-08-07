package training.iqgateway.entities;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.Date;
import java.util.List;

@Document(collection = "Hospital")
@Data
public class HospitalAdmin {

    @Id
    private String id; // maps to _id in MongoDB

    private String hospitalId;
    private String name;
    private Contact contact;
    private Address address;
    private OperatingHours operatingHours;
    private double rating;
    private String type;
    private List<String> specialties;
    private boolean isActive;
    private String networkTier;
    private String imageUrl;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<Agency> agencies;

    // --- Nested Static Classes ---
    @Data
    public static class Contact {
        private String phone;
        private String email;
        private String website;
        // getters and setters
        // Optionally: constructors
    }
    @Data
    public static class Address {
        private String street;
        private String city;
        private String state;
        private String pincode;
        // getters and setters
    }
    @Data
    public static class OperatingHours {
        private String open;
        private String close;
        private boolean emergency;
        // getters and setters
    }
    
    @Data
    public static class Agency {
        private String agencyId;
        private String name;
        private List<String> policies;
        // getters and setters
    }

    // --- Getters and Setters for all fields ---

    // You can generate these automatically (in your IDE or with Lombok: @Data)
}

