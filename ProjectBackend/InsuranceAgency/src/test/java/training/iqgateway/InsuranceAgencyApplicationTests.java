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

import training.iqgateway.entity.*;
import training.iqgateway.service.InsuranceService;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@RunWith(SpringRunner.class)
@SpringBootTest
@AutoConfigureMockMvc
class InsuranceAgencyApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private InsuranceService insuranceService;

    @Autowired
    private ObjectMapper objectMapper;

    private InsuranceAgency testAgency;
    private Company testCompany;
    private Policy testPolicy;
    private HospitalAdmin testHospital;
    private Policy.EmbeddedPolicyPackage testEmbeddedPackage;
    private InsuranceAgency.HospitalPartner testHospitalPartner;
    private InsuranceAgency.CompanyPartner testCompanyPartner;
    private Appointment testAppointment;

    @BeforeEach
    void setUp() {
        testAgency = new InsuranceAgency();
        testAgency.setId("AGENCY001");
        testAgency.setName("HealthSecure");

        testCompany = new Company();
        testCompany.setId("COMP001");
        testCompany.setName("WeSuccess");

        testPolicy = new Policy();
        testPolicy.setId("POL10045TN");
        testPolicy.setName("Silver Health Plan");

        testHospital = new HospitalAdmin();
        testHospital.setId("hosp01");
        testHospital.setHospitalId("HOSP001");
        testHospital.setName("Apollo Clinic");

        testEmbeddedPackage = new Policy.EmbeddedPolicyPackage();
        testEmbeddedPackage.setPackageId("PKG001");
        testEmbeddedPackage.setName("Silver Plan - General Checkup");

        testHospitalPartner = new InsuranceAgency.HospitalPartner();
        testHospitalPartner.setHospitalId("HOSP001");

        testCompanyPartner = new InsuranceAgency.CompanyPartner();
        testCompanyPartner.setCompanyId("COMP001");

        testAppointment = new Appointment();
        testAppointment.setId("APPT01");
        testAppointment.setAppointmentId("EMP002_20250805");
        testAppointment.setEmployeeId("EMP002");
    }

    // GET /{agencyId}/hospitals
    @Test
    void testGetAllHospitalsByAgencyId() throws Exception {
        when(insuranceService.getAllHospitalsByAgencyId("AGENCY001")).thenReturn(List.of(testHospital));
        mockMvc.perform(get("/insurance/AGENCY001/hospitals"))
            .andExpect(status().isOk());
    }

    // GET /{agencyId}/company-ids
    @Test
    void testGetAllCompanyIds() throws Exception {
        when(insuranceService.getAllCompanyIds("AGENCY001")).thenReturn(List.of("COMP001"));
        mockMvc.perform(get("/insurance/AGENCY001/company-ids"))
            .andExpect(status().isOk());
    }

    // GET /companies/{companyId}
    @Test
    void testGetCompanyById() throws Exception {
        when(insuranceService.getCompanyById("COMP001")).thenReturn(testCompany);
        mockMvc.perform(get("/insurance/companies/COMP001"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value("COMP001"));
    }

//    // GET /{agencyId}/companies/{companyId}/policies
//    @Test
//    void testGetPoliciesByCompanyAndAgency() throws Exception {
//        when(insuranceService.getPolicyBycompanyIdAndAgencyId("COMP001", "AGENCY001")).thenReturn(List.of(testPolicy));
//        mockMvc.perform(get("/insurance/AGENCY001/companies/COMP001/policies"))
//            .andExpect(status().isOk());
//    }

    // POST /{agencyId}/hospitals
    @Test
    void testAddHospitalToAgency() throws Exception {
        when(insuranceService.addHospitalToAgency("AGENCY001", testHospitalPartner)).thenReturn(testAgency);
        mockMvc.perform(post("/insurance/AGENCY001/hospitals")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testHospitalPartner)))
            .andExpect(status().isOk());
    }

    // GET /{agencyId}/appointments?year&status
    @Test
    void testGetAppointmentsByAgencyYearAndStatus() throws Exception {
        when(insuranceService.getAllAppointmentsByAgencyIdAndYearAndStatus("AGENCY001", 2025, "PENDING")).thenReturn(List.of(testAppointment));
        mockMvc.perform(get("/insurance/AGENCY001/appointments?year=2025&status=PENDING"))
            .andExpect(status().isOk());
    }

    // PUT /appointments/{appointmentId}?status&statusHistory&updatedBy&reason
    @Test
    void testUpdateAppointmentStatus() throws Exception {
        when(insuranceService.changeStatusOfAppointment("EMP002_20250805", "CONFIRMED", "PENDING", "Ravi", "confirmed"))
            .thenReturn(testAppointment);
        mockMvc.perform(put("/insurance/appointments/EMP002_20250805")
                .param("status", "CONFIRMED") 
                .param("statusHistory", "PENDING")
                .param("updatedBy", "Ravi")
                .param("reason", "confirmed"))
            .andExpect(status().isOk());
    }

    // GET /getAllPoliciesByAgencyId/{agencyId}
    @Test
    void testGetAllPoliciesByAgencyId() throws Exception {
        when(insuranceService.getAllPoliciesByAgencyId("AGENCY001")).thenReturn(List.of(testPolicy));
        mockMvc.perform(get("/insurance/getAllPoliciesByAgencyId/AGENCY001"))
            .andExpect(status().isOk());
    }

    // GET /getCompanyByAgencyId/{agencyId}/companies/{companyId}
    @Test
    void testGetCompanyByAgencyId() throws Exception {
        when(insuranceService.getCompanyByAgencyId("AGENCY001", "COMP001")).thenReturn("WeSuccess");
        mockMvc.perform(get("/insurance/getCompanyByAgencyId/AGENCY001/companies/COMP001"))
            .andExpect(status().isOk())
            .andExpect(content().string("WeSuccess"));
    }

    // GET /getAllByAgencyId/{agencyId}
