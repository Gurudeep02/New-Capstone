package training.iqgateway.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Collections;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import training.iqgateway.entities.HealthCard;
import training.iqgateway.entities.HealthCard.PackageCoverage;
import training.iqgateway.repository.HealthCardRepository;

@Service
public class HealthCardService {

	@Autowired
	HealthCardRepository healthCardRepository;

	// HealthCard related methods

	public HealthCard addHealthCard(HealthCard card) {
		// TODO Auto-generated method stub
		String dateString = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
		String healthCardId = "HCARD" + card.getEmployeeId() + "_" + dateString;
		card.setHealthCardNo(healthCardId);
		card.setCreatedAt(LocalDateTime.now());
		card.setUpdatedAt(LocalDateTime.now());
		card.setStatus("active");
		return healthCardRepository.save(card);
	}

	public HealthCard getHealthCardById(String healthCardNo) {
		// TODO Auto-generated method stub
		return healthCardRepository.findByHealthCardNo(healthCardNo);
	}

	public HealthCard updateHealthCard(String healthCardNo, String status) {
		// TODO Auto-generated method stub
		HealthCard healthCard = healthCardRepository.findByHealthCardNo(healthCardNo);
		if (healthCard != null) {
			healthCard.setStatus(status);
			healthCard.setUpdatedAt(LocalDateTime.now());
			return healthCardRepository.save(healthCard);
		}
		return null;
	}

	public HealthCard updateDocuments(String healthCardNo, HealthCard.Document document) {
		// TODO Auto-generated method stub
		HealthCard healthCard = healthCardRepository.findByHealthCardNo(healthCardNo);

		if (healthCard.getDocuments().isEmpty()) {
			healthCard.getDocuments().add(document);
			healthCard.setUpdatedAt(LocalDateTime.now());
		} else {
			healthCard.getDocuments().set(0, document); // Assuming we replace the first document
		}
		return healthCardRepository.save(healthCard);
	}

	public HealthCard.Document getDocuments(String healthCardNo) {
		// TODO Auto-generated method stub
		HealthCard healthCard = healthCardRepository.findByHealthCardNo(healthCardNo);
		System.out.println("HelathCard value: " + healthCard);
		if (healthCard != null && !healthCard.getDocuments().isEmpty()) {
			return healthCard.getDocuments().get(0); // Assuming we return the first document
		}
		return null;
	}

	public HealthCard updatePackages(String healthCardNo, PackageCoverage packageCoverage) {
		// TODO Auto-generated method stub
		HealthCard healthCard = healthCardRepository.findByHealthCardNo(healthCardNo);
		if (healthCard != null) {
			healthCard.getPackageCoverages().set(0, packageCoverage); // Assuming we replace the first package coverage
			healthCard.setUpdatedAt(LocalDateTime.now());
			return healthCardRepository.save(healthCard);
		}

		return healthCard;
	}

	public void deleteHealthCard(String healthCardNo) {
		// TODO Auto-generated method stub
		HealthCard healthCard = healthCardRepository.findByHealthCardNo(healthCardNo);
		if (healthCard != null) {
			healthCard.getPackageCoverages().set(0, null); // Assuming we replace the first package coverage
			healthCard.setUpdatedAt(LocalDateTime.now());
			healthCardRepository.save(healthCard);
		}
	}

	public HealthCard updateValidity(String healthCardNo, LocalDate startDate, LocalDate endDate) {
		// TODO Auto-generated method stub
		HealthCard healthCard = healthCardRepository.findByHealthCardNo(healthCardNo);

		if (healthCard != null && !healthCard.getPackageCoverages().isEmpty()) {
			healthCard.getPackageCoverages().get(0).setValidFrom(startDate);
			healthCard.getPackageCoverages().get(0).setValidTo(endDate);
			healthCard.setUpdatedAt(LocalDateTime.now());
			return healthCardRepository.save(healthCard);
		}
		return null;
	}
	public List<String> getAllHealthCards(boolean utilized) {
	    try {
	        List<HealthCard> allCards = healthCardRepository.findAll();
	        
	        if (allCards == null || allCards.isEmpty()) {
	            return Collections.emptyList();
	        }

	        return allCards.stream()
	            .filter(healthCard -> 
	                healthCard != null && 
	                healthCard.getPackageCoverages() != null &&
	                !healthCard.getPackageCoverages().isEmpty() &&
	                healthCard.getPackageCoverages().get(0).isUtilized() == utilized)
	            .map(HealthCard::getEmployeeId)
	            .filter(Objects::nonNull)
	            .collect(Collectors.toList());
	            
	    } catch (Exception e) {
	        System.err.println("Error fetching health cards: " + e.getMessage());
	        return Collections.emptyList();
	    }
	}
	
	public List<String> getAllEmployeeIdsWithHealthCards() {
		// TODO Auto-generated method stub
		List<HealthCard> allCards = healthCardRepository.findAll();
		if (allCards != null && !allCards.isEmpty()) {
			return allCards.stream()
					.map(HealthCard::getEmployeeId)
					.filter(Objects::nonNull)
					.collect(Collectors.toList());
		}
		return Collections.emptyList();
	}

	public HealthCard getAllHealthCardsByEmployeeId(String employeeId) {
		// TODO Auto-generated method stub
		HealthCard healthCards = healthCardRepository.findByEmployeeId(employeeId);
		if (healthCards != null) {
			return healthCards;
		}
		return null;
	}

	public HealthCard updateHealthCardStatus(String healthCardNo, boolean status) {
		// TODO Auto-generated method stub
		HealthCard healthCard = healthCardRepository.findByHealthCardNo(healthCardNo);
		if (healthCard != null) {
			healthCard.getPackageCoverages().get(0).setUtilized(status);
			healthCard.setUpdatedAt(LocalDateTime.now());
			
			return healthCardRepository.save(healthCard);
		}
		return null;
	}

}
