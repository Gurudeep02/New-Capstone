package training.iqgateway;


import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.runner.RunWith;
import org.mockito.ArgumentMatchers;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.context.junit4.SpringRunner;
import org.springframework.test.web.servlet.MockMvc;
import training.iqgateway.entities.Company;
import training.iqgateway.entities.Company.AgencyPartnership;
import training.iqgateway.entities.Company.AgencyPartnership.ContactPerson;
import training.iqgateway.entities.Company.AgencyPartnership.ProvidedPolicy;
import training.iqgateway.entities.Employee;
import training.iqgateway.entities.Policy;
import training.iqgateway.service.CompanyService;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@RunWith(SpringRunner.class)
class CompanyApplicationTests {

    @Autowired
    MockMvc mockMvc;
    @Autowired
    ObjectMapper objectMapper;

    @MockBean
    CompanyService companyService;

    Company testCompany;
    Company.AgencyPartnership testAgencyPartnership;
    Company.AgencyPartnership.ProvidedPolicy testProvidedPolicy;
    Policy testPolicy;
    Employee.PolicyEntry testPolicyEntry;

    @BeforeEach
    void setUp() {
        // Setup test Company
        testCompany = new Company();
        testCompany.setId("COMP001");
        testCompany.setName("WeSuccess");
        testCompany.setPartnershipStatus(true);
        testCompany.setYearlyUtilizationVerified(false);
        testCompany.setCreatedAt(LocalDateTime.now().minusYears(2));
        testCompany.setUpdatedAt(LocalDateTime.now());

        // Setup test AgencyPartnership
        testAgencyPartnership = new AgencyPartnership();
        testAgencyPartnership.setAgencyId("AGENCY001");
        testAgencyPartnership.setPartnershipStartDate(LocalDateTime.now().minusYears(1));
        testAgencyPartnership.setPartnershipEndDate(LocalDateTime.now().plusYears(1));
        testAgencyPartnership.setPartnershipType("Gold");

        ContactPerson contactPerson = new ContactPerson();
        contactPerson.setName("John Smith");
        contactPerson.setEmail("john.smith@securelife.com");
        contactPerson.setPhone("+1-555-0123");
        testAgencyPartnership.setContactPerson(contactPerson);

        // ProvidedPolicy and package
        testProvidedPolicy = new ProvidedPolicy();
        testProvidedPolicy.setPolicyId("POL10045TN");

        // Add ProvidedPolicy to AgencyPartnership
        testAgencyPartnership.setPoliciesProvided(List.of(testProvidedPolicy));

        // Set the agencies list in company
        testCompany.setAgencies(List.of(testAgencyPartnership));

        // For addPolicyToAgenciesOfCompany
        testProvidedPolicy = new ProvidedPolicy();
        testProvidedPolicy.setPolicyId("POL10045TN");

        // For addPolicyToEmployee
        testPolicyEntry = new Employee.PolicyEntry();
        testPolicyEntry.setPolicyId("POL10045TN");
        testPolicyEntry.setPackageId("PKG001");
        testPolicyEntry.setPolicyStartDate(LocalDateTime.now());
        testPolicyEntry.setPolicyEndDate(LocalDateTime.now().plusYears(1));

        // For getPolicyByPackageId
        testPolicy = new Policy();
        testPolicy.setId("POL10045TN");
        testPolicy.setName("Silver Health Plan");
    }

