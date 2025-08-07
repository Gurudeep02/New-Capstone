package training.iqgateway.controller;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import training.iqgateway.entities.HealthCard;
import training.iqgateway.service.HealthCardService;

@RestController
@RequestMapping("/healthcard")
public class HealthCardController {

	@Autowired
	HealthCardService healthService;

	@PostMapping("/addHealthCard")
	public ResponseEntity<HealthCard> addHealthCard(@RequestBody HealthCard card) {

		HealthCard healthCard = healthService.addHealthCard(card);

		if (healthCard == null) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(healthCard);
	}
	
	@PutMapping("/updateHealthCard/{healthCardNo}/status/{status}/")
	public ResponseEntity<HealthCard> updateHealthCard(@PathVariable("status") String status,@PathVariable("healthCardNo") String healthCardNo) {

		HealthCard healthCard = healthService.updateHealthCard(healthCardNo, status);
		if (healthCard == null) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(healthCard);
	}
	
	@GetMapping("/getHealthCardById/{healthCardNo}")
	public ResponseEntity<HealthCard> getHealthCardById(@PathVariable("healthCardNo") String healthCardNo) {

		HealthCard healthCard = healthService.getHealthCardById(healthCardNo);
		if (healthCard == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(healthCard);
	}
	
	@PostMapping("/updateDocuments/{healthCardNo}")
	public ResponseEntity<HealthCard> updateDocuments(@PathVariable("healthCardNo") String healthCardNo, @RequestBody HealthCard.Document document) {

		return( ResponseEntity.ok(healthService.updateDocuments(healthCardNo, document)));
	}
	
	@GetMapping("/getDocuments/{healthCardNo}")
	public ResponseEntity<HealthCard.Document> getDocuments(@PathVariable("healthCardNo") String healthCardNo) {

		HealthCard.Document healthCard = healthService.getDocuments(healthCardNo);
		if (healthCard == null) {
			return ResponseEntity.notFound().build();
		}
		
		return ResponseEntity.ok(healthCard);
	}
	
	@PutMapping("/updatePackages/{healthCardNo}")
	public ResponseEntity<HealthCard> modifyPackages(@PathVariable("healthCardNo") String healthCardNo, @RequestBody HealthCard.PackageCoverage packageCoverage) {

		HealthCard healthCard = healthService.updatePackages(healthCardNo, packageCoverage);
		if (healthCard == null) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(healthCard);
	}
	
	@DeleteMapping("/deleteHealthCard/{healthCardNo}")
	public ResponseEntity<Void> deleteHealthCard(@PathVariable("healthCardNo") String healthCardNo) {
		
		healthService.deleteHealthCard(healthCardNo);
		return ResponseEntity.noContent().build();
	}
	
	@PatchMapping("/updateValidity/{healthCardNo}")
	public ResponseEntity<HealthCard> updateValidity(@PathVariable("healthCardNo") String healthCardNo, LocalDate startDate, LocalDate endDate) {
		
		HealthCard updatedHealthCard = healthService.updateValidity(healthCardNo, startDate, endDate);
		if (updatedHealthCard == null) {
			return ResponseEntity.badRequest().build();
		}
		return ResponseEntity.ok(updatedHealthCard);
	}
	
	@GetMapping("/getAllHealthCards/{utilized}")
	public ResponseEntity<List<String>> getAllHealthCards(@PathVariable("utilized") boolean utilized) {
	    List<String> healthCards = healthService.getAllHealthCards(utilized);
	    return healthCards.isEmpty() 
	        ? ResponseEntity.noContent().build() 
	        : ResponseEntity.ok(healthCards);
	}
	
	@GetMapping("/getAllHealthCardsByEmployeeId/{employeeId}")
	public ResponseEntity<HealthCard> getAllHealthCardsByEmployeeId(@PathVariable("employeeId") String employeeId) {
		HealthCard healthCards = healthService.getAllHealthCardsByEmployeeId(employeeId);
		if (healthCards == null) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(healthCards);
	}
	
	@GetMapping("/getAllEmployeeIdsHealthCards")
	public ResponseEntity<List<String>> getAllEmployeeIdsHealthCards() {
		List<String> healthCards = healthService.getAllEmployeeIdsWithHealthCards();
		if (healthCards.isEmpty()) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.ok(healthCards);
	}
	
	@PutMapping("/updateHealthCardStatus/{healthCardNo}/{status}")
	public ResponseEntity<HealthCard> updateHealthCardStatus(@PathVariable("healthCardNo") String healthCardNo, @PathVariable("status") boolean status) {
		HealthCard updatedHealthCard = healthService.updateHealthCardStatus(healthCardNo, status);
		if (updatedHealthCard == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(updatedHealthCard);
	}

	
}
