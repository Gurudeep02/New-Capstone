package training.iqgateway;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;
import java.util.Map;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.context.junit4.SpringRunner;
import org.springframework.test.web.servlet.MockMvc;

import com.fasterxml.jackson.databind.ObjectMapper;

import training.iqgateway.entities.HealthRecord;
import training.iqgateway.entities.HealthRecord.Document;
import training.iqgateway.service.HealthRecordService;

@RunWith(SpringRunner.class)
@SpringBootTest(classes = training.iqgateway.AppointmentApplication.class)
@AutoConfigureMockMvc
class HealthRecordControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private HealthRecordService healthRecordService;

    private HealthRecord testRecord;
    private Document testDocument;

    @Autowired
    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        testDocument = new Document();
        testDocument.setFileName("test.png");
        testDocument.setFileType("image/png");
        // testDocument.setFileUrl("http://example.com/test.png"); // Uncomment if needed
        testDocument.setUploadedAt(LocalDateTime.now());

        testRecord = new HealthRecord();
        testRecord.setId("689226b9c401b1e079490d10");
        testRecord.setRecordId("HRECEMP002_20250805");
        testRecord.setAppointmentId("EMP002_20250805");
        testRecord.setEmployeeId("EMP002");
        testRecord.setHospitalId("HOSP001");
        testRecord.setPackageId("PKG001");
        testRecord.setTestDate(LocalDateTime.now());
        testRecord.setTestResults(Map.of("bloodTest", "Normal"));
        testRecord.setDoctorNotes("Nothing to worry");
        testRecord.setDocuments(List.of(testDocument));
    }

    // Test for POST /healthrecord/addHealthRecord
    @Test
    void testAddHealthRecord_Success() throws Exception {
        when(healthRecordService.saveRecord(testRecord)).thenReturn(testRecord);
        mockMvc.perform(post("/healthrecord/addHealthRecord")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testRecord)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.recordId").value("HRECEMP002_20250805"));
    }

    @Test
    void testAddHealthRecord_Failure() throws Exception {
        when(healthRecordService.saveRecord(testRecord)).thenReturn(null);
        mockMvc.perform(post("/healthrecord/addHealthRecord")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testRecord)))
                .andExpect(status().isBadRequest());
    }

    // Test for GET /healthrecord/getHealthRecordByEmployeeId/{employeeId}
    @Test
    void testGetHealthRecordByEmployeeId_Found() throws Exception {
        when(healthRecordService.getAllByEmployeeId("EMP002")).thenReturn(List.of(testRecord));
        mockMvc.perform(get("/healthrecord/getHealthRecordByEmployeeId/EMP002"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].employeeId").value("EMP002"));
    }

    @Test
    void testGetHealthRecordByEmployeeId_NotFound() throws Exception {
        when(healthRecordService.getAllByEmployeeId("INVALID_ID")).thenReturn(null);
        mockMvc.perform(get("/healthrecord/getHealthRecordByEmployeeId/INVALID_ID"))
                .andExpect(status().isNotFound());
    }

    // Test for GET /healthrecord/getHealthRecordByAppointmentId/{appointmentId}
    @Test
    void testGetHealthRecordByAppointmentId_Found() throws Exception {
        when(healthRecordService.getByAppointmentId("EMP002_20250805")).thenReturn(testRecord);
        mockMvc.perform(get("/healthrecord/getHealthRecordByAppointmentId/EMP002_20250805"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testGetHealthRecordByAppointmentId_NotFound() throws Exception {
        when(healthRecordService.getByAppointmentId("INVALID_ID")).thenReturn(null);
        mockMvc.perform(get("/healthrecord/getHealthRecordByAppointmentId/INVALID_ID"))
                .andExpect(status().isNotFound());
    }

    // Test for GET /healthrecord/getAllHealthRecords
    @Test
    void testGetAllHealthRecords_Found() throws Exception {
        when(healthRecordService.getAllHealthRecords()).thenReturn(List.of(testRecord));
        mockMvc.perform(get("/healthrecord/getAllHealthRecords"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].recordId").value("HRECEMP002_20250805"));
    }

    @Test
    void testGetAllHealthRecords_Empty() throws Exception {
        when(healthRecordService.getAllHealthRecords()).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/healthrecord/getAllHealthRecords"))
                .andExpect(status().isNoContent());
    }

    // Test for GET /healthrecord/getAllByHospitalId/{hospitalId}
    @Test
    void testGetAllByHospitalId_Found() throws Exception {
        when(healthRecordService.getAllByHospitalId("HOSP001")).thenReturn(List.of(testRecord));
        mockMvc.perform(get("/healthrecord/getAllByHospitalId/HOSP001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].hospitalId").value("HOSP001"));
    }

    @Test
    void testGetAllByHospitalId_Empty() throws Exception {
        when(healthRecordService.getAllByHospitalId("INVALID_HOSP")).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/healthrecord/getAllByHospitalId/INVALID_HOSP"))
                .andExpect(status().isNoContent());
    }

    // Test for PUT /healthrecord/addDocuments/{appointmentId}
    @Test
    void testAddDocuments_Success() throws Exception {
        when(healthRecordService.addDocuments("EMP002_20250805", testDocument)).thenReturn(testRecord);
        mockMvc.perform(put("/healthrecord/addDocuments/EMP002_20250805")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testDocument)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.documents[0].fileName").value("test.png"));
    }

    @Test
    void testAddDocuments_Failure() throws Exception {
        when(healthRecordService.addDocuments("INVALID_ID", testDocument)).thenReturn(null);
        mockMvc.perform(put("/healthrecord/addDocuments/INVALID_ID")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testDocument)))
                .andExpect(status().isBadRequest());
    }
}