    @Test
    void testCreateCompany_Success() throws Exception {
        when(companyService.createCompany(ArgumentMatchers.any(Company.class)))
                .thenReturn(testCompany);

        mockMvc.perform(post("/company")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testCompany)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("COMP001"));
    }

    @Test
    void testGetCompany_Found() throws Exception {
        when(companyService.getCompanyById("COMP001"))
                .thenReturn(Optional.of(testCompany));

        mockMvc.perform(get("/company/COMP001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("COMP001"));
    }

    @Test
    void testGetCompany_NotFound() throws Exception {
        when(companyService.getCompanyById("INVALID"))
                .thenReturn(Optional.empty());

        mockMvc.perform(get("/company/INVALID"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testGetAllCompanies_Found() throws Exception {
        when(companyService.getAllCompanies())
                .thenReturn(List.of(testCompany));

        mockMvc.perform(get("/company"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value("COMP001"));
    }

    @Test
    void testUpdateCompany_Success() throws Exception {
        when(companyService.updateCompany(ArgumentMatchers.any(Company.class)))
                .thenReturn(testCompany);

        mockMvc.perform(put("/company/COMP001")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testCompany)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("COMP001"));
    }

    @Test
    void testDeleteCompany_Success() throws Exception {
        mockMvc.perform(delete("/company/COMP001"))
                .andExpect(status().isNoContent());
    }

    @Test
    void testAddAgencyToCompany_Success() throws Exception {
        when(companyService.addAgencyToCompany("COMP001", testAgencyPartnership))
                .thenReturn(testCompany);

        mockMvc.perform(post("/company/COMP001/agencies")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testAgencyPartnership)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("COMP001"));
    }

    @Test
    void testAddAgencyToCompany_BadRequest() throws Exception {
        mockMvc.perform(post("/company/COMP001/agencies")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(new AgencyPartnership())))
                .andExpect(status().isBadRequest());
    }

    @Test
    void testRemoveAgencyFromCompany_Success() throws Exception {
        when(companyService.removeAgencyFromCompany("COMP001", "AGENCY001"))
                .thenReturn(testCompany);

        mockMvc.perform(delete("/company/COMP001/agencies/AGENCY001"))
                .andExpect(status().isOk());
    }

    @Test
    void testUpdateAgencyPartnership_Success() throws Exception {
        when(companyService.updateAgencyPartnership(
                ArgumentMatchers.anyString(), ArgumentMatchers.anyString(),
                ArgumentMatchers.any(LocalDateTime.class), ArgumentMatchers.anyString()
        )).thenReturn(testCompany);

        mockMvc.perform(put("/company/COMP001/agencies/AGENCY001")
                .param("endDate", LocalDateTime.now().toString())
                .param("partnershipType", "Gold"))
                .andExpect(status().isOk());
    }

    @Test
    void testAddPolicyToAgenciesOfCompany_Success() throws Exception {
        when(companyService.addPolicyToAgency("COMP001", "AGENCY001", testProvidedPolicy))
                .thenReturn(testCompany);

        mockMvc.perform(post("/company/COMP001/agencies/AGENCY001/policies")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testProvidedPolicy)))
                .andExpect(status().isOk());
    }

    @Test
    void testRemovePolicyFromAgency_Success() throws Exception {
        when(companyService.removePolicyFromAgency("COMP001","AGENCY001","POL10045TN"))
                .thenReturn(testCompany);

        mockMvc.perform(delete("/company/COMP001/agencies/AGENCY001/policies/POL10045TN"))
                .andExpect(status().isOk());
    }

//    @Test
//    void testGetPoliciesByAgency_Found() throws Exception {
//        when(companyService.getPoliciesByAgency("COMP001","AGENCY001"))
//                .thenReturn(null);
//
//        mockMvc.perform(get("/company/COMP001/agencies/AGENCY001/policies"))
//                .andExpect(status().isOk());
//    }

    @Test
    void testGetPoliciesByAgency_NotFound() throws Exception {
        when(companyService.getPoliciesByAgency("COMP001", "INVALID"))
                .thenReturn(null);

        mockMvc.perform(get("/company/COMP001/agencies/INVALID/policies"))
                .andExpect(status().isNotFound());
    }

//    @Test
//    void testGetAllPackagesByAgency_Found() throws Exception {
//        when(companyService.getAllPackagesByAgency("COMP001", "AGENCY001"))
//                .thenReturn(List.of(new Object()));
//
//        mockMvc.perform(get("/company/COMP001/agencies/AGENCY001/packages"))
//                .andExpect(status().isOk());
//    }

    @Test
    void testGetAllPackagesByAgency_NotFound() throws Exception {
        when(companyService.getAllPackagesByAgency("COMP001", "INVALID"))
                .thenReturn(Collections.emptyList());

        mockMvc.perform(get("/company/COMP001/agencies/INVALID/packages"))
                .andExpect(status().isNotFound());
    }

//    @Test
//    void testGetPolicyByEligibility_Found() throws Exception {
//        when(companyService.getPolicyByEligibility("gold"))
//                .thenReturn(List.of(new Policy()));
//
//        mockMvc.perform(get("/company/getPolicyByEligibility")
//                .param("eligibility", "gold"))
//                .andExpect(status().isOk());
//    }

    @Test
    void testGetPolicyByEligibility_NotFound() throws Exception {
        when(companyService.getPolicyByEligibility("INVALID"))
                .thenReturn(Collections.emptyList());

        mockMvc.perform(get("/company/getPolicyByEligibility")
                .param("eligibility", "INVALID"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testGetUtilizedEmployee_Found() throws Exception {
        when(companyService.getUtilizedEmployee(true))
                .thenReturn(List.of(new Employee()));

        mockMvc.perform(get("/company/getUtilizedEmployee/{utilized}", true))
                .andExpect(status().isOk());
    }

    @Test
    void testGetUtilizedEmployee_NotFound() throws Exception {
        when(companyService.getUtilizedEmployee(false))
                .thenReturn(Collections.emptyList());

        mockMvc.perform(get("/company/getUtilizedEmployee/{utilized}", false))
                .andExpect(status().isNotFound());
    }

    @Test
    void testGetAllPackagesByPolicyId_Found() throws Exception {
        when(companyService.getAllPackagesByPolicyId("POL10045TN"))
                .thenReturn(testPolicy);

        mockMvc.perform(get("/company/getAllPackagesByPolicyId/POL10045TN"))
                .andExpect(status().isOk());
    }

    @Test
    void testGetAllPackagesByPolicyId_NotFound() throws Exception {
        when(companyService.getAllPackagesByPolicyId("INVALID"))
                .thenReturn(null);

        mockMvc.perform(get("/company/getAllPackagesByPolicyId/INVALID"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testGetCompanyByAgencyId_Found() throws Exception {
        when(companyService.getCompanyByAgencyId("AGENCY001", "COMP001"))
                .thenReturn("WeSuccess");

        mockMvc.perform(get("/company/getCompanyByAgencyId/{agencyId}/companies/{companyId}", "AGENCY001", "COMP001"))
                .andExpect(status().isOk())
                .andExpect(content().string("WeSuccess"));
    }

    @Test
    void testGetCompanyByAgencyId_NotFound() throws Exception {
        when(companyService.getCompanyByAgencyId("INVALID", "COMP001"))
                .thenReturn(null);

        mockMvc.perform(get("/company/getCompanyByAgencyId/{agencyId}/companies/{companyId}", "INVALID", "COMP001"))
                .andExpect(status().isNotFound());
    }

//    @Test
//    void testGetAllAgenciesByCompanyId_Found() throws Exception {
//        when(companyService.getAgenciesByAgencyId("AGENCY001"))
//                .thenReturn(List.of(new Object()));
//
//        mockMvc.perform(get("/company/getAllByAgencyId/AGENCY001"))
//                .andExpect(status().isOk());
//    }

    @Test
    void testGetAllAgenciesByCompanyId_NotFound() throws Exception {
        when(companyService.getAgenciesByAgencyId("INVALID"))
                .thenReturn(Collections.emptyList());

        mockMvc.perform(get("/company/getAllByAgencyId/INVALID"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testGetAllPoliciesByAgencyId_Found() throws Exception {
        when(companyService.getAllPoliciesByAgecncyId("AGENCY001"))
                .thenReturn(List.of(new Policy()));

        mockMvc.perform(get("/company/getAllPoliciesByAgencyId/AGENCY001"))
                .andExpect(status().isOk());
    }

    @Test
    void testGetAllPoliciesByAgencyId_NotFound() throws Exception {
        when(companyService.getAllPoliciesByAgecncyId("INVALID"))
                .thenReturn(Collections.emptyList());

        mockMvc.perform(get("/company/getAllPoliciesByAgencyId/INVALID"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testAddPolicyToEmployee_Found() throws Exception {
        Employee updatedEmployee = new Employee();
        updatedEmployee.setId("EMP001");

        when(companyService.addPolicyToEmployee("EMP001", testPolicyEntry))
                .thenReturn(updatedEmployee);

        mockMvc.perform(put("/company/addPolicyToEmployee/EMP001")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testPolicyEntry)))
                .andExpect(status().isOk());
    }

    @Test
    void testAddPolicyToEmployee_NotFound() throws Exception {
        when(companyService.addPolicyToEmployee("INVALID", testPolicyEntry))
                .thenReturn(null);

        mockMvc.perform(put("/company/addPolicyToEmployee/INVALID")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testPolicyEntry)))
                .andExpect(status().isNotFound());
    }

    @Test
    void testGetPolicyByPackageId_Found() throws Exception {
        when(companyService.getPolicyByPackageId("PKG001"))
                .thenReturn(testPolicy);

        mockMvc.perform(get("/company/getPolicyByPackageId/PKG001"))
                .andExpect(status().isOk());
    }

    @Test
    void testGetPolicyByPackageId_NotFound() throws Exception {
        when(companyService.getPolicyByPackageId("INVALID"))
                .thenReturn(null);

        mockMvc.perform(get("/company/getPolicyByPackageId/INVALID"))
                .andExpect(status().isNotFound());
    }

//    @Test
//    void testGetPackagesByCompanyAndEligibility_Found() throws Exception {
//        when(companyService.getPackagesByCompanyAndEligibility("COMP001", "gold"))
//                .thenReturn(List.of(new Object()));
//
//        mockMvc.perform(get("/company/COMP001/packages")
//                .param("eligibility", "gold"))
//                .andExpect(status().isOk());
//    }

    @Test
    void testGetPackagesByCompanyAndEligibility_NoContent() throws Exception {
        when(companyService.getPackagesByCompanyAndEligibility("COMP001", "INVALID"))
                .thenReturn(Collections.emptyList());

        mockMvc.perform(get("/company/COMP001/packages")
                .param("eligibility", "INVALID"))
                .andExpect(status().isNoContent());
    }
//
//    @Test
//    void testGetInsuranceAgencyByAgencyId_Found() throws Exception {
//        when(companyService.getAgencyByAgencyId("AGENCY001"))
//                .thenReturn(new Object());
//
//        mockMvc.perform(get("/company/getInsuranceAgencyByagencyId/AGENCY001"))
//                .andExpect(status().isOk());
//    }

    @Test
    void testGetInsuranceAgencyByAgencyId_NotFound() throws Exception {
        when(companyService.getAgencyByAgencyId("INVALID"))
                .thenReturn(null);

        mockMvc.perform(get("/company/getInsuranceAgencyByagencyId/INVALID"))
                .andExpect(status().isNotFound());
    }

//    @Test
//    void testGetAllPackagesByPolicyIdAndAgencyId_Found() throws Exception {
//        when(companyService.getAllPackagesByPolicyIdAndAgencyId("POL10045TN", "AGENCY001"))
//                .thenReturn(new Object());
//
//        mockMvc.perform(get("/company/getAllPackagesByPolicyIdAndAgencyId/POL10045TN/AGENCY001"))
//                .andExpect(status().isOk());
//    }

    @Test
    void testGetAllPackagesByPolicyIdAndAgencyId_NotFound() throws Exception {
        when(companyService.getAllPackagesByPolicyIdAndAgencyId("INVALID", "INVALID"))
                .thenReturn(null);

        mockMvc.perform(get("/company/getAllPackagesByPolicyIdAndAgencyId/INVALID/INVALID"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testGetAgencyIdByPolicyNumber_Found() throws Exception {
        when(companyService.findAgencyIdByPolicyNumber("POL10045TN"))
                .thenReturn("AGENCY001");

        mockMvc.perform(get("/company/agency/byPolicyNumber/POL10045TN"))
                .andExpect(status().isOk())
                .andExpect(content().string("AGENCY001"));
    }

    @Test
    void testGetAgencyIdByPolicyNumber_NotFound() throws Exception {
        when(companyService.findAgencyIdByPolicyNumber("INVALID"))
                .thenReturn(null);

        mockMvc.perform(get("/company/agency/byPolicyNumber/INVALID"))
                .andExpect(status().isNotFound());
    }

//    @Test
//    void testGetHealthCardByEmployeeId_Found() throws Exception {
//        when(companyService.getHealthCardByEmployeeId("EMP002"))
//                .thenReturn(new Object());
//
//        mockMvc.perform(get("/company/getHealthCardbyEmployeeId/EMP002"))
//                .andExpect(status().isOk());
//    }

    @Test
    void testGetHealthCardByEmployeeId_NotFound() throws Exception {
        when(companyService.getHealthCardByEmployeeId("INVALID"))
                .thenReturn(null);

        mockMvc.perform(get("/company/getHealthCardbyEmployeeId/INVALID"))
                .andExpect(status().isNotFound());
    }
}

