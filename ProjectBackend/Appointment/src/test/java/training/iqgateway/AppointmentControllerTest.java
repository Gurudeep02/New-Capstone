package training.iqgateway;

import com.fasterxml.jackson.databind.ObjectMapper;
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
import training.iqgateway.entities.Appointment;
import training.iqgateway.entities.Appointment.StatusHistory;
import training.iqgateway.service.AppointmentService;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Collections;
import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@RunWith(SpringRunner.class)
@SpringBootTest(classes = training.iqgateway.AppointmentApplication.class)
@AutoConfigureMockMvc
class AppointmentControllerTest {

    @Autowired private MockMvc mockMvc;
    @MockBean private AppointmentService appointmentService;
    @Autowired private ObjectMapper objectMapper;

    private Appointment testAppointment;
    private StatusHistory testStatusHistory;

    @BeforeEach
    void setUp() {
        testStatusHistory = new StatusHistory();
        testStatusHistory.setStatus("PENDING");
        testStatusHistory.setUpdatedBy("Ravi Kumar");
        testStatusHistory.setReason("Sent for verification");
        testStatusHistory.setTimestamp(LocalDateTime.now());

        testAppointment = new Appointment();
        testAppointment.setId("68921650c401b1e079490d0f");
        testAppointment.setAppointmentId("EMP002_20250805");
        testAppointment.setEmployeeId("EMP002");
        testAppointment.setHospitalId("HOSP001");
        testAppointment.setHealthCardId("HCARD001");
        testAppointment.setPackageId("PKG001");
        testAppointment.setBookingDate(LocalDateTime.now());
        testAppointment.setTimeSlot(LocalDateTime.now().plusHours(1));
        testAppointment.setStatus("PENDING");
        testAppointment.setVerificationStatus(false);
        testAppointment.setSpecialRequirements("None");
        testAppointment.setStatusHistory(List.of(testStatusHistory));
        testAppointment.setCreatedAt(LocalDateTime.now().minusDays(1));
        testAppointment.setUpdatedAt(LocalDateTime.now());
    }

