import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Alert,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Paper,
  Card,
  CardContent,
  Fade,
  Slide,
  Zoom,
  Grow,
  Avatar,
  Chip,
  Tooltip,
  Container,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Download as DownloadIcon,
  CheckCircle as CheckCircleIcon,
  Search as SearchIcon,
  LocalHospital as HospitalIcon,
  Assignment as AssignmentIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  Description as DescriptionIcon,
  Science as ScienceIcon,
  Verified as VerifiedIcon,
  FilePresent as FilePresentIcon,
  CloudUpload as CloudUploadIcon,
} from "@mui/icons-material";
import { USER_ENDPOINTS } from "../../mocks/API";

// Base URL for API
const API_BASE = USER_ENDPOINTS.HOSPITAL;

const PatientHealthRecords = () => {
  const userJSON = sessionStorage.getItem("user");
  const user = userJSON ? JSON.parse(userJSON) : null;
  const hospitalId = user?.companyId || null;

  const [records, setRecords] = useState([]);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const [searchAppId, setSearchAppId] = useState("");
  const [openEditor, setOpenEditor] = useState(false);
  const [editorRecord, setEditorRecord] = useState(null);
  const [saveError, setSaveError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [isNew, setIsNew] = useState(true);
  const [fetchingAppointment, setFetchingAppointment] = useState(false);
  const [appointmentFetchError, setAppointmentFetchError] = useState(null);
  const [pageLoaded, setPageLoaded] = useState(false);
  const [hoveredRow, setHoveredRow] = useState(null);

  // Health card state
  const [healthCard, setHealthCard] = useState(null);
  const [fetchingHealthCard, setFetchingHealthCard] = useState(false);
  const [healthCardError, setHealthCardError] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setPageLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Fetch all health records
  const fetchAll = async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const url = `${API_BASE}/healthRecords/byHospitalId/${hospitalId}`;
      const { data } = await axios.get(url);
      setRecords(data || []);
      setFilteredRecords(data || []);
    } catch (err) {
      setRecords([]);
      setFilteredRecords([]);
      setFetchError("Failed to fetch health records.");
    } finally {
      setLoading(false);
    }
  };

  // Search by Appointment ID
  const handleSearch = async (e) => {
    const val = e.target.value;
    setSearchAppId(val);
    if (val.trim() === "") {
      setFilteredRecords(records);
      return;
    }
    setLoading(true);
    setFetchError(null);
    try {
      const url = `${API_BASE}/healthRecords/byAppointmentId/${val}`;
      const { data } = await axios.get(url);
      if (data) setFilteredRecords([data]);
      else setFilteredRecords([]);
    } catch (err) {
      setFilteredRecords([]);
      setFetchError("Failed to fetch health records by appointment ID.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch health card by employee ID
  const fetchHealthCard = async (employeeId) => {
    if (!employeeId) return;

    setFetchingHealthCard(true);
    setHealthCardError(null);
    setHealthCard(null);

    try {
      const url = `${API_BASE}/healthCard/${employeeId}`;
      const { data } = await axios.get(url);
      setHealthCard(data);
    } catch (err) {
      setHealthCardError("Failed to fetch health card details.");
      setHealthCard(null);
    } finally {
      setFetchingHealthCard(false);
    }
  };

  // Update package coverage status to utilized
  const handleTestCompleted = async () => {
    if (!healthCard?.healthCardNo) return;
    // Find first unutilized package coverage
    const unutilizedPackage = healthCard.packageCoverages.find(
      (pc) => pc.utilized === false
    );
    if (!unutilizedPackage) return;

    setUpdatingStatus(true);
    try {
      // Assuming the API expects: PUT /healthCard/{healthCardNo}/packageCoverage/{packageId}/status/true
      const url = `${API_BASE}/healthCard/${healthCard.healthCardNo}/status/true`;
      await axios.put(url);

      // Update local state to mark the package as utilized
      setHealthCard((prev) => ({
        ...prev,
        packageCoverages: prev.packageCoverages.map((pc) =>
          pc.packageId === unutilizedPackage.packageId
            ? { ...pc, utilized: true }
            : pc
        ),
      }));

      setSaveError(null);
    } catch (err) {
      setSaveError("Failed to update test completion status.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  // Should show test completed button if any package coverage is unutilized
  const shouldShowTestCompletedButton = () => {
    if (
      !healthCard?.packageCoverages ||
      !Array.isArray(healthCard.packageCoverages)
    )
      return false;
    return healthCard.packageCoverages.some((pc) => pc.utilized === false);
  };

  // On mount, load all records
  useEffect(() => {
    if (hospitalId) fetchAll();
  }, [hospitalId]);

  // Open editor dialog
  const handleOpenEditor = (record = null) => {
    if (record) {
      setIsNew(false);
      setEditorRecord({ ...record });
      if (record.employeeId) {
        fetchHealthCard(record.employeeId);
      } else {
        setHealthCard(null);
        setHealthCardError(null);
      }
    } else {
      setIsNew(true);
      setEditorRecord({
        appointmentId: "",
        employeeId: "",
        healthCardId: "",
        hospitalId: hospitalId || "",
        testDate: "",
        packageId: "",
        testResults: {},
        doctorNotes: "",
        updatedByHospital: true,
        documents: [],
      });
      setHealthCard(null);
      setHealthCardError(null);
    }
    setSaveError(null);
    setAppointmentFetchError(null);
    setOpenEditor(true);
  };

  // Fetch appointment details on blur
  const handleAppointmentIdBlur = async () => {
    if (!isNew) return;
    const aid = editorRecord?.appointmentId?.trim();
    if (!aid) return;
    setFetchingAppointment(true);
    setAppointmentFetchError(null);
    try {
      const url = `${API_BASE}/getAppointmentByAppointmentId/${aid}`;
      const { data } = await axios.get(url);
      if (!data) {
        setAppointmentFetchError("No appointment found for this ID.");
        setEditorRecord((old) => ({
          ...old,
          employeeId: "",
          healthCardId: "",
          hospitalId: "",
          packageId: "",
          testDate: "",
        }));
        return;
      }
      const updatedRecord = {
        ...editorRecord,
        employeeId: data.employeeId || "",
        healthCardId: data.healthCardId || "",
        hospitalId: data.hospitalId || hospitalId || "",
        packageId: data.packageId || "",
        testDate: data.bookingDate
          ? new Date(data.bookingDate).toISOString().slice(0, 16)
          : "",
      };
      setEditorRecord(updatedRecord);

      if (data.employeeId) {
        fetchHealthCard(data.employeeId);
      }
    } catch {
      setAppointmentFetchError("No appointment found for this ID.");
      setEditorRecord((old) => ({
        ...old,
        employeeId: "",
        healthCardId: "",
        hospitalId: "",
        packageId: "",
        testDate: "",
      }));
    } finally {
      setFetchingAppointment(false);
    }
  };

  // Editor input changes
  const handleEditorChange = (e) => {
    const { name, value } = e.target;
    setEditorRecord((old) => ({
      ...old,
      [name]: value,
    }));
  };

  // Test results changes
  const handleTestResultChange = (e) => {
    const { name, value } = e.target;
    setEditorRecord((old) => ({
      ...old,
      testResults: { ...old.testResults, [name]: value },
    }));
  };

  // Convert file to base64
  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  // Upload new documents as base64 for editor
  const handleDocumentUpload = async (event) => {
    const files = Array.from(event.target.files);
    if (!files.length) return;
    setSaving(true);
    try {
      const uploadedDocs = await Promise.all(
        files.map(async (file) => ({
          fileName: file.name,
          fileType: file.type,
          fileUrl: await fileToBase64(file),
          uploadedAt: new Date().toISOString(),
        }))
      );

      setEditorRecord((old) => ({
        ...old,
        documents: [...(old.documents || []), ...uploadedDocs],
      }));
    } catch {
      setSaveError("Failed to read one or more files.");
    } finally {
      setSaving(false);
    }
  };

  // Add documents to existing record using API
  const handleAddDocumentExisting = async (record, event) => {
    const files = Array.from(event.target.files);
    if (!files.length) return;
    setSaving(true);
    try {
      for (let file of files) {
        const base64 = await fileToBase64(file);
        const document = {
          fileName: file.name,
          fileType: file.type,
          fileUrl: base64,
          uploadedAt: new Date().toISOString(),
        };
        await axios.put(`${API_BASE}/addDocuments/${record.appointmentId}`, document);
      }
      await fetchAll();
    } catch {
      setSaveError("Failed to add document(s).");
    } finally {
      setSaving(false);
    }
  };

  // Save new record
  const handleEditorSave = async () => {
    setSaving(true);
    setSaveError(null);
    const rec = editorRecord;
    try {
      const required = ["appointmentId"];
      for (let f of required) {
        if (!rec[f] || String(rec[f]).trim() === "") {
          setSaveError("Please fill all required fields.");
          setSaving(false);
          return;
        }
      }
      await axios.post(`${API_BASE}/addHealthRecord`, rec);
      setOpenEditor(false);
      await fetchAll();
    } catch (err) {
      setSaveError(
        "Failed to save health record. " + (err?.response?.data?.message || "")
      );
    } finally {
      setSaving(false);
    }
  };

  // Update existing record
  const handleEditorUpdate = async () => {
    setSaving(true);
    setSaveError(null);
    const rec = editorRecord;
    try {
      await axios.post(`${API_BASE}/addHealthRecord`, rec);
      setOpenEditor(false);
      await fetchAll();
    } catch (err) {
      setSaveError(
        "Failed to update health record. " + (err?.response?.data?.message || "")
      );
    } finally {
      setSaving(false);
    }
  };

  // Get file extension helper
  const getFileExtension = (doc) => {
    if (!doc || !doc.fileName) return "";
    const parts = doc.fileName.split(".");
    if (parts.length < 2) return "";
    return parts.pop().toLowerCase();
  };

  // Render documents list with view and download buttons
  const renderDocuments = (docs) =>
    !docs || docs.length === 0 ? (
      <Typography color="text.disabled" variant="body2">
        No documents
      </Typography>
    ) : (
      <List dense>
        {docs.map((doc, idx) => {
          const handleDownload = (e) => {
            e.stopPropagation();
            if (!doc.fileUrl) return;
            const link = document.createElement("a");
            link.href = doc.fileUrl;
            link.download = doc.fileName || "download";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          };

          const handleView = (e) => {
            e.stopPropagation();
            if (!doc.fileUrl) {
              alert("File URL not found.");
              return;
            }
            const ext = getFileExtension(doc);
            const displayableExts = ["pdf", "jpg", "jpeg", "png", "gif", "bmp", "webp"];
            if (displayableExts.includes(ext)) {
              const fileUrl = doc.fileUrl;
              const newWindow = window.open();
              if (newWindow) {
                let htmlContent = `
                  <!DOCTYPE html>
                  <html>
                    <head>
                      <title>${doc.fileName || "Document Preview"}</title>
                      <style>
                        html, body {
                          margin: 0; padding: 0; height: 100%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                          overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center;
                          font-family: 'Roboto', Arial, sans-serif;
                        }
                        header {
                          padding: 15px 20px; background: rgba(255,255,255,0.95); backdrop-filter: blur(10px);
                          color: #333; width: 100%; text-align: left; box-sizing: border-box;
                          box-shadow: 0 2px 20px rgba(0,0,0,0.1);
                        }
                        header a {
                          color: #1976d2; text-decoration: none; font-weight: 500;
                          cursor: pointer; transition: color 0.3s ease;
                        }
                        header a:hover { color: #1565c0; }
                        iframe, img {
                          flex-grow: 1; width: 90vw; max-height: 80vh; border: none;
                          margin-top: 20px; box-shadow: 0 10px 40px rgba(0,0,0,0.3);
                          border-radius: 8px; background: white;
                        }
                      </style>
                    </head>
                    <body>
                      <header><a href="#" onclick="window.close(); return false;">← Back</a></header>`;
                if (ext === "pdf") {
                  htmlContent += `<iframe src="${fileUrl}" allowfullscreen></iframe>`;
                } else {
                  htmlContent += `<img src="${fileUrl}" alt="${doc.fileName || "Image"}" />`;
                }
                htmlContent += `</body></html>`;
                newWindow.document.write(htmlContent);
                newWindow.document.close();
              }
            } else {
              if (window.confirm("This file type cannot be viewed directly. Download instead?")) {
                handleDownload(e);
              }
            }
          };

          return (
            <Grow key={doc.fileName + "_" + idx} in timeout={300 + idx * 100}>
              <ListItem
                sx={{
                  display: "flex",
                  alignItems: "center",
                  borderRadius: 2,
                  "&:hover": {
                    bgcolor: "action.hover",
                    transform: "translateX(4px)",
                  },
                  transition: "all 0.3s ease",
                  cursor: "default"
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <Avatar
                  sx={{ bgcolor: "primary.main", mr: 2, width: 32, height: 32 }}
                >
                  <FilePresentIcon sx={{ fontSize: 18 }} />
                </Avatar>
                <ListItemText
                  primary={
                    <Typography
                      onClick={handleView}
                      sx={{
                        wordBreak: "break-word",
                        cursor: "pointer",
                        textDecoration: "underline",
                        color: "primary.main",
                        fontWeight: 500,
                        "&:hover": {
                          color: "primary.dark",
                        },
                      }}
                      title="Click to view document"
                    >
                      {doc.fileName}
                    </Typography>
                  }
                  secondary={
                    new Date(doc.uploadedAt || new Date()).toLocaleString()
                  }
                  sx={{ wordBreak: "break-word" }}
                />
                <Tooltip title="Download document">
                  <IconButton
                    edge="end"
                    aria-label="download"
                    size="small"
                    onClick={handleDownload}
                    sx={{
                      ml: 1,
                      "&:hover": {
                        transform: "scale(1.1)",
                        bgcolor: "success.light",
                        color: "success.contrastText",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    <DownloadIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </ListItem>
            </Grow>
          );
        })}
      </List>
    );

  // Render health card status and package coverage info
  const renderHealthCardStatus = () => {
    if (isNew) return null;

    return (
      <Fade in timeout={800}>
        <Card
          sx={{
            mt: 2,
            background:
              "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)",
            border: "1px solid #2196f3",
            borderRadius: 3,
          }}
        >
          <CardContent>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Avatar sx={{ bgcolor: "#2196f3", mr: 2 }}>
                <VerifiedIcon />
              </Avatar>
              <Typography
                variant="h6"
                sx={{ fontWeight: 600, color: "#1976d2" }}
              >
                Health Card Status
              </Typography>
            </Box>

            {fetchingHealthCard && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  p: 2,
                }}
              >
                <CircularProgress size={24} />
                <Typography variant="body2">Loading health card...</Typography>
              </Box>
            )}

            {healthCardError && (
              <Slide direction="left" in={!!healthCardError}>
                <Alert severity="error" sx={{ borderRadius: 2 }}>
                  {healthCardError}
                </Alert>
              </Slide>
            )}

            {healthCard && (
              <Grow in timeout={600}>
                <Box>
                  <Chip
                    label={`Health Card No: ${healthCard.healthCardNo}`}
                    color="primary"
                    variant="outlined"
                    sx={{ mb: 2, fontWeight: 600 }}
                  />

                  {healthCard.packageCoverages &&
                    healthCard.packageCoverages.length > 0 && (
                      <Box sx={{ mb: 2 }}>
                        <Typography
                          variant="subtitle2"
                          sx={{ mb: 1, fontWeight: 600 }}
                        >
                          Package Coverage Status:
                        </Typography>
                        {healthCard.packageCoverages.map((pc, index) => (
                          <Fade key={index} in timeout={400 + index * 200}>
                            <Box
                              sx={{ display: "flex", alignItems: "center", mb: 1 }}
                            >
                              <Chip
                                size="small"
                                label={`Package ${pc.packageId}`}
                                color={pc.utilized ? "success" : "warning"}
                                icon={
                                  pc.utilized ? (
                                    <CheckCircleIcon />
                                  ) : (
                                    <CalendarIcon />
                                  )
                                }
                                sx={{ mr: 2, minWidth: 110 }}
                              />
                              <Typography variant="body2">
                                {pc.utilized ? "Utilized ✅" : "Pending ⏳"}
                              </Typography>
                            </Box>
                          </Fade>
                        ))}
                      </Box>
                    )}

                  {shouldShowTestCompletedButton() && (
                    <Zoom in timeout={800}>
                      <Button
                        variant="contained"
                        color="success"
                        size="medium"
                        startIcon={<CheckCircleIcon />}
                        onClick={handleTestCompleted}
                        disabled={updatingStatus}
                        sx={{
                          mt: 1,
                          borderRadius: 3,
                          "&:hover": {
                            transform: "translateY(-2px)",
                            boxShadow: "0 8px 25px rgba(76, 175, 80, 0.3)",
                          },
                          transition: "all 0.3s ease",
                        }}
                      >
                        {updatingStatus ? (
                          <>
                            <CircularProgress size={20} sx={{ mr: 1 }} />
                            Updating...
                          </>
                        ) : (
                          "Mark Test Completed"
                        )}
                      </Button>
                    </Zoom>
                  )}

                  {!shouldShowTestCompletedButton() &&
                    healthCard.packageCoverages && (
                      <Fade in timeout={1000}>
                        <Alert severity="success" sx={{ mt: 1, borderRadius: 2 }}>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            ✅ All package coverages utilized successfully
                          </Typography>
                        </Alert>
                      </Fade>
                    )}
                </Box>
              </Grow>
            )}
          </CardContent>
        </Card>
      </Fade>
    );
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e591d8ff 0%, #edc6e5ff 100%)",
        p: 3,
      }}
    >
      <Container maxWidth="xl">
        {/* Animated Header */}
        <Slide direction="down" in={pageLoaded} timeout={800}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              mb: 4,
              borderRadius: 4,
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Avatar sx={{ bgcolor: "#667eea", mr: 3, width: 64, height: 64 }}>
                <HospitalIcon sx={{ fontSize: 36 }} />
              </Avatar>
              <Box>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 700,
                    background:
                      "linear-gradient(45deg, #667eea 30%, #764ba2 90%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    mb: 1,
                  }}
                >
                  Patient Health Records
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Comprehensive health record management system
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Slide>

        {/* Search and Add Section */}
        <Fade in={pageLoaded} timeout={1000}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              mb: 3,
              borderRadius: 3,
              background: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(10px)",
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={3}
              alignItems="center"
            >
              <Box sx={{ position: "relative", minWidth: 300 }}>
                <TextField
                  label="Search by Appointment ID"
                  value={searchAppId}
                  onChange={handleSearch}
                  fullWidth
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: "0 8px 25px rgba(102, 126, 234, 0.15)",
                      },
                      "&.Mui-focused": {
                        transform: "translateY(-2px)",
                        boxShadow: "0 8px 25px rgba(102, 126, 234, 0.25)",
                      },
                    },
                  }}
                  InputProps={{
                    startAdornment: <SearchIcon sx={{ color: "text.secondary", mr: 1 }} />,
                  }}
                />
              </Box>

              <Zoom in={pageLoaded} timeout={1200}>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => handleOpenEditor(null)}
                  size="large"
                  sx={{
                    borderRadius: 3,
                    px: 4,
                    py: 1.5,
                    background: "linear-gradient(45deg, #667eea 30%, #764ba2 90%)",
                    "&:hover": {
                      transform: "translateY(-3px)",
                      boxShadow: "0 12px 30px rgba(102, 126, 234, 0.4)",
                      background: "linear-gradient(45deg, #5a6fd8 30%, #6a4190 90%)",
                    },
                    transition: "all 0.3s ease",
                  }}
                >
                  Add Health Record
                </Button>
              </Zoom>
            </Stack>
          </Paper>
        </Fade>

        {/* Loading State */}
        {loading && (
          <Fade in={loading}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                textAlign: "center",
                borderRadius: 3,
                background: "rgba(255,255,255,0.9)",
                backdropFilter: "blur(10px)",
              }}
            >
              <CircularProgress size={60} sx={{ mb: 2 }} />
              <Typography variant="h6">Loading health records...</Typography>
            </Paper>
          </Fade>
        )}

        {/* Error State */}
        {fetchError && (
          <Slide direction="left" in={!!fetchError}>
            <Alert
              severity="error"
              sx={{
                mb: 3,
                borderRadius: 3,
                "& .MuiAlert-icon": { fontSize: "2rem" },
              }}
            >
              <Typography variant="body1">{fetchError}</Typography>
            </Alert>
          </Slide>
        )}

        {/* Records Table */}
        <Grow in={pageLoaded && !loading} timeout={800}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: 3,
              background: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.3)",
              overflow: "hidden",
            }}
          >
            <Table>
              <TableHead>
                <TableRow
                  sx={{
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    "& .MuiTableCell-head": {
                      color: "white",
                      fontWeight: 700,
                      fontSize: "1rem",
                    },
                  }}
                >
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <AssignmentIcon sx={{ mr: 1 }} />
                      Appointment ID
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <PersonIcon sx={{ mr: 1 }} />
                      Employee ID
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <CalendarIcon sx={{ mr: 1 }} />
                      Test Date
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <ScienceIcon sx={{ mr: 1 }} />
                      Test Results
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <DescriptionIcon sx={{ mr: 1 }} />
                      Doctor Notes
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <FilePresentIcon sx={{ mr: 1 }} />
                      Documents
                    </Box>
                  </TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredRecords.length === 0 && !loading ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                      <Box sx={{ textAlign: "center" }}>
                        <Avatar
                          sx={{
                            bgcolor: "grey.300",
                            width: 80,
                            height: 80,
                            mx: "auto",
                            mb: 2,
                          }}
                        >
                          <AssignmentIcon sx={{ fontSize: 40 }} />
                        </Avatar>
                        <Typography variant="h6" color="text.secondary">
                          No health records found
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredRecords.map((rec, index) => (
                    <Grow key={rec.appointmentId} in timeout={300 + index * 100}>
                      <TableRow
                        onMouseEnter={() => setHoveredRow(index)}
                        onMouseLeave={() => setHoveredRow(null)}
                        sx={{
                          transition: "all 0.3s ease",
                          transform:
                            hoveredRow === index ? "scale(1.01)" : "scale(1)",
                          bgcolor: hoveredRow === index ? "action.hover" : "transparent",
                          "&:hover": {
                            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                          },
                        }}
                      >
                        <TableCell>
                          <Chip
                            label={rec.appointmentId}
                            color="primary"
                            variant="outlined"
                            sx={{ fontWeight: 600 }}
                          />
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Avatar
                              sx={{
                                bgcolor: "secondary.main",
                                mr: 2,
                                width: 32,
                                height: 32,
                              }}
                            >
                              <PersonIcon sx={{ fontSize: 18 }} />
                            </Avatar>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {rec.employeeId}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {rec.testDate
                              ? new Date(rec.testDate).toLocaleString()
                              : "-"}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          {rec.testResults && Object.keys(rec.testResults).length ? (
                            <Box>
                              {Object.entries(rec.testResults).map(([k, v], idx) => (
                                <Fade key={k} in timeout={300 + idx * 100}>
                                  <Chip
                                    size="small"
                                    label={`${k}: ${v}`}
                                    color="success"
                                    variant="outlined"
                                    sx={{ mb: 0.5, mr: 0.5, fontSize: "0.75rem" }}
                                  />
                                </Fade>
                              ))}
                            </Box>
                          ) : (
                            <Typography color="text.disabled">-</Typography>
                          )}
                        </TableCell>
                        <TableCell sx={{ maxWidth: 200 }}>
                          <Typography
                            variant="body2"
                            sx={{
                              whiteSpace: "pre-wrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              display: "-webkit-box",
                              WebkitLineClamp: 3,
                              WebkitBoxOrient: "vertical",
                            }}
                          >
                            {rec.doctorNotes || "-"}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              gap: 1,
                            }}
                          >
                            {renderDocuments(rec.documents)}
                            <Tooltip title="Add Document">
                              <Button
                                variant="outlined"
                                size="small"
                                component="label"
                                startIcon={<CloudUploadIcon />}
                                sx={{
                                  borderRadius: 2,
                                  "&:hover": {
                                    transform: "translateY(-2px)",
                                    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.2)",
                                  },
                                  transition: "all 0.3s ease",
                                }}
                              >
                                Add
                                <input
                                  type="file"
                                  multiple
                                  hidden
                                  onChange={(e) => handleAddDocumentExisting(rec, e)}
                                />
                              </Button>
                            </Tooltip>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Tooltip title="Edit Record">
                            <IconButton
                              color="primary"
                              size="medium"
                              onClick={() => handleOpenEditor(rec)}
                              sx={{
                                "&:hover": {
                                  transform: "scale(1.2)",
                                  bgcolor: "primary.light",
                                  color: "primary.contrastText",
                                },
                                transition: "all 0.3s ease",
                              }}
                            >
                              <EditIcon />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    </Grow>
                  ))
                )}
              </TableBody>
            </Table>
          </Paper>
        </Grow>

        {/* Editor Dialog */}
        <Dialog
          open={openEditor}
          onClose={() => setOpenEditor(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 4,
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)",
              backdropFilter: "blur(10px)",
            },
          }}
        >
          <DialogTitle
            sx={{
              background: "linear-gradient(135deg, #f4bfebff 0%, #c630c1ff 100%)",
              color: "white",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Avatar sx={{ bgcolor: "rgba(255,255,255,0.2)", mr: 2 }}>
              {isNew ? <AddIcon /> : <EditIcon />}
            </Avatar>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              {isNew ? "Create Health Record" : "Update Health Record"}
            </Typography>
          </DialogTitle>

          <DialogContent sx={{ p: 4 }}>
            <Stack gap={3} mt={1}>
              <Grow in={openEditor} timeout={300}>
                <TextField
                  required
                  label="Appointment ID"
                  name="appointmentId"
                  value={editorRecord?.appointmentId || ""}
                  onChange={handleEditorChange}
                  onBlur={isNew ? handleAppointmentIdBlur : undefined}
                  disabled={!isNew}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  helperText={
                    isNew && fetchingAppointment ? "Fetching appointment..." : appointmentFetchError
                  }
                  error={!!appointmentFetchError}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-1px)",
                      },
                    },
                  }}
                />
              </Grow>

              <Grow in={openEditor} timeout={400}>
                <TextField
                  required
                  label="Employee ID"
                  name="employeeId"
                  value={editorRecord?.employeeId || ""}
                  onChange={handleEditorChange}
                  disabled={isNew}
                  fullWidth
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-1px)",
                      },
                    },
                  }}
                />
              </Grow>

             

              <Grow in={openEditor} timeout={600}>
                <TextField
                  required
                  label="Package ID"
                  name="packageId"
                  value={editorRecord?.packageId || ""}
                  onChange={handleEditorChange}
                  disabled={isNew}
                  fullWidth
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-1px)",
                      },
                    },
                  }}
                />
              </Grow>

              <Grow in={openEditor} timeout={700}>
                <TextField
                  required
                  label="Test Date"
                  name="testDate"
                  type="datetime-local"
                  value={
                    editorRecord && editorRecord.testDate
                      ? editorRecord.testDate.slice(0, 16)
                      : ""
                  }
                  onChange={handleEditorChange}
                  disabled={isNew}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-1px)",
                      },
                    },
                  }}
                />
              </Grow>

              {renderHealthCardStatus()}

              <Grow in={openEditor} timeout={800}>
                <Card
                  sx={{
                    background:
                      "linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)",
                    borderRadius: 3,
                    border: "1px solid #9c27b0",
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                      <Avatar sx={{ bgcolor: "#9c27b0", mr: 2 }}>
                        <ScienceIcon />
                      </Avatar>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 600, color: "#7b1fa2" }}
                      >
                        Test Results
                      </Typography>
                    </Box>
                    <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                      <TextField
                        label="Blood Test"
                        name="bloodTest"
                        value={editorRecord?.testResults?.bloodTest || ""}
                        onChange={handleTestResultChange}
                        fullWidth
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: 2,
                            bgcolor: "rgba(255,255,255,0.8)",
                          },
                        }}
                      />
                      <TextField
                        label="ECG"
                        name="ecg"
                        value={editorRecord?.testResults?.ecg || ""}
                        onChange={handleTestResultChange}
                        fullWidth
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: 2,
                            bgcolor: "rgba(255,255,255,0.8)",
                          },
                        }}
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grow>

              <Grow in={openEditor} timeout={900}>
                <TextField
                  label="Doctor Notes"
                  name="doctorNotes"
                  value={editorRecord?.doctorNotes || ""}
                  onChange={handleEditorChange}
                  multiline
                  minRows={3}
                  maxRows={6}
                  fullWidth
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-1px)",
                      },
                    },
                  }}
                />
              </Grow>

              <Grow in={openEditor} timeout={1000}>
                <Card
                  sx={{
                    background:
                      "linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%)",
                    borderRadius: 3,
                    border: "1px solid #4caf50",
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                      <Avatar sx={{ bgcolor: "#4caf50", mr: 2 }}>
                        <FilePresentIcon />
                      </Avatar>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 600, color: "#388e3c" }}
                      >
                        Documents
                      </Typography>
                    </Box>
                    {editorRecord && renderDocuments(editorRecord.documents)}

                    <Button
                      variant="contained"
                      size="medium"
                      component="label"
                      startIcon={<CloudUploadIcon />}
                      sx={{
                        mt: 2,
                        borderRadius: 3,
                        background:
                          "linear-gradient(45deg, #4caf50 30%, #66bb6a 90%)",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          boxShadow: "0 8px 25px rgba(76, 175, 80, 0.3)",
                        },
                        transition: "all 0.3s ease",
                      }}
                    >
                      Upload Document(s)
                      <input type="file" multiple hidden onChange={handleDocumentUpload} />
                    </Button>
                  </CardContent>
                </Card>
              </Grow>

              {saveError && (
                <Slide direction="left" in={!!saveError}>
                  <Alert severity="error" sx={{ borderRadius: 2 }}>
                    {saveError}
                  </Alert>
                </Slide>
              )}
            </Stack>
          </DialogContent>

          <DialogActions sx={{ p: 3, gap: 2 }}>
            <Button
              onClick={() => setOpenEditor(false)}
              size="large"
              sx={{
                borderRadius: 2,
                px: 3,
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={isNew ? handleEditorSave : handleEditorUpdate}
              variant="contained"
              disabled={saving}
              size="large"
              sx={{
                borderRadius: 2,
                px: 4,
                background: "linear-gradient(45deg, #667eea 30%, #764ba2 90%)",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 25px rgba(102, 126, 234, 0.4)",
                },
                transition: "all 0.3s ease",
              }}
            >
              {saving ? (
                <>
                  <CircularProgress size={20} sx={{ mr: 1 }} />
                  Saving...
                </>
              ) : (
                "Save Record"
              )}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default PatientHealthRecords;
