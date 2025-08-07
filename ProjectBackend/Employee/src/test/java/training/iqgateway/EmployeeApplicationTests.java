package training.iqgateway;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.MediaType;
import org.springframework.test.context.junit4.SpringRunner;
import org.springframework.test.web.servlet.MockMvc;
import training.iqgateway.entity.Appointment;
import training.iqgateway.entity.Appointment.StatusHistory;
import training.iqgateway.entity.Employee;
import training.iqgateway.entity.Employee.PolicyEntry;
import training.iqgateway.entity.HealthCard;
import training.iqgateway.entity.HealthCard.Document;
import training.iqgateway.entity.HealthRecord;
import training.iqgateway.service.EmployeeService;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Collections;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@RunWith(SpringRunner.class)
@SpringBootTest(classes = training.iqgateway.EmployeeApplication.class)
@AutoConfigureMockMvc
class EmployeeApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private EmployeeService employeeService;

    @Autowired
    private ObjectMapper objectMapper;

    private Appointment testAppointment;
    private StatusHistory testStatusHistory;
    private Employee testEmployee;
    private PolicyEntry testPolicyEntry;
    private Document testDocument;
    private HealthRecord testHealthRecord;

    @BeforeEach
    void setUp() {
        // Setup test StatusHistory
        testStatusHistory = new StatusHistory();
        testStatusHistory.setStatus("BOOKED");
        testStatusHistory.setUpdatedBy("Ravi Kumar");
        testStatusHistory.setReason("Booked an appointment");
        testStatusHistory.setTimestamp(LocalDateTime.now());

        // Setup test Appointment
        testAppointment = new Appointment();
        testAppointment.setId("68921650c401b1e079490d0f");
        testAppointment.setAppointmentId("EMP002_20250805");
        testAppointment.setEmployeeId("EMP002");
        testAppointment.setHospitalId("HOSP001");
        testAppointment.setBookingDate(LocalDateTime.now());
        testAppointment.setTimeSlot(LocalDateTime.now());
        testAppointment.setStatus("PENDING");
        testAppointment.setVerificationStatus(false);
        testAppointment.setSpecialRequirements("None");
        testAppointment.setStatusHistory(List.of(testStatusHistory));
        testAppointment.setCreatedAt(LocalDateTime.now().minusDays(1));
        testAppointment.setUpdatedAt(LocalDateTime.now());

        // Setup test Employee
        testEmployee = new Employee();
        testEmployee.setId("EMP002");
        testEmployee.setName("Ravi Kumar");
        testEmployee.setEmail("ravi.kumar@wesuccess.com");
        testEmployee.setCompanyId("COMP001");
        testEmployee.setDepartment("Software Development");
        testEmployee.setExperience("5 years");
        testEmployee.setEmploymentType("full-time");
        testEmployee.setEligible(true);
        testEmployee.setPhoneNumber("9876543210");
        testEmployee.setUtilizedAmount(0);
        testEmployee.setCreatedAt(LocalDateTime.now().minusYears(1));
        testEmployee.setUpdatedAt(LocalDateTime.now());

        // Setup test PolicyEntry
        testPolicyEntry = new PolicyEntry();
        testPolicyEntry.setPolicyId("POL10045TN");
        testPolicyEntry.setPackageId("PKG001");
        testPolicyEntry.setPolicyStartDate(LocalDateTime.now().minusDays(1));
        testPolicyEntry.setPolicyEndDate(LocalDateTime.now().plusYears(1));

        // Setup test HealthCard.Document
        testDocument = new Document();
        testDocument.setName("doc1.pdf");
        testDocument.setFileType("application/pdf");
        testDocument.setFileUrl("http://example.com/doc1.pdf");
        testDocument.setUploadedAt(LocalDateTime.now());

        // Setup test HealthRecord
        testHealthRecord = new HealthRecord();
        testHealthRecord.setId("REC001");
        testHealthRecord.setRecordId("HRECEMP002_20250805");
        testHealthRecord.setAppointmentId("EMP002_20250805");
        testHealthRecord.setEmployeeId("EMP002");
        testHealthRecord.setHealthCardId("HCARD001");
        testHealthRecord.setHospitalId("HOSP001");
        testHealthRecord.setTestDate(LocalDate.now());
        testHealthRecord.setPackageId("PKG001");
        testHealthRecord.setTestResults(Collections.singletonMap("bloodTest", "Normal"));
        testHealthRecord.setDoctorNotes("All normal");
        testHealthRecord.setUpdatedByHospital(true);
        testHealthRecord.setDocuments(List.of(
            new HealthRecord.Document() {{
                setFileName("blood_test_report.pdf");
                setFileType("application/pdf");
                setFileUrl("http://example.com/report.pdf");
                setUploadedAt(LocalDateTime.now());
            }}
        ));
        testHealthRecord.setCreatedAt(LocalDateTime.now().minusDays(1));
        testHealthRecord.setUpdatedAt(LocalDateTime.now());
    }

    // GET /employee/getAppointments/{employeeId}
    @Test
    void testGetAppointmentsByEmployeeId_Found() throws Exception {
        when(employeeService.getAppointmentsByEmployeeId("EMP002")).thenReturn(List.of(testAppointment));

        mockMvc.perform(get("/employee/getAppointments/EMP002"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].employeeId").value("EMP002"));
    }

    @Test
    void testGetAppointmentsByEmployeeId_NotFound() throws Exception {
        when(employeeService.getAppointmentsByEmployeeId("INVALID")).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/employee/getAppointments/INVALID"))
                .andExpect(status().isNotFound());
    }

    // GET /employee/getAllHospitals/{policyId}
//    @Test
//    void testGetAllHospitalsByPolicyId_Found() throws Exception {
//        when(employeeService.getAllHospitalByPolicyId("POL10045TN")).thenReturn(List.of("HOSP001"));
//
//        mockMvc.perform(get("/employee/getAllHospitals/POL10045TN"))
//                .andExpect(status().isOk())
//                .andExpect(jsonPath("$[0]").value("HOSP001"));
//    }

    @Test
    void testGetAllHospitalsByPolicyId_NotFound() throws Exception {
        when(employeeService.getAllHospitalByPolicyId("INVALID")).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/employee/getAllHospitals/INVALID"))
                .andExpect(status().isNotFound());
    }

    // GET /employee/getAppointment/{appointmentId}
    @Test
    void testGetAppointmentById_Found() throws Exception {
        when(employeeService.getAppointmentById("EMP002_20250805")).thenReturn(testAppointment);

        mockMvc.perform(get("/employee/getAppointment/EMP002_20250805"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testGetAppointmentById_NotFound() throws Exception {
        when(employeeService.getAppointmentById("INVALID")).thenReturn(null);

        mockMvc.perform(get("/employee/getAppointment/INVALID"))
                .andExpect(status().isNotFound());
    }

    // GET /employee/changeStatusOfAppointment/{appointmentId}/{newStatus}/{historyStatus}/{updatedBy}/{reason}
    @Test
    void testChangeStatusOfAppointment_Success() throws Exception {
        when(employeeService.changeStatusOfAppointment("EMP002_20250805", "CONFIRMED", "BOOKED", "Admin", "Reason"))
                .thenReturn(testAppointment);

        mockMvc.perform(get("/employee/changeStatusOfAppointment/EMP002_20250805/CONFIRMED/BOOKED/Admin/Reason"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testChangeStatusOfAppointment_NotFound() throws Exception {
        when(employeeService.changeStatusOfAppointment("INVALID", "CONFIRMED", "BOOKED", "Admin", "Reason"))
                .thenReturn(null);

        mockMvc.perform(get("/employee/changeStatusOfAppointment/INVALID/CONFIRMED/BOOKED/Admin/Reason"))
                .andExpect(status().isNotFound());
    }

    // GET /employee/getHealthCard/{healthCardId}
    @Test
    void testGetHealthCard_Found() throws Exception {
        when(employeeService.getDocuments("HCARD001")).thenReturn(testDocument);

        mockMvc.perform(get("/employee/getHealthCard/HCARD001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("doc1.pdf"));
    }

    @Test
    void testGetHealthCard_NotFound() throws Exception {
        when(employeeService.getDocuments("INVALID")).thenReturn(null);

        mockMvc.perform(get("/employee/getHealthCard/INVALID"))
                .andExpect(status().isNotFound());
    }

    // GET /employee/getHealthRecord/{employeeId}
    @Test
    void testGetAllHealthRecordsByEmployeeId_Found() throws Exception {
        when(employeeService.getAllHealthRecordsByEmployeeId("EMP002")).thenReturn(List.of(testHealthRecord));

        mockMvc.perform(get("/employee/getHealthRecord/EMP002"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].employeeId").value("EMP002"));
    }

    @Test
    void testGetAllHealthRecordsByEmployeeId_NotFound() throws Exception {
        when(employeeService.getAllHealthRecordsByEmployeeId("INVALID")).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/employee/getHealthRecord/INVALID"))
                .andExpect(status().isNotFound());
    }

    // GET /employee/getAllAppointmentsByHealthCardId/{healthCardId}/{year}
    @Test
    void testGetAllAppointmentsByHealthCardIdAndYear_Found() throws Exception {
        when(employeeService.getAllAppointmentsByHealthCardAndByYear("HCARD001", 2025)).thenReturn(List.of(testAppointment));

        mockMvc.perform(get("/employee/getAllAppointmentsByHealthCardId/HCARD001/2025"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].employeeId").value("EMP002"));
    }

    @Test
    void testGetAllAppointmentsByHealthCardIdAndYear_NotFound() throws Exception {
        when(employeeService.getAllAppointmentsByHealthCardAndByYear("INVALID", 2025)).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/employee/getAllAppointmentsByHealthCardId/INVALID/2025"))
                .andExpect(status().isNotFound());
    }

    // GET /employee/getAllAppointmentsByEmployeeId/{employeeId}/{year}
    @Test
    void testGetAllAppointmentsByEmployeeIdAndYear_Found() throws Exception {
        when(employeeService.getAllAppointmentsByEmployeeIdAndByYear("EMP002", 2025)).thenReturn(List.of(testAppointment));

        mockMvc.perform(get("/employee/getAllAppointmentsByEmployeeId/EMP002/2025"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].employeeId").value("EMP002"));
    }

    @Test
    void testGetAllAppointmentsByEmployeeIdAndYear_NotFound() throws Exception {
        when(employeeService.getAllAppointmentsByEmployeeIdAndByYear("INVALID", 2025)).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/employee/getAllAppointmentsByEmployeeId/INVALID/2025"))
                .andExpect(status().isNotFound());
    }

    // GET /employee/getEmployeeByEmail/{email}
    @Test
    void testGetEmployeeByEmail_Found() throws Exception {
        when(employeeService.getEmployeeByEmail("ravi.kumar@wesuccess.com")).thenReturn(testEmployee);

        mockMvc.perform(get("/employee/getEmployeeByEmail/ravi.kumar@wesuccess.com"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("EMP002"));
    }

    @Test
    void testGetEmployeeByEmail_NotFound() throws Exception {
        when(employeeService.getEmployeeByEmail("invalid@abc.com")).thenReturn(null);

        mockMvc.perform(get("/employee/getEmployeeByEmail/invalid@abc.com"))
                .andExpect(status().isNotFound());
    }

    // POST /employee/addAppointment/{hospitalId}/{employeeId}
    @Test
    void testAddAppointment_Success() throws Exception {
        when(employeeService.addAppointment(any(Appointment.class),  any(String.class), any(String.class)))
                .thenReturn(testAppointment);

        mockMvc.perform(post("/employee/addAppointment/HOSP001/EMP002")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testAppointment)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testAddAppointment_Failure() throws Exception {
        when(employeeService.addAppointment(any(Appointment.class), any(String.class), any(String.class)))
                .thenReturn(null);

        mockMvc.perform(post("/employee/addAppointment/HOSP001/EMP002")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testAppointment)))
                .andExpect(status().isNotFound());
    }

    // GET /employee/getEmployeeById/{employeeId}
    @Test
    void testGetEmployeeById_Found() throws Exception {
        when(employeeService.getEmployeeById("EMP002")).thenReturn(testEmployee);

        mockMvc.perform(get("/employee/getEmployeeById/EMP002"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("EMP002"));
    }

    @Test
    void testGetEmployeeById_NotFound() throws Exception {
        when(employeeService.getEmployeeById("INVALID")).thenReturn(null);

        mockMvc.perform(get("/employee/getEmployeeById/INVALID"))
                .andExpect(status().isNotFound());
    }

    // PUT /employee/addPolicyToEmployee/{employeeId}
    @Test
    void testAddPolicyToEmployee_Success() throws Exception {
        when(employeeService.addPolicyToEmployee("EMP002", testPolicyEntry)).thenReturn(testEmployee);

        mockMvc.perform(put("/employee/addPolicyToEmployee/EMP002")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testPolicyEntry)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("EMP002"));
    }

    @Test
    void testAddPolicyToEmployee_NotFound() throws Exception {
        when(employeeService.addPolicyToEmployee("INVALID", testPolicyEntry)).thenReturn(null);

        mockMvc.perform(put("/employee/addPolicyToEmployee/INVALID")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testPolicyEntry)))
                .andExpect(status().isNotFound());
    }

    // GET /employee/getAllEmployees
    @Test
    void testGetAllEmployees_Found() throws Exception {
        when(employeeService.getAllEmployees()).thenReturn(List.of(testEmployee));

        mockMvc.perform(get("/employee/getAllEmployees"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value("EMP002"));
    }

    @Test
    void testGetAllEmployees_NotFound() throws Exception {
        when(employeeService.getAllEmployees()).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/employee/getAllEmployees"))
                .andExpect(status().isNotFound());
    }

    // PUT /employee/updateBooking/{appointmentId}/{bookingDate}/{bookingTime}
    @Test
    void testUpdateBooking_Success() throws Exception {
        LocalDate bookingDate = LocalDate.now().plusDays(1);
        LocalTime bookingTime = LocalTime.of(14, 30);
        LocalDateTime bookingDateTime = LocalDateTime.of(bookingDate, bookingTime);

        when(employeeService.updateBooking("EMP002_20250805", bookingDateTime)).thenReturn(testAppointment);

        mockMvc.perform(put("/employee/updateBooking/EMP002_20250805/{bookingDate}/{bookingTime}",
                        bookingDate.toString(), bookingTime.toString())
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testUpdateBooking_NotFound() throws Exception {
        LocalDate bookingDate = LocalDate.now().plusDays(1);
        LocalTime bookingTime = LocalTime.of(14, 30);
        LocalDateTime bookingDateTime = LocalDateTime.of(bookingDate, bookingTime);

        when(employeeService.updateBooking("INVALID", bookingDateTime)).thenReturn(null);

        mockMvc.perform(put("/employee/updateBooking/INVALID/{bookingDate}/{bookingTime}",
                        bookingDate.toString(), bookingTime.toString())
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound());
    }
}
