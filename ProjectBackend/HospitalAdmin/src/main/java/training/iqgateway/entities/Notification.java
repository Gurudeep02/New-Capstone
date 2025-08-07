package training.iqgateway.entities;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.time.LocalDateTime;
import java.time.ZonedDateTime;
import java.util.List;

@Data
@Document(collection = "NotificationCollection")
public class Notification {

    @Id  // MongoDB document _id
    private String id;

    private String employeeId;

    @Field("appointmentId")
    private String appointmentId;

    @Field("title")
    private String title;

    @Field("message")
    private String message;

    @Field("type")
    private String type; // e.g. "appointment"

    @Field("read")
    private Boolean read = false;

    @Field("createdAt")
    private LocalDateTime createdAt = LocalDateTime.now();

    private List<StatusHistory> statusHistory;

    @Data
    public static class StatusHistory {

        @Field("status")
        private String status;

        @Field("updatedBy")
        private String updatedBy;

        @Field("reason")
        private String reason;

        @Field("timestamp")
        private LocalDateTime timestamp;
    }}