//    @Test
//    void testGetAllByAgencyId() throws Exception {
//        when(insuranceService.getAllByAgencyId("AGENCY001")).thenReturn(List.of(testCompany));
//        mockMvc.perform(get("/insurance/getAllByAgencyId/AGENCY001"))
//            .andExpect(status().isOk());
//    }

    // GET /getInsuranceAgencyById/{agencyId}
    @Test
    void testGetInsuranceAgencyById() throws Exception {
        when(insuranceService.getInsuranceAgencyById("AGENCY001")).thenReturn(testAgency);
        mockMvc.perform(get("/insurance/getInsuranceAgencyById/AGENCY001"))
            .andExpect(status().isOk());
    }

    // GET /getAllPackagesByAgencyIdAndPolicyId/{agencyId}/{policyId}
    @Test
    void testGetAllPackagesByAgencyIdAndPolicyId() throws Exception {
        when(insuranceService.getAllPackagesByAgencyIdAndPolicyId("AGENCY001", "POL10045TN")).thenReturn(testPolicy);
        mockMvc.perform(get("/insurance/getAllPackagesByAgencyIdAndPolicyId/AGENCY001/POL10045TN"))
            .andExpect(status().isOk());
    }

    // PUT /updateHospitalPartner/{agencyId}
    @Test
    void testUpdateHospitalPartner() throws Exception {
        when(insuranceService.updateHospitalPartner("AGENCY001", testHospitalPartner)).thenReturn(testAgency);
        mockMvc.perform(put("/insurance/updateHospitalPartner/AGENCY001")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testHospitalPartner)))
            .andExpect(status().isOk());
    }

    // GET /getHospitalById/{hospitalId}
    @Test
    void testGetHospitalById_Found() throws Exception {
        when(insuranceService.getHospitalById("HOSP001")).thenReturn(testHospital);
        mockMvc.perform(get("/insurance/getHospitalById/HOSP001"))
            .andExpect(status().isOk());
    }
    @Test
    void testGetHospitalById_NotFound() throws Exception {
        when(insuranceService.getHospitalById("INVALID")).thenReturn(null);
        mockMvc.perform(get("/insurance/getHospitalById/INVALID"))
            .andExpect(status().isNoContent());
    }

    // GET /getAllPartnerHospitalsByAgencyId/{agencyId}
