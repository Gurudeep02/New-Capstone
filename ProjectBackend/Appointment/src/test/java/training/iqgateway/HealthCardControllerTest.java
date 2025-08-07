package training.iqgateway;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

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

import training.iqgateway.entities.HealthCard;
import training.iqgateway.entities.HealthCard.Document;
import training.iqgateway.entities.HealthCard.PackageCoverage;
import training.iqgateway.service.HealthCardService;

@RunWith(SpringRunner.class)
@SpringBootTest(classes = training.iqgateway.AppointmentApplication.class)
@AutoConfigureMockMvc
class HealthCardControllerTest {

    @Autowired private MockMvc mockMvc;
    @MockBean private HealthCardService healthCardService;
    private HealthCard testHealthCard;
    private PackageCoverage testPackageCoverage;
    private Document testDocument;
    @Autowired
    private ObjectMapper objectMapper;
    @BeforeEach
    void setUp() {
        testPackageCoverage = new PackageCoverage();
        testPackageCoverage.setPackageId("PKG001");
        testPackageCoverage.setUtilized(false);
        testPackageCoverage.setValidFrom(LocalDate.now());
        testPackageCoverage.setValidTo(LocalDate.now().plusYears(1));

        testDocument = new Document();
        testDocument.setName("HealthCard.pdf");
        testDocument.setFileType("application/pdf");
        testDocument.setFileUrl("http://example.com/healthcard.pdf");
        testDocument.setUploadedAt(LocalDateTime.now());

        testHealthCard = new HealthCard();
        testHealthCard.setId("HCARD-EMP002-2025");
        testHealthCard.setHealthCardNo("HCARDEMP002_20250730");
        testHealthCard.setEmployeeId("EMP002");
        testHealthCard.setPackageCoverages(List.of(testPackageCoverage));
        testHealthCard.setDocuments(List.of(testDocument));
    }

    // Test for POST /healthcard/addHealthCard
    @Test
    void testAddHealthCard_Success() throws Exception {
        when(healthCardService.addHealthCard(testHealthCard)).thenReturn(testHealthCard);
        mockMvc.perform(post("/healthcard/addHealthCard")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testHealthCard)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.healthCardNo").value("HCARDEMP002_20250730"));
    }

    @Test
    void testAddHealthCard_Failure() throws Exception {
        when(healthCardService.addHealthCard(testHealthCard)).thenReturn(null);
        mockMvc.perform(post("/healthcard/addHealthCard")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testHealthCard)))
                .andExpect(status().isBadRequest());
    }

//    // Test for PUT /healthcard/updateHealthCard/{healthCardNo}/status/{status}
//    @Test
//    void testUpdateHealthCard_Success() throws Exception {
//        when(healthCardService.updateHealthCard("HCARDEMP002_20250730", "active")).thenReturn(testHealthCard);
//        mockMvc.perform(put("/healthcard/updateHealthCard/HCARDEMP002_20250730/status/active"))
//                .andExpect(status().isOk())
//                .andExpect(jsonPath("$.healthCardNo").value("HCARDEMP002_20250730"));
//    }