    // Test for POST /health/addAppointment
    @Test
    void testAddAppointment_Success() throws Exception {
        when(appointmentService.addAppointment(testAppointment)).thenReturn(testAppointment);
        mockMvc.perform(post("/health/addAppointment")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testAppointment)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testAddAppointment_Failure() throws Exception {
        when(appointmentService.addAppointment(testAppointment)).thenReturn(null);
        mockMvc.perform(post("/health/addAppointment")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testAppointment)))
                .andExpect(status().isBadRequest());
    }

    // Test for GET /health/allAppoinments
    @Test
    void testFetchAllAppointments_Found() throws Exception {
        when(appointmentService.getAllAppointments()).thenReturn(List.of(testAppointment));
        mockMvc.perform(get("/health/allAppoinments"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testFetchAllAppointments_Empty() throws Exception {
        when(appointmentService.getAllAppointments()).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/health/allAppoinments"))
                .andExpect(status().isBadRequest());
    }

    // Test for GET /health/allAppointments/byYear/{year}
    @Test
    void testFetchAllAppointmentsByYear_Found() throws Exception {
        when(appointmentService.getAppointmentsByBookingYear(2025)).thenReturn(List.of(testAppointment));
        mockMvc.perform(get("/health/allAppointments/byYear/2025"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testFetchAllAppointmentsByYear_Empty() throws Exception {
        when(appointmentService.getAppointmentsByBookingYear(2024)).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/health/allAppointments/byYear/2024"))
                .andExpect(status().isBadRequest());
    }

    // Test for GET /health/allAppointments/{employeeId}
    @Test
    void testFetchAllAppointmentsByEmployeeId_Found() throws Exception {
        when(appointmentService.getAllAppointmentsByEmployeeId("EMP002")).thenReturn(List.of(testAppointment));
        mockMvc.perform(get("/health/allAppointments/EMP002"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].employeeId").value("EMP002"));
    }

    @Test
    void testFetchAllAppointmentsByEmployeeId_NotFound() throws Exception {
        when(appointmentService.getAllAppointmentsByEmployeeId("INVALID")).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/health/allAppointments/INVALID"))
                .andExpect(status().isNotFound());
    }

    // Test for GET /health/allAppointments/byStatus/{status}
    @Test
    void testFetchAllAppointmentsByStatus_Found() throws Exception {
        testAppointment.setStatus("PENDING");
        when(appointmentService.getAllAppointmentsByStatus("PENDING")).thenReturn(List.of(testAppointment));
        mockMvc.perform(get("/health/allAppointments/byStatus/PENDING"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].status").value("PENDING"));
    }

    @Test
    void testFetchAllAppointmentsByStatus_Empty() throws Exception {
        when(appointmentService.getAllAppointmentsByStatus("INVALID")).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/health/allAppointments/byStatus/INVALID"))
                .andExpect(status().isBadRequest());
    }

    // Test for GET /health/allAppoinments/byHospitalId/{hospitalId}
    @Test
    void testFetchAllAppointmentsByHospital_Found() throws Exception {
        when(appointmentService.getAllAppointmentsByHospital("HOSP001")).thenReturn(List.of(testAppointment));
        mockMvc.perform(get("/health/allAppoinments/byHospitalId/HOSP001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].hospitalId").value("HOSP001"));
    }

    @Test
    void testFetchAllAppointmentsByHospital_Empty() throws Exception {
        when(appointmentService.getAllAppointmentsByHospital("INVALID")).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/health/allAppoinments/byHospitalId/INVALID"))
                .andExpect(status().isBadRequest());
    }

    // Test for GET /health/allAppointments/byHospitalIdAndYear/{hospitalId}/{year}
    @Test
    void testFetchAllAppointmentsByHospitalAndYear_Found() throws Exception {
        when(appointmentService.getAllAppointmentsByHospitalAndYear("HOSP001", 2025)).thenReturn(List.of(testAppointment));
        mockMvc.perform(get("/health/allAppointments/byHospitalIdAndYear/HOSP001/2025"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].hospitalId").value("HOSP001"));
    }

    @Test
    void testFetchAllAppointmentsByHospitalAndYear_NotFound() throws Exception {
        when(appointmentService.getAllAppointmentsByHospitalAndYear("INVALID", 2025)).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/health/allAppointments/byHospitalIdAndYear/INVALID/2025"))
                .andExpect(status().isNotFound());
    }

    // Test for GET /health/allAppointments/byHealthCardId/{healthCardId}/{year}
    @Test
    void testFetchAllAppointmentsByHealthCardId_Found() throws Exception {
        when(appointmentService.getAllAppointmentsByHealthCardId("HCARD001", 2025)).thenReturn(List.of(testAppointment));
        mockMvc.perform(get("/health/allAppointments/byHealthCardId/HCARD001/2025"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testFetchAllAppointmentsByHealthCardId_Empty() throws Exception {
        when(appointmentService.getAllAppointmentsByHealthCardId("INVALID", 2025)).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/health/allAppointments/byHealthCardId/INVALID/2025"))
                .andExpect(status().isBadRequest());
    }

    // Test for PATCH /health/addStatusHistory/{appointmentId}/year
    @Test
    void testAddStatusHistory_Success() throws Exception {
        StatusHistory statusHistory = new StatusHistory();
        statusHistory.setStatus("BOOKED");
        statusHistory.setUpdatedBy("Ravi Kumar");
        statusHistory.setReason("Booked an appointment");
        statusHistory.setTimestamp(LocalDateTime.now());

        when(appointmentService.getAppointmentsByEmployeeIdAndBookingYear("EMP002_20250805", 2025, statusHistory))
            .thenReturn(testAppointment);
        mockMvc.perform(patch("/health/addStatusHistory/EMP002_20250805/year")
                .param("year", "2025")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(statusHistory)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testAddStatusHistory_Failure() throws Exception {
        StatusHistory statusHistory = new StatusHistory();
        statusHistory.setStatus("BOOKED");
        statusHistory.setUpdatedBy("Ravi Kumar");
        statusHistory.setReason("Booked an appointment");
        statusHistory.setTimestamp(LocalDateTime.now());

        when(appointmentService.getAppointmentsByEmployeeIdAndBookingYear("INVALID", 2025, statusHistory))
            .thenReturn(null);
        mockMvc.perform(patch("/health/addStatusHistory/INVALID/year")
                .param("year", "2025")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(statusHistory)))
                .andExpect(status().isBadRequest());
    }

    // Test for PATCH /health/modifyStatus/{appointmentId}
    @Test
    void testModifyStatus_Success() throws Exception {
        when(appointmentService.modifyStatus("EMP002_20250805", "CONFIRMED")).thenReturn(testAppointment);
        mockMvc.perform(patch("/health/modifyStatus/EMP002_20250805")
                .param("status", "CONFIRMED"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testModifyStatus_NotFound() throws Exception {
        when(appointmentService.modifyStatus("INVALID", "CONFIRMED")).thenReturn(null);
        mockMvc.perform(patch("/health/modifyStatus/INVALID")
                .param("status", "CONFIRMED"))
                .andExpect(status().isNotFound());
    }

    // Test for PATCH /health/modifyVerificationStatus/{appointmentId}
    @Test
    void testModifyVerificationStatus_Success() throws Exception {
        when(appointmentService.modifyVerificationStatus("EMP002_20250805", true)).thenReturn(testAppointment);
        mockMvc.perform(patch("/health/modifyVerificationStatus/EMP002_20250805")
                .param("status", "true"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testModifyVerificationStatus_NotFound() throws Exception {
        when(appointmentService.modifyVerificationStatus("INVALID", true)).thenReturn(null);
        mockMvc.perform(patch("/health/modifyVerificationStatus/INVALID")
                .param("status", "true"))
                .andExpect(status().isNotFound());
    }

    // Test for GET /health/getAppointment/{appointmentId}
    @Test
    void testGetAppointmentById_Found() throws Exception {
        when(appointmentService.getAppointmentById("EMP002_20250805")).thenReturn(testAppointment);
        mockMvc.perform(get("/health/getAppointment/EMP002_20250805"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testGetAppointmentById_NotFound() throws Exception {
        when(appointmentService.getAppointmentById("INVALID")).thenReturn(null);
        mockMvc.perform(get("/health/getAppointment/INVALID"))
                .andExpect(status().isNotFound());
    }

    // Test for GET /health/getAppointmentByHealthCardIdAndStatus/{healthCardId}/{status}/{year}
    @Test
    void testGetAppointmentByHealthCardIdAndStatus_Found() throws Exception {
        testAppointment.setStatus("PENDING");
        when(appointmentService.getAllAppointmentsByHealthCardIdAndByStatus("HCARD001", "PENDING", 2025))
            .thenReturn(List.of(testAppointment));
        mockMvc.perform(get("/health/getAppointmentByHealthCardIdAndStatus/HCARD001/PENDING/2025"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].status").value("PENDING"));
    }

    @Test
    void testGetAppointmentByHealthCardIdAndStatus_NotFound() throws Exception {
        when(appointmentService.getAllAppointmentsByHealthCardIdAndByStatus("INVALID", "PENDING", 2025))
            .thenReturn(null);
        mockMvc.perform(get("/health/getAppointmentByHealthCardIdAndStatus/INVALID/PENDING/2025"))
                .andExpect(status().isNotFound());
    }

    // Test for GET /health/allAppointmentsByHospitalIdAndYearAndStatus/{hospitalId}/{year}/{status}
    @Test
    void testGetAllAppointmentsByHospitalIdAndYearAndStatus_Found() throws Exception {
        when(appointmentService.getAllAppointmentsByHospitalIdAndYearAndStatus("HOSP001", 2025, "PENDING"))
            .thenReturn(List.of(testAppointment));
        mockMvc.perform(get("/health/allAppointmentsByHospitalIdAndYearAndStatus/HOSP001/2025/PENDING"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].hospitalId").value("HOSP001"));
    }

    @Test
    void testGetAllAppointmentsByHospitalIdAndYearAndStatus_NotFound() throws Exception {
        when(appointmentService.getAllAppointmentsByHospitalIdAndYearAndStatus("INVALID", 2025, "PENDING"))
            .thenReturn(Collections.emptyList());
        mockMvc.perform(get("/health/allAppointmentsByHospitalIdAndYearAndStatus/INVALID/2025/PENDING"))
                .andExpect(status().isNotFound());
    }

    // Test for PUT /health/appointments/{appointmentId}/status
    @Test
    void testUpdateAppointmentStatus_Success() throws Exception {
        // Normally, StatusUpdateRequest would be its own class; using inner class or a map here for brevity:
        class StatusUpdateRequest {
            private String newStatus;
            private String updatedBy;
            private String reason;
            // getters and setters...
            public String getNewStatus() { return newStatus; }
            public void setNewStatus(String newStatus) { this.newStatus = newStatus; }
            public String getUpdatedBy() { return updatedBy; }
            public void setUpdatedBy(String updatedBy) { this.updatedBy = updatedBy; }
            public String getReason() { return reason; }
            public void setReason(String reason) { this.reason = reason; }
        }
        StatusUpdateRequest request = new StatusUpdateRequest();
        request.setNewStatus("CONFIRMED");
        request.setUpdatedBy("Admin");
        request.setReason("Confirmed by admin");

        when(appointmentService.updateStatus("EMP002_20250805", "CONFIRMED", "Admin", "Confirmed by admin"))
            .thenReturn(testAppointment);
        mockMvc.perform(put("/health/appointments/EMP002_20250805/status")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.appointmentId").value("EMP002_20250805"));
    }

    // Test for GET /health/getAllAppointmentsByEmployeeIdAndByYear/{employeeId}/{year}
    @Test
    void testGetAllAppointmentsByEmployeeIdAndByYear_Found() throws Exception {
        when(appointmentService.getAllAppointmentsByEmployeeIdAndByYear("EMP002", 2025))
            .thenReturn(List.of(testAppointment));
        mockMvc.perform(get("/health/getAllAppointmentsByEmployeeIdAndByYear/EMP002/2025"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].employeeId").value("EMP002"));
    }

    @Test
    void testGetAllAppointmentsByEmployeeIdAndByYear_NotFound() throws Exception {
        when(appointmentService.getAllAppointmentsByEmployeeIdAndByYear("INVALID", 2025))
            .thenReturn(Collections.emptyList());
        mockMvc.perform(get("/health/getAllAppointmentsByEmployeeIdAndByYear/INVALID/2025"))
                .andExpect(status().isNotFound());
    }

    // Test for PUT /health/updateBookingDate/{appointmentId}/{bookingDate}/{bookingTime}
    @Test
    void testUpdateBookingDate_Success() throws Exception {
        LocalDate newDate = LocalDate.now().plusDays(1);
        LocalTime newTime = LocalTime.of(14, 0);
        LocalDateTime bookingDateTime = LocalDateTime.of(newDate, newTime);
        testAppointment.setBookingDate(bookingDateTime);
        testAppointment.setTimeSlot(bookingDateTime);

        when(appointmentService.updateBookingDate("EMP002_20250805", bookingDateTime, bookingDateTime))
            .thenReturn(testAppointment);

        mockMvc.perform(put("/health/updateBookingDate/{appointmentId}/{bookingDate}/{bookingTime}",
                        "EMP002_20250805", newDate.toString(), newTime.toString())
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.appointmentId").value("EMP002_20250805"));
    }

    @Test
    void testUpdateBookingDate_NotFound() throws Exception {
        LocalDate newDate = LocalDate.now().plusDays(1);
        LocalTime newTime = LocalTime.of(14, 0);
        LocalDateTime bookingDateTime = LocalDateTime.of(newDate, newTime);

        when(appointmentService.updateBookingDate("INVALID", bookingDateTime, bookingDateTime))
            .thenReturn(null);

        mockMvc.perform(put("/health/updateBookingDate/{appointmentId}/{bookingDate}/{bookingTime}",
                        "INVALID", newDate.toString(), newTime.toString())
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound());
    }
}
