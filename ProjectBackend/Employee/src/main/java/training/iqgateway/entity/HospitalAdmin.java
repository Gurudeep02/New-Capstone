package training.iqgateway.entity;

import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;

@Data
@Document(collection = "Hospital")
public class HospitalAdmin {
		
	@Id
	String id;
	String hospitalId;
	String name;
	Double rating;
	String type;
	boolean isActive;
	String networkTier;
	String imageUrl;
	LocalDateTime createdAt;
	LocalDateTime updatedAt;
	List<String> policyIds;
	List<String> agencyIds;
	List<String> specialties;
	
	@Data
	public static class Contact{
		String phone;
		String email;
		String website;
	}
	
	@Data
	public static class Address{
		String street;
		String city;
		String state;
		String pincode;
	}
	
	@Data
	public static class OperatingHours{
		LocalTime open;
		LocalTime close;
		Boolean emergency;
	}
	
}
