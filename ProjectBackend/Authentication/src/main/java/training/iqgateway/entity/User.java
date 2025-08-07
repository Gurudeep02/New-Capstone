package training.iqgateway.entity;

import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;

@Data
@Document(collection = "Users")
public class User {
		private String id;
	private String username;
	private String password;
	private String role; // e.g., "USER", "ADMIN"
	private String email;
	private String companyId;// to indicate if the user is active or not
	private String phone;
	// Additional fields can be added as needed, such as email, first name, last name, etc.
}
