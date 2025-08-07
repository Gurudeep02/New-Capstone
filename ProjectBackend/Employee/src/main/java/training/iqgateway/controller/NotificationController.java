package training.iqgateway.controller;

import org.springframework.web.bind.annotation.*;

import training.iqgateway.entity.Notification;
import training.iqgateway.service.NotificationService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;

import java.util.List;
@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "http://localhost:5173")  // Adjust based on your frontend URL
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @GetMapping("/employee/{employeeId}")
    public List<Notification> getEmployeeNotifications(@PathVariable String employeeId) {
        return notificationService.getNotificationsForEmployee(employeeId);
    }

    @PostMapping("/markread/{notificationId}")
    public ResponseEntity<?> markNotificationAsRead(@PathVariable String notificationId) {
        boolean updated = notificationService.markAsRead(notificationId);
        if (updated) {
            return ResponseEntity.ok().build();
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Notification not found");
        }
    }
}


