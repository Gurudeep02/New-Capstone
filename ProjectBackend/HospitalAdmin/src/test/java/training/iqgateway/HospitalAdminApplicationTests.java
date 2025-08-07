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

import training.iqgateway.entities.Appointment;
import training.iqgateway.entities.HealthCard;
import training.iqgateway.entities.HealthRecord;
import training.iqgateway.entities.HospitalAdmin;
import training.iqgateway.entities.Policy;
import training.iqgateway.service.HospitalService;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@RunWith(SpringRunner.class)
@SpringBootTest
@AutoConfigureMockMvc
class HospitalAdminApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private HospitalService hospitalService;

    @Autowired
    private ObjectMapper objectMapper;

    private Appointment testAppointment;
    private List<Appointment> emptyAppointmentList;

    private HealthRecord testHealthRecord;
    private List<HealthRecord> emptyHealthRecordList;

    private HospitalAdmin testHospitalAdmin;
    private Optional<HospitalAdmin> emptyHospitalOptional;

    private HealthCard testHealthCard;

    private Policy testPolicy;

    private HospitalAdmin.Agency testAgency;

    @BeforeEach
    void setUp() {
        emptyAppointmentList = Collections.emptyList();
        emptyHealthRecordList = Collections.emptyList();
        emptyHospitalOptional = Optional.empty();

        // Setup Appointment object
        testAppointment = new Appointment();
        testAppointment.setId("app01");
        testAppointment.setAppointmentId("EMP002_20250805");
        testAppointment.setEmployeeId("EMP002");
        testAppointment.setHospitalId("HOSP001");
        testAppointment.setBookingDate(LocalDateTime.now().minusDays(1));
        testAppointment.setTimeSlot(LocalDateTime.now().plusHours(1));
        testAppointment.setStatus("PENDING");
        testAppointment.setVerificationStatus(false);

        // Setup HealthRecord object
        testHealthRecord = new HealthRecord();
        testHealthRecord.setId("hr01");
        testHealthRecord.setRecordId("HRECEMP002_20250805");
        testHealthRecord.setAppointmentId("EMP002_20250805");
        testHealthRecord.setEmployeeId("EMP002");
        testHealthRecord.setHospitalId("HOSP001");
        testHealthRecord.setTestDate(LocalDateTime.now());
        testHealthRecord.setPackageId("PKG001");

        // Setup HospitalAdmin object
        testHospitalAdmin = new HospitalAdmin();
        testHospitalAdmin.setId("hospital01");
        testHospitalAdmin.setHospitalId("HOSP001");
        testHospitalAdmin.setName("Apollo Clinic");

        // Setup HealthCard
        testHealthCard = new HealthCard();
        testHealthCard.setId("HCARD-EMP002-2025");
        testHealthCard.setHealthCardNo("HCARDEMP002_20250730");
        testHealthCard.setEmployeeId("EMP002");
        testHealthCard.setStatus("active");

        // Setup Policy
        testPolicy = new Policy();
        testPolicy.setId("POL10045TN");
        testPolicy.setName("Silver Health Plan");

        // Setup Agency for agencies list
        testAgency = new HospitalAdmin.Agency();
        testAgency.setAgencyId("AGENCY001");
        testAgency.setName("Agency Name Example");
        testAgency.setPolicies(List.of("POL10045TN", "POL10046TN"));
    }

    // Test: GET /allAppointments/byHospitalIdAndYear/{hospitalId}/{year}
    @Test
    void testGetAllAppointmentsByHospitalIdAndYear_Found() throws Exception {
        when(hospitalService.findAllAppointmentsByHospitalIdAndYear("HOSP001", 2025))
                .thenReturn(List.of(testAppointment));

        mockMvc.perform(get("/hospital/allAppointments/byHospitalIdAndYear/HOSP001/2025"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].hospitalId").value("HOSP001"));
    }

    @Test
    void testGetAllAppointmentsByHospitalIdAndYear_Empty() throws Exception {
        when(hospitalService.findAllAppointmentsByHospitalIdAndYear("HOSP001", 2025))
                .thenReturn(emptyAppointmentList);

        mockMvc.perform(get("/hospital/allAppointments/byHospitalIdAndYear/HOSP001/2025"))
                .andExpect(status().isNoContent());
    }

    // Test: GET /allAppointments/byHospitalIdAndYearAndStatus/{hospitalId}/{year}/{status}
    @Test
    void testGetAllAppointmentsByHospitalIdAndYearAndStatus_Found() throws Exception {
        when(hospitalService.findAllAppointmentsByHospitalIdAndYearAndStatus("HOSP001", 2025, "PENDING"))
                .thenReturn(List.of(testAppointment));

        mockMvc.perform(get("/hospital/allAppointments/byHospitalIdAndYearAndStatus/HOSP001/2025/PENDING"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].status").value("PENDING"));
    }

    @Test
    void testGetAllAppointmentsByHospitalIdAndYearAndStatus_Empty() throws Exception {
        when(hospitalService.findAllAppointmentsByHospitalIdAndYearAndStatus("HOSP001", 2025, "INVALID"))
                .thenReturn(emptyAppointmentList);

        mockMvc.perform(get("/hospital/allAppointments/byHospitalIdAndYearAndStatus/HOSP001/2025/INVALID"))
                .andExpect(status().isNoContent());
    }

    // Test: GET /allAppointments/byHealthCardIdAndYear/{healthCardId}/{year}
    @Test
    void testGetAllAppointmentsByHealthCardIdAndYear_Found() throws Exception {
        when(hospitalService.findAllAppointmentsByHealthCardIdAndYear("HCARD001", 2025))
                .thenReturn(List.of(testAppointment));

        mockMvc.perform(get("/hospital/allAppointments/byHealthCardIdAndYear/HCARD001/2025"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].hospitalId").value("HOSP001"));
    }

    @Test
    void testGetAllAppointmentsByHealthCardIdAndYear_Empty() throws Exception {
        when(hospitalService.findAllAppointmentsByHealthCardIdAndYear("HCARD001", 2025))
                .thenReturn(emptyAppointmentList);

        mockMvc.perform(get("/hospital/allAppointments/byHealthCardIdAndYear/HCARD001/2025"))
                .andExpect(status().isNoContent());
    }

    // Test: GET /allAppointments/getAppointmentByHealthCardIdAndStatus/{healthCardId}/{status}/{year}
    @Test
    void testGetAppointmentByHealthCardIdAndStatus_Found() throws Exception {
        when(hospitalService.findAppointmentByHealthCardAndYearAndStatus("HCARD001", "PENDING", 2025))
                .thenReturn(List.of(testAppointment));

        mockMvc.perform(get("/hospital/allAppointments/getAppointmentByHealthCardIdAndStatus/HCARD001/PENDING/2025"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].status").value("PENDING"));
    }

    @Test
    void testGetAppointmentByHealthCardIdAndStatus_NotFound() throws Exception {
        when(hospitalService.findAppointmentByHealthCardAndYearAndStatus("HCARD001", "INVALID", 2025))
                .thenReturn(null);

        mockMvc.perform(get("/hospital/allAppointments/getAppointmentByHealthCardIdAndStatus/HCARD001/INVALID/2025"))
                .andExpect(status().isNoContent());
    }

    // Test: GET /healthRecords/byAppointmentId/{appointmentId}
    @Test
    void testGetHealthRecordByAppointmentId_Found() throws Exception {
        when(hospitalService.findHealthRecordByAppointmentId("EMP002_20250805"))
                .thenReturn(testHealthRecord);

        mockMvc.perform(get("/hospital/healthRecords/byAppointmentId/EMP002_20250805"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.employeeId").value("EMP002"));
    }

    @Test
    void testGetHealthRecordByAppointmentId_NotFound() throws Exception {
        when(hospitalService.findHealthRecordByAppointmentId("INVALID")).thenReturn(null);

        mockMvc.perform(get("/hospital/healthRecords/byAppointmentId/INVALID"))
                .andExpect(status().isNoContent());
    }

    // Test: GET /healthRecords/byHospitalId/{hospitalId}
    @Test
    void testGetAllHealthRecordsByHospitalId_Found() throws Exception {
        when(hospitalService.findAllHealthRecordsByHospitalId("HOSP001"))
                .thenReturn(List.of(testHealthRecord));

        mockMvc.perform(get("/hospital/healthRecords/byHospitalId/HOSP001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].hospitalId").value("HOSP001"));
    }

    @Test
    void testGetAllHealthRecordsByHospitalId_Empty() throws Exception {
        when(hospitalService.findAllHealthRecordsByHospitalId("HOSP001"))
                .thenReturn(emptyHealthRecordList);

        mockMvc.perform(get("/hospital/healthRecords/byHospitalId/HOSP001"))
                .andExpect(status().isNoContent());
    }

    // Test: POST /addHealthRecord
    @Test
    void testAddHealthRecord_Success() throws Exception {
        when(hospitalService.addHealthRecord(ArgumentMatchers.any(HealthRecord.class)))
                .thenReturn(testHealthRecord);

        mockMvc.perform(post("/hospital/addHealthRecord")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testHealthRecord)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.hospitalId").value("HOSP001"));
    }

    @Test
    void testAddHealthRecord_Failure() throws Exception {
        when(hospitalService.addHealthRecord(ArgumentMatchers.any(HealthRecord.class)))
                .thenReturn(null);

        mockMvc.perform(post("/hospital/addHealthRecord")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testHealthRecord)))
                .andExpect(status().isBadRequest());
    }

    // Test: GET /getAppointmentByAppointmentId/{appointmentId}
    @Test
    void testGetAppointmentByAppointmentId_Found() throws Exception {
        when(hospitalService.findAppointmentByAppointmentId("EMP002_20250805"))
                .thenReturn(testAppointment);

        mockMvc.perform(get("/hospital/getAppointmentByAppointmentId/EMP002_20250805"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testGetAppointmentByAppointmentId_NotFound() throws Exception {
        when(hospitalService.findAppointmentByAppointmentId("INVALID"))
                .thenReturn(null);

        mockMvc.perform(get("/hospital/getAppointmentByAppointmentId/INVALID"))
                .andExpect(status().isNoContent());
    }

    // Test: PUT /addDocuments/{appointmentId}
    @Test
    void testAddDocuments_Success() throws Exception {
        HealthRecord.Document testDocument = new HealthRecord.Document();
        testDocument.setFileName("test.png");
        testDocument.setFileType("image/png");
        testDocument.setFileUrl("http://example.com/test.png");
        testDocument.setUploadedAt(LocalDateTime.now());

        when(hospitalService.addDocuments("EMP002_20250805", testDocument))
                .thenReturn(testHealthRecord);

        mockMvc.perform(put("/hospital/addDocuments/EMP002_20250805")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testDocument)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.hospitalId").value("HOSP001"));
    }

    @Test
    void testAddDocuments_NotFound() throws Exception {
        HealthRecord.Document testDocument = new HealthRecord.Document();
        testDocument.setFileName("test.png");
        testDocument.setFileType("image/png");
        testDocument.setFileUrl("http://example.com/test.png");
        testDocument.setUploadedAt(LocalDateTime.now());

        when(hospitalService.addDocuments("INVALID", testDocument))
                .thenReturn(null);

        mockMvc.perform(put("/hospital/addDocuments/INVALID")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testDocument)))
                .andExpect(status().isNotFound());
    }

    // Test: GET /getHospitalById/{hospitalId}
    @Test
    void testGetHospitalById_Found() throws Exception {
        when(hospitalService.getHospitalById("HOSP001"))
                .thenReturn(Optional.of(testHospitalAdmin));

        mockMvc.perform(get("/hospital/getHospitalById/HOSP001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.hospitalId").value("HOSP001"));
    }

//    @Test
//    void testGetHospitalById_NotFound() throws Exception {
//        when(hospitalService.getHospitalById("INVALID"))
//                .thenReturn(Optional.empty());
//
//        mockMvc.perform(get("/hospital/getHospitalById/INVALID"))
//                .andExpect(status().isNoContent());
//    }

    // Test: POST /addHospital
    @Test
    void testAddHospital_Success() throws Exception {
        when(hospitalService.addHospital(ArgumentMatchers.any(HospitalAdmin.class)))
                .thenReturn(testHospitalAdmin);

        mockMvc.perform(post("/hospital/addHospital")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testHospitalAdmin)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.hospitalId").value("HOSP001"));
    }

    @Test
    void testAddHospital_Failure() throws Exception {
        when(hospitalService.addHospital(ArgumentMatchers.any(HospitalAdmin.class)))
                .thenReturn(null);

        mockMvc.perform(post("/hospital/addHospital")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testHospitalAdmin)))
                .andExpect(status().isBadRequest());
    }

    // Test: GET /getAllHospitals/{policyId}
    @Test
    void testGetAllHospitalsByPolicyId_Found() throws Exception {
        when(hospitalService.getAllHospitalsByPolicyId("POL10045TN"))
                .thenReturn(List.of(testHospitalAdmin));

        mockMvc.perform(get("/hospital/getAllHospitals/POL10045TN"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].hospitalId").value("HOSP001"));
    }

    @Test
    void testGetAllHospitalsByPolicyId_Empty() throws Exception {
        when(hospitalService.getAllHospitalsByPolicyId("POL10045TN"))
                .thenReturn(Collections.emptyList());

        mockMvc.perform(get("/hospital/getAllHospitals/POL10045TN"))
                .andExpect(status().isNoContent());
    }

    // Test: PUT /appointments/{appointmentId}/status
//    @Test
//    void testUpdateAppointmentStatus_Success() throws Exception {
//        StatusUpdateRequest request = new HospitalController.StatusUpdateRequest();
//        request.setNewStatus("CONFIRMED");
//        request.setHistoryStatus("PENDING");
//        request.setUpdatedBy("Ravi Kumar");
//        request.setReason("Confirmed by admin");
//
//        when(hospitalService.changeStatusOfAppointment("EMP002_20250805", "CONFIRMED", "PENDING", "Ravi Kumar", "Confirmed by admin"))
//                .thenReturn(testAppointment);
//
//        mockMvc.perform(put("/hospital/appointments/EMP002_20250805/status")
//                .contentType(MediaType.APPLICATION_JSON)
//                .content(objectMapper.writeValueAsString(request)))
//                .andExpect(status().isOk())
//                .andExpect(jsonPath("$.appointmentId").value("EMP002_20250805"));
//    }

    // Test: GET /agencies/byHospitalId/{hospitalId}
    @Test
    void testGetAllAgenciesByHospitalId_Found() throws Exception {
        when(hospitalService.getAllAgenciesByHospitalId("HOSP001"))
                .thenReturn(List.of(testAgency));

        mockMvc.perform(get("/hospital/agencies/byHospitalId/HOSP001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].agencyId").value("AGENCY001"));
    }

    @Test
    void testGetAllAgenciesByHospitalId_Empty() throws Exception {
        when(hospitalService.getAllAgenciesByHospitalId("HOSP001")).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/hospital/agencies/byHospitalId/HOSP001"))
                .andExpect(status().isNoContent());
    }

    // Test: GET /policy/{policyId}
    @Test
    void testGetPolicyById_Found() throws Exception {
        when(hospitalService.getPolicyById("POL10045TN"))
                .thenReturn(testPolicy);

        mockMvc.perform(get("/hospital/policy/POL10045TN"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("POL10045TN"));
    }

    @Test
    void testGetPolicyById_NotFound() throws Exception {
        when(hospitalService.getPolicyById("INVALID"))
                .thenReturn(null);

        mockMvc.perform(get("/hospital/policy/INVALID"))
                .andExpect(status().isNotFound());
    }

    // Test: updateHealthCard(String appointmentId) - Note: method not mapped with @RequestMapping in provided code; assuming as PUT with path
//    @Test
//    void testUpdateHealthCard_Success() throws Exception {
//        when(hospitalService.updateHealthCard("EMP002_20250805")).thenReturn(testHealthCard);
//
//        mockMvc.perform(put("/hospital/updateHealthCard/EMP002_20250805")) // assumed endpoint, adjust if different
//                .andExpect(status().isOk())
//                .andExpect(jsonPath("$.healthCardNo").value("HCARDEMP002_20250730"));
//    }

    @Test
    void testUpdateHealthCard_NotFound() throws Exception {
        when(hospitalService.updateHealthCard("INVALID")).thenReturn(null);

        mockMvc.perform(put("/hospital/updateHealthCard/INVALID")) // assumed endpoint, adjust if different
                .andExpect(status().isNotFound());
    }

    // Test: GET /healthCard/{employeeId}
    @Test
    void testGetHealthCardByEmployeeId_Found() throws Exception {
        when(hospitalService.getAllHealthCardsByEmployeeId("EMP002")).thenReturn(testHealthCard);

        mockMvc.perform(get("/hospital/healthCard/EMP002"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.healthCardNo").value("HCARDEMP002_20250730"));
    }

    @Test
    void testGetHealthCardByEmployeeId_NotFound() throws Exception {
        when(hospitalService.getAllHealthCardsByEmployeeId("INVALID")).thenReturn(null);

        mockMvc.perform(get("/hospital/healthCard/INVALID"))
                .andExpect(status().isNotFound());
    }

    // Test: PUT /healthCard/{healthCardNo}/status/{status}
    @Test
    void testUpdateHealthCardStatus_Success() throws Exception {
        when(hospitalService.updateHealthCard("HCARDEMP002_20250730", true)).thenReturn(testHealthCard);

        mockMvc.perform(put("/hospital/healthCard/HCARDEMP002_20250730/status/true"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.healthCardNo").value("HCARDEMP002_20250730"));
    }

    @Test
    void testUpdateHealthCardStatus_NotFound() throws Exception {
        when(hospitalService.updateHealthCard("INVALID", true)).thenReturn(null);

        mockMvc.perform(put("/hospital/healthCard/INVALID/status/true"))
                .andExpect(status().isNotFound());
    }
}
