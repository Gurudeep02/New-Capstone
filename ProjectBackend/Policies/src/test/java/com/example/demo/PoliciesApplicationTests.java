package com.example.demo;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.context.junit4.SpringRunner;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import training.iqgateway.entity.Policy;
import training.iqgateway.entity.Policy.Coverage;
import training.iqgateway.entity.Policy.EmbeddedPolicyPackage;
import training.iqgateway.entity.Policy.EmbeddedPolicyPackage.PackagePricing;
import training.iqgateway.service.PolicyService;

@RunWith(SpringRunner.class)
@SpringBootTest(classes = training.iqgateway.PoliciesApplication.class)
@AutoConfigureMockMvc
class PoliciesApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private PolicyService policyService;

    private Policy testPolicy;
    private EmbeddedPolicyPackage testPackage1;
    private EmbeddedPolicyPackage testPackage2;

    @BeforeEach
    void setUp() {
        // Setup test data
        PackagePricing pricing1 = new PackagePricing();
        pricing1.setMrp(2499.0);
        pricing1.setOfferPrice(1099.0);
        pricing1.setCurrency("INR");
        pricing1.setDiscount(56.0);

        PackagePricing pricing2 = new PackagePricing();
        pricing2.setMrp(3499.0);
        pricing2.setOfferPrice(2499.0);
        pricing2.setCurrency("INR");
        pricing2.setDiscount(29.0);

        testPackage1 = new EmbeddedPolicyPackage();
        testPackage1.setPackageId("PKG001");
        testPackage1.setName("Silver Plan - General Checkup");
        testPackage1.setDescription("Annual checkup with CBC, ECG & routine tests");
        testPackage1.setTestsIncluded(Arrays.asList("CBC", "Blood Sugar", "ECG", "X-Ray Chest"));
        testPackage1.setPricing(pricing1);
        testPackage1.setFeatures(Arrays.asList("Fasting: 10-12 Hours", "Home Sample: Available", "Reports in 24-48 Hours"));
        testPackage1.setIsActive(true);
        testPackage1.setCreatedAt(LocalDateTime.parse("2025-01-01T10:00:00"));
        testPackage1.setUpdatedAt(LocalDateTime.parse("2025-01-01T10:00:00"));
        testPackage1.setEligibility("<2yrs");

        testPackage2 = new EmbeddedPolicyPackage();
        testPackage2.setPackageId("PKG002");
        testPackage2.setName("Silver Plan - Advanced Screening");
        testPackage2.setDescription("Comprehensive health screening package");
        testPackage2.setTestsIncluded(Arrays.asList("Liver Function", "Kidney Function", "Lipid Profile"));
        testPackage2.setPricing(pricing2);
        testPackage2.setIsActive(true);
        testPackage2.setCreatedAt(LocalDateTime.parse("2025-01-01T10:00:00"));
        testPackage2.setUpdatedAt(LocalDateTime.parse("2025-01-01T10:00:00"));
        testPackage2.setEligibility("2-4yrs");

        Coverage coverage = new Coverage();
        coverage.setAmount(100000);
        coverage.setCurrency("INR");

        testPolicy = new Policy();
        testPolicy.setId("POL10045TN");
        testPolicy.setName("Silver Health Plan");
        testPolicy.setDescription("Comprehensive corporate health policy for mid-level employees.");
        testPolicy.setCoverage(coverage);
        testPolicy.setPackages(Arrays.asList(testPackage1, testPackage2));
        testPolicy.setValidFrom(LocalDate.parse("2025-01-01"));
        testPolicy.setValidTo(LocalDate.parse("2025-12-31"));
        testPolicy.setStatus("approved");
        testPolicy.setCreatedAt(LocalDateTime.parse("2025-01-01T08:00:00"));
        testPolicy.setUpdatedAt(LocalDateTime.parse("2025-01-01T08:00:00"));
    }

    @Test
    void testGetPolicyById_Found() throws Exception {
        when(policyService.getPolicyById("POL10045TN")).thenReturn(Optional.of(testPolicy));

        mockMvc.perform(get("/policy/POL10045TN"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("POL10045TN"))
                .andExpect(jsonPath("$.name").value("Silver Health Plan"))
                .andExpect(jsonPath("$.description").value("Comprehensive corporate health policy for mid-level employees."))
                .andExpect(jsonPath("$.coverage.amount").value(100000))
                .andExpect(jsonPath("$.packages.length()").value(2));
    }

    @Test
    void testGetPolicyById_NotFound() throws Exception {
        when(policyService.getPolicyById("INVALID_ID")).thenReturn(Optional.empty());

        mockMvc.perform(get("/policy/INVALID_ID"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void testFetchAllPolicies_Found() throws Exception {
        when(policyService.getAllPolicies()).thenReturn(Arrays.asList(testPolicy));

        mockMvc.perform(get("/policy"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value("POL10045TN"))
                .andExpect(jsonPath("$[0].name").value("Silver Health Plan"))
                .andExpect(jsonPath("$[0].packages.length()").value(2));
    }

    @Test
    void testFetchAllPolicies_NotFound() throws Exception {
        when(policyService.getAllPolicies()).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/policy"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void testGetPackagesByEligibility_MatchFound() throws Exception {
        when(policyService.getPackagesByEligibility("POL10045TN", "<2yrs"))
                .thenReturn(Arrays.asList(testPackage1));

        mockMvc.perform(get("/policy/POL10045TN/packages?eligibility=<2yrs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].packageId").value("PKG001"))
                .andExpect(jsonPath("$[0].eligibility").value("<2yrs"));
    }

    @Test
    void testGetPackagesByEligibility_NoMatch() throws Exception {
        when(policyService.getPackagesByEligibility("POL10045TN", "invalid"))
                .thenReturn(Collections.emptyList());

        mockMvc.perform(get("/policy/POL10045TN/packages?eligibility=invalid"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testGetPackagesByEligible_MatchFound() throws Exception {
        when(policyService.getPackagesByEligible("2-4yrs"))
                .thenReturn(Arrays.asList(testPackage2));

        mockMvc.perform(get("/policy/packages/2-4yrs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].packageId").value("PKG002"))
                .andExpect(jsonPath("$[0].eligibility").value("2-4yrs"));
    }

    @Test
    void testGetPackagesByEligible_NoMatch() throws Exception {
        when(policyService.getPackagesByEligible("invalid"))
                .thenReturn(Collections.emptyList());

        mockMvc.perform(get("/policy/packages/invalid"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testGetPolicyByPackageId_Found() throws Exception {
        when(policyService.getPolicyByPackageId("PKG001"))
                .thenReturn(testPolicy);

        mockMvc.perform(get("/policy/package/PKG001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("POL10045TN"))
                .andExpect(jsonPath("$.name").value("Silver Health Plan"));
    }

    @Test
    void testGetPolicyByPackageId_NotFound() throws Exception {
        when(policyService.getPolicyByPackageId("INVALID_PKG"))
                .thenReturn(null);

        mockMvc.perform(get("/policy/package/INVALID_PKG"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testGetPackageByPolicyId_Found() throws Exception {
        when(policyService.getPackageByPolicyId("PKG001", "POL10045TN"))
                .thenReturn(testPackage1);

        mockMvc.perform(get("/policy/POL10045TN/package/PKG001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.packageId").value("PKG001"))
                .andExpect(jsonPath("$.name").value("Silver Plan - General Checkup"));
    }

    @Test
    void testGetPackageByPolicyId_NotFound() throws Exception {
        when(policyService.getPackageByPolicyId("INVALID_PKG", "POL10045TN"))
                .thenReturn(null);

        mockMvc.perform(get("/policy/POL10045TN/package/INVALID_PKG"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testGetPackageById_Found() throws Exception {
        when(policyService.getPackageById("PKG001"))
                .thenReturn(testPackage1);

        mockMvc.perform(get("/policy/package/PKG001/details"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.packageId").value("PKG001"))
                .andExpect(jsonPath("$.name").value("Silver Plan - General Checkup"));
    }

    @Test
    void testGetPackageById_NotFound() throws Exception {
        when(policyService.getPackageById("INVALID_PKG"))
                .thenReturn(null);

        mockMvc.perform(get("/policy/package/INVALID_PKG/details"))
                .andExpect(status().isNotFound());
    }
}