//    @Test
//    void testUpdateHealthCard_Failure() throws Exception {
//        when(healthCardService.updateHealthCard("INVALID", "active")).thenReturn(null);
//        mockMvc.perform(put("/healthcard/updateHealthCard/INVALID/status/active"))
//                .andExpect(status().isBadRequest());
//    }

    // Test for GET /healthcard/getHealthCardById/{healthCardNo}
    @Test
    void testGetHealthCardById_Found() throws Exception {
        when(healthCardService.getHealthCardById("HCARDEMP002_20250730")).thenReturn(testHealthCard);
        mockMvc.perform(get("/healthcard/getHealthCardById/HCARDEMP002_20250730"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.employeeId").value("EMP002"));
    }

    @Test
    void testGetHealthCardById_NotFound() throws Exception {
        when(healthCardService.getHealthCardById("INVALID")).thenReturn(null);
        mockMvc.perform(get("/healthcard/getHealthCardById/INVALID"))
                .andExpect(status().isNotFound());
    }

    // Test for POST /healthcard/updateDocuments/{healthCardNo}
    @Test
    void testUpdateDocuments_Success() throws Exception {
        when(healthCardService.updateDocuments("HCARDEMP002_20250730", testDocument)).thenReturn(testHealthCard);
        mockMvc.perform(post("/healthcard/updateDocuments/HCARDEMP002_20250730")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testDocument)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.documents[0].name").value("HealthCard.pdf"));
    }

    // Test for GET /healthcard/getDocuments/{healthCardNo}
    @Test
    void testGetDocuments_Found() throws Exception {
        when(healthCardService.getDocuments("HCARDEMP002_20250730")).thenReturn(testDocument);
        mockMvc.perform(get("/healthcard/getDocuments/HCARDEMP002_20250730"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("HealthCard.pdf"));
    }

    @Test
    void testGetDocuments_NotFound() throws Exception {
        when(healthCardService.getDocuments("INVALID")).thenReturn(null);
        mockMvc.perform(get("/healthcard/getDocuments/INVALID"))
                .andExpect(status().isNotFound());
    }

    // Test for PUT /healthcard/updatePackages/{healthCardNo}
    @Test
    void testUpdatePackages_Success() throws Exception {
        when(healthCardService.updatePackages("HCARDEMP002_20250730", testPackageCoverage)).thenReturn(testHealthCard);
        mockMvc.perform(put("/healthcard/updatePackages/HCARDEMP002_20250730")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testPackageCoverage)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.packageCoverages[0].packageId").value("PKG001"));
    }

    @Test
    void testUpdatePackages_Failure() throws Exception {
        when(healthCardService.updatePackages("INVALID", testPackageCoverage)).thenReturn(null);
        mockMvc.perform(put("/healthcard/updatePackages/INVALID")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testPackageCoverage)))
                .andExpect(status().isBadRequest());
    }

    // Test for DELETE /healthcard/deleteHealthCard/{healthCardNo}
    @Test
    void testDeleteHealthCard_Success() throws Exception {
        mockMvc.perform(delete("/healthcard/deleteHealthCard/HCARDEMP002_20250730"))
                .andExpect(status().isNoContent());
    }

    // Test for PATCH /healthcard/updateValidity/{healthCardNo}
    @Test
    void testUpdateValidity_Success() throws Exception {
        LocalDate startDate = LocalDate.now();
        LocalDate endDate = LocalDate.now().plusYears(1);
        when(healthCardService.updateValidity("HCARDEMP002_20250730", startDate, endDate)).thenReturn(testHealthCard);
        mockMvc.perform(patch("/healthcard/updateValidity/HCARDEMP002_20250730")
                .param("startDate", startDate.toString())
                .param("endDate", endDate.toString()))
                .andExpect(status().isOk());
    }

    @Test
    void testUpdateValidity_Failure() throws Exception {
        LocalDate startDate = LocalDate.now();
        LocalDate endDate = LocalDate.now().plusYears(1);
        when(healthCardService.updateValidity("INVALID", startDate, endDate)).thenReturn(null);
        mockMvc.perform(patch("/healthcard/updateValidity/INVALID")
                .param("startDate", startDate.toString())
                .param("endDate", endDate.toString()))
                .andExpect(status().isBadRequest());
    }

    // Test for GET /healthcard/getAllHealthCards/{utilized}
    @Test
    void testGetAllHealthCards_Found() throws Exception {
        when(healthCardService.getAllHealthCards(false)).thenReturn(List.of("HCARDEMP002_20250730"));
        mockMvc.perform(get("/healthcard/getAllHealthCards/false"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0]").value("HCARDEMP002_20250730"));
    }

    @Test
    void testGetAllHealthCards_Empty() throws Exception {
        when(healthCardService.getAllHealthCards(true)).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/healthcard/getAllHealthCards/true"))
                .andExpect(status().isNoContent());
    }

    // Test for GET /healthcard/getAllHealthCardsByEmployeeId/{employeeId}
    @Test
    void testGetAllHealthCardsByEmployeeId_Found() throws Exception {
        when(healthCardService.getAllHealthCardsByEmployeeId("EMP002")).thenReturn(testHealthCard);
        mockMvc.perform(get("/healthcard/getAllHealthCardsByEmployeeId/EMP002"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.employeeId").value("EMP002"));
    }

    @Test
    void testGetAllHealthCardsByEmployeeId_NotFound() throws Exception {
        when(healthCardService.getAllHealthCardsByEmployeeId("INVALID")).thenReturn(null);
        mockMvc.perform(get("/healthcard/getAllHealthCardsByEmployeeId/INVALID"))
                .andExpect(status().isNoContent());
    }

    // Test for GET /healthcard/getAllEmployeeIdsHealthCards
    @Test
    void testGetAllEmployeeIdsHealthCards_Found() throws Exception {
        when(healthCardService.getAllEmployeeIdsWithHealthCards()).thenReturn(List.of("EMP002"));
        mockMvc.perform(get("/healthcard/getAllEmployeeIdsHealthCards"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0]").value("EMP002"));
    }

    @Test
    void testGetAllEmployeeIdsHealthCards_Empty() throws Exception {
        when(healthCardService.getAllEmployeeIdsWithHealthCards()).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/healthcard/getAllEmployeeIdsHealthCards"))
                .andExpect(status().isNoContent());
    }

    // Test for PUT /healthcard/updateHealthCardStatus/{healthCardNo}/{status}
    @Test
    void testUpdateHealthCardStatus_Success() throws Exception {
        when(healthCardService.updateHealthCardStatus("HCARDEMP002_20250730", true)).thenReturn(testHealthCard);
        mockMvc.perform(put("/healthcard/updateHealthCardStatus/HCARDEMP002_20250730/true"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.healthCardNo").value("HCARDEMP002_20250730"));
    }

    @Test
    void testUpdateHealthCardStatus_NotFound() throws Exception {
        when(healthCardService.updateHealthCardStatus("INVALID", true)).thenReturn(null);
        mockMvc.perform(put("/healthcard/updateHealthCardStatus/INVALID/true"))
                .andExpect(status().isNotFound());
    }
}