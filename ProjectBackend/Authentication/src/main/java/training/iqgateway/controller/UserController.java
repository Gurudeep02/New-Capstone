package training.iqgateway.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import training.iqgateway.entity.Employee;
import training.iqgateway.entity.User;
import training.iqgateway.service.UserService;

@RestController
@RequestMapping("/user")
@CrossOrigin("*")
public class UserController {
	
	@Autowired
	UserService userService;
	
	public ResponseEntity<?> getUserDetails(String userEmail, String password) {
		User user =	userService.getUserDetails(userEmail, password);
		
		if(user.getRole().equalsIgnoreCase("employee")) {
			// Fetch employee details if the user is an employee
			Employee employee = userService.getEmployeeDetails(userEmail);
			if (employee == null) {
				return ResponseEntity.status(404).body("Employee not found");
			}
			return ResponseEntity.ok(employee);
		} else if (user.getRole().equalsIgnoreCase("admin") || user.getRole().equalsIgnoreCase("Insurance agent") || user.getRole().equalsIgnoreCase("Hospital admin")) {
			// Handle admin-specific logic here
			return ResponseEntity.ok(user);
		} 
		
		return ResponseEntity.notFound().build();
	}
	
	public void logoutUser(HttpSession session) {
		userService.logoutUser(session);
		// Additional logout logic can be added here if needed
	}
	
	@GetMapping("/getEmail/{email}")
	public ResponseEntity<User> getUserByEmail(@PathVariable("email") String email){
		return ResponseEntity.ok(userService.getUserDetailsByEmail(email));
	}
	
	@PatchMapping("/updatePassword/{id}")
    public ResponseEntity<User> updatePassword(@PathVariable String id, @RequestBody Map<String, String> requestBody) {
        String newPassword = requestBody.get("newPassword");
        if (newPassword == null || newPassword.isBlank()) {
            return ResponseEntity.badRequest().body(null);
        }
        User updatedUser = userService.updatePassword(id, newPassword);
        return updatedUser != null ? ResponseEntity.ok(updatedUser) : ResponseEntity.notFound().build();
    }
}
