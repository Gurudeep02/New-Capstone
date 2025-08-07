package training.iqgateway.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import training.iqgateway.entity.Employee;
import training.iqgateway.entity.LoginRequest;

@Service
public class LoginService {
	
	@Autowired
	RestTemplate restTemplate;
	
	

}