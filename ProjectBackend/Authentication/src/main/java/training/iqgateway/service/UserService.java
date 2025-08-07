package training.iqgateway.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import jakarta.servlet.http.HttpSession;
import training.iqgateway.entity.Employee;
import training.iqgateway.entity.User;
import training.iqgateway.repository.UserRepository;

@Service
public class UserService {
	
	@Autowired
	UserRepository userRepository;
	
	@Autowired
	RestTemplate restTemplate;
	
	public Employee getEmployeeDetails(String employeeEmail) {
		System.out.println("Fetching employee details for email: " + employeeEmail);
		String url = "http://localhost:9096/employee/getEmployeeByEmail/" + employeeEmail;
		Employee employee = restTemplate.getForObject(url, Employee.class);
		return employee;
	}
	
	public User getUserDetails(String userEmail,String password) {
		
		return userRepository.findByEmailAndPassword(userEmail, password);
	}

	public void logoutUser(HttpSession session) {
		// TODO Auto-generated method stub
		if(session != null) {
			session.invalidate(); // Invalidate the session to log out the user
		}
	}
	
	public User getUserDetailsByEmail(String email) {
		return userRepository.findByEmail(email);
	}

	   public User updatePassword(String userId, String newPassword) {
	        return userRepository.findById(userId)
	                .map(user -> {
	                    user.setPassword(newPassword);
	                    return userRepository.save(user);
	                })
	                .orElse(null);
	    }
	 
	 
}
