package training.iqgateway.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;

import jakarta.servlet.http.HttpSession;
import training.iqgateway.entity.Employee;
import training.iqgateway.entity.LoginRequest;

@RestController
@RequestMapping("/authenticate")
public class LoginController {

    @Autowired
    UserController userController;

    @PostMapping("/login")
    public ResponseEntity<?> authenticate(@RequestBody LoginRequest loginRequest, HttpSession session) {
        ResponseEntity<?> object = userController.getUserDetails(loginRequest.getEmail(), loginRequest.getPassword());

        if (object.getStatusCode().is2xxSuccessful()) {
            if (object.getBody() instanceof Employee) {
                Employee employee = (Employee) object.getBody();
                session.setAttribute("employee", employee);

                // --- Register the JavaTimeModule to handle LocalDateTime fields ---
                ObjectMapper mapper = new ObjectMapper();
                mapper.registerModule(new JavaTimeModule());
                Map<String, Object> response = new HashMap<>(mapper.convertValue(employee, Map.class));
                response.put("role", "employee");

                return ResponseEntity.ok(response);
            } else {
                session.setAttribute("user", object.getBody());
                return ResponseEntity.ok(object.getBody());
            }
        } else {
            return ResponseEntity.status(object.getStatusCode()).body("Authentication failed");
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logoutFunction(HttpSession session){
        userController.logoutUser(session);
        return ResponseEntity.ok("Logout Succesfull");
    }
}
