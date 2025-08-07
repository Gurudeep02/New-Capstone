package training.iqgateway.service;

import org.springframework.stereotype.Service;

import training.iqgateway.entity.Notification;
import training.iqgateway.repository.NotificationRepository;

import org.springframework.beans.factory.annotation.Autowired;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class NotificationService {
    @Autowired
    private NotificationRepository notificationRepository;

    public void saveNotification(Notification notification) {
    	System.out.print("Came to save method in Notification service");
        notificationRepository.save(notification);
    }

    public List<Notification> getNotificationsForEmployee(String employeeId) {
        // Retrieve notifications ordered by creation date descending
        return notificationRepository.findByEmployeeIdOrderByCreatedAtDesc(employeeId);
    }

    public boolean markAsRead(String notificationId) {
        Optional<Notification> optNotification = notificationRepository.findById(notificationId);
        if (optNotification.isPresent()) {
            Notification notification = optNotification.get();
            if (Boolean.TRUE.equals(notification.getRead())) {
                return true;  // Already marked read
            }
            notification.setRead(true);
            notificationRepository.save(notification);
            return true;
        }
        return false;  // Not found
    }
}