//    @Test
//    void testGetAllPartnerHospitalsByAgencyId() throws Exception {
//        when(insuranceService.getAllPartnerHospitalsByAgencyId("AGENCY001")).thenReturn(List.of(testHospital));
//        mockMvc.perform(get("/insurance/getAllPartnerHospitalsByAgencyId/AGENCY001"))
//            .andExpect(status().isOk());
//    }

    // GET /allAppointments/byAgencyIdAndYearAndStatus/{agencyId}/{year}/{status}
    @Test
    void testGetAllAppointmentsByAgencyIdAndYearAndStatus_Found() throws Exception {
        when(insuranceService.findAllAppointmentsByAgencyIdAndYearAndStatus("AGENCY001", 2025, "PENDING")).thenReturn(List.of(testAppointment));
        mockMvc.perform(get("/insurance/allAppointments/byAgencyIdAndYearAndStatus/AGENCY001/2025/PENDING"))
            .andExpect(status().isOk());
    }

    @Test
    void testGetAllAppointmentsByAgencyIdAndYearAndStatus_Empty() throws Exception {
        when(insuranceService.findAllAppointmentsByAgencyIdAndYearAndStatus("AGENCY001", 2025, "NONE")).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/insurance/allAppointments/byAgencyIdAndYearAndStatus/AGENCY001/2025/NONE"))
            .andExpect(status().isNoContent());
    }

    // GET /allAppointments/byAgencyIdAndYear/{agencyId}/{year}
    @Test
    void testGetAllAppointmentsByAgencyIdAndYear_Found() throws Exception {
        when(insuranceService.findAllAppointmentsByAgencyIdAndYear("AGENCY001", 2025)).thenReturn(List.of(testAppointment));
        mockMvc.perform(get("/insurance/allAppointments/byAgencyIdAndYear/AGENCY001/2025"))
            .andExpect(status().isOk());
    }

    @Test
    void testGetAllAppointmentsByAgencyIdAndYear_Empty() throws Exception {
        when(insuranceService.findAllAppointmentsByAgencyIdAndYear("AGENCY001", 2025)).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/insurance/allAppointments/byAgencyIdAndYear/AGENCY001/2025"))
            .andExpect(status().isNoContent());
    }

    // GET /getPackagesByPolicyId/{policyId}/{packageId}
    @Test
    void testGetPackagesByPolicyId_Found() throws Exception {
        when(insuranceService.getPackageByPolicyId("POL10045TN", "PKG001")).thenReturn(testEmbeddedPackage);
        mockMvc.perform(get("/insurance/getPackagesByPolicyId/POL10045TN/PKG001"))
            .andExpect(status().isOk());
    }
    @Test
    void testGetPackagesByPolicyId_NotFound() throws Exception {
        when(insuranceService.getPackageByPolicyId("POL10045TN", "INVALID")).thenReturn(null);
        mockMvc.perform(get("/insurance/getPackagesByPolicyId/POL10045TN/INVALID"))
            .andExpect(status().isNotFound());
    }

    // GET /getPackageById/{packageId}
    @Test
    void testGetPackageById_Found() throws Exception {
        when(insuranceService.getPackageById("PKG001")).thenReturn(testEmbeddedPackage);
        mockMvc.perform(get("/insurance/getPackageById/PKG001"))
            .andExpect(status().isOk());
    }
    @Test
    void testGetPackageById_NotFound() throws Exception {
        when(insuranceService.getPackageById("INVALID")).thenReturn(null);
        mockMvc.perform(get("/insurance/getPackageById/INVALID"))
            .andExpect(status().isNotFound());
    }

    // PUT /addCompany/{agencyId}
    @Test
    void testAddCompanyPartner_Success() throws Exception {
        when(insuranceService.addCompany("AGENCY001", testCompanyPartner)).thenReturn(testAgency);
        mockMvc.perform(put("/insurance/addCompany/AGENCY001")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testCompanyPartner)))
            .andExpect(status().isOk());
    }
    @Test
    void testAddCompanyPartner_NotFound() throws Exception {
        when(insuranceService.addCompany("AGENCY001", testCompanyPartner)).thenReturn(null);
        mockMvc.perform(put("/insurance/addCompany/AGENCY001")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testCompanyPartner)))
            .andExpect(status().isNotFound());
    }
}
