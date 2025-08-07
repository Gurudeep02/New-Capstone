// import React, { useEffect, useState } from "react";
// import axios from "axios";


// import {
//   Box,
//   Typography,
//   TextField,
//   Button,
//   Stack,
//   CircularProgress,
//   Alert,
//   List,
//   ListItem,
//   ListItemText,
//   Card,
//   CardContent,
//   Chip,
//   Paper,
//   IconButton,
// } from "@mui/material";
// import AttachmentIcon from "@mui/icons-material/AttachFile";
// import DownloadIcon from "@mui/icons-material/Download";
// import SearchIcon from "@mui/icons-material/Search";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import { USER_ENDPOINTS } from "../../mocks/API";

// const EmployeeHealthRecords = () => {
//   // Get employeeId from session storage using 'user' key
//   const userJSON = sessionStorage.getItem("user");
//   const user = userJSON ? JSON.parse(userJSON) : null;
//   const employeeId = user?.employeeId || user?.id || null;

//   const [records, setRecords] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [fetchError, setFetchError] = useState(null);
//   const [searchAppointmentId, setSearchAppointmentId] = useState("");

//   const fetchHealthRecords = async (opts = {}) => {
//     const { appointmentId } = opts;
//     if (!employeeId) {
//       setFetchError("Employee details not found in session.");
//       setRecords([]);
//       return;
//     }
//     setLoading(true);
//     setFetchError(null);
//     try {
//       let url;
//       if (appointmentId && appointmentId.trim()) {
//         url = `${USER_ENDPOINTS.EMPLOYEE}/getHealthRecordByAppointment/${appointmentId}`;
//       } else {
//         url = `${USER_ENDPOINTS.EMPLOYEE}/getHealthRecord/${employeeId}`;
//       }
//       const { data } = await axios.get(url);
//       if (data && Array.isArray(data)) {
//         setRecords(data);
//       } else if (data) {
//         setRecords([data]);
//       } else {
//         setRecords([]);
//         setFetchError("No health records found.");
//       }
//     } catch (err) {
//       setRecords([]);
//       if (err.response?.status === 404) {
//         setFetchError("No health records found.");
//       } else {
//         setFetchError("Failed to fetch health records. Please try again.");
//       }
//       console.error("Error fetching health records:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (employeeId) {
//       fetchHealthRecords({});
//     }
//     // eslint-disable-next-line
//   }, [employeeId]);

//   const handleSearch = () => {
//     if (!searchAppointmentId.trim()) {
//       fetchHealthRecords({});
//     } else {
//       fetchHealthRecords({ appointmentId: searchAppointmentId.trim() });
//     }
//   };

//   const handleSearchChange = (e) => {
//     setSearchAppointmentId(e.target.value);
//     if (e.target.value === "") {
//       fetchHealthRecords({});
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") {
//       handleSearch();
//     }
//   };

//   const handleDownload = (doc, e) => {
//     e.stopPropagation();
//     if (!doc.fileUrl) return;
//     try {
//       const link = document.createElement("a");
//       link.href = doc.fileUrl;
//       link.download = doc.fileName || "document";
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//     } catch (error) {
//       console.error("Error downloading file:", error);
//     }
//   };

//   const getFileExtension = (doc) => {
//     let name = (doc.fileName || doc.fileUrl || "").toLowerCase();
//     const idx = name.lastIndexOf(".");
//     return idx !== -1 ? name.substring(idx + 1) : "";
//   };

//   // New handleView logic inspired by your ClaimDocuments example:
//   const handleView = (doc, e) => {
//     e.stopPropagation();
//     if (!doc.fileUrl) {
//       alert("File URL not found.");
//       return;
//     }

//     // For certain file types, render inline with iframe in new popup window
//     const ext = getFileExtension(doc);
//     const displayableExts = ["pdf", "jpg", "jpeg", "png", "gif", "bmp", "webp"];

//     if (displayableExts.includes(ext)) {
//       const fileUrl = doc.fileUrl;
//       // Open a new popup window
//       const newWindow = window.open();
//       if (newWindow) {
//         // Compose minimal HTML with iframe or image as per file type
//         let htmlContent = `
//           <!DOCTYPE html>
//           <html>
//             <head>
//               <title>${doc.fileName || "Document Preview"}</title>
//               <style>
//                 html, body {
//                   margin: 0; padding: 0; height: 100%; background: #f0f0f0; overflow: hidden;
//                   display: flex; flex-direction: column; align-items: center; justify-content: center;
//                   font-family: Arial, sans-serif;
//                 }
//                 header {
//                   padding: 10px;
//                   background: #1976d2;
//                   color: white;
//                   width: 100%;
//                   text-align: left;
//                   box-sizing: border-box;
//                 }
//                 header a {
//                   color: #fff;
//                   text-decoration: none;
//                   font-weight: bold;
//                   cursor: pointer;
//                 }
//                 iframe, img {
//                   flex-grow: 1;
//                   width: 90vw;
//                   max-height: 80vh;
//                   border: none;
//                   margin-top: 10px;
//                   box-shadow: 0 0 10px rgba(0,0,0,0.3);
//                 }
//               </style>
//             </head>
//             <body>
//               <header><a href="#" onclick="window.close(); return false;">&#8592; Back</a></header>`;

//         if (ext === "pdf") {
//           htmlContent += `<iframe src="${fileUrl}" allowfullscreen></iframe>`;
//         } else {
//           // For images show img tag instead of iframe
//           htmlContent += `<img src="${fileUrl}" alt="${doc.fileName || "Image"}" />`;
//         }

//         htmlContent += `
//             </body>
//           </html>`;

//         newWindow.document.write(htmlContent);
//         newWindow.document.close();
//       } else {
//         alert("Popup blocked. Please allow popups for this site.");
//       }
//     } else {
//       // For unsupported file types prompt download
//       if (window.confirm("This file type cannot be viewed directly. Download instead?")) {
//         handleDownload(doc, e);
//       }
//     }
//   };

  
//   const renderDocuments = (docs) => {
//     if (!docs || docs.length === 0) {
//       return (
//         <Typography color="text.disabled" variant="body2">
//           No documents available
//         </Typography>
//       );
//     }
//     return (
//       <List dense sx={{ py: 0 }}>
//         {docs.map((doc, idx) => (
//           <ListItem
//             key={`${doc.fileName}_${idx}`}
//             sx={{
//               display: "flex",
//               alignItems: "center",
//               py: 0.5,
//               px: 0,
//             }}
//           >
//             <AttachmentIcon sx={{ fontSize: 16, mr: 1, color: "text.secondary" }} />
//             <ListItemText
//               primary={
//                 <Typography
//                   variant="body2"
//                   onClick={(e) => handleView(doc, e)}
//                   sx={{
//                     cursor: "pointer",
//                     textDecoration: "underline",
//                     color: "primary.main",
//                     "&:hover": {
//                       color: "primary.dark",
//                     },
//                   }}
//                   title="Click to view document"
//                 >
//                   {doc.fileName}
//                 </Typography>
//               }
//               secondary={
//                 doc.uploadedAt ? (
//                   <Typography variant="caption" color="text.secondary">
//                     {new Date(doc.uploadedAt).toLocaleDateString()}
//                   </Typography>
//                 ) : null
//               }
//             />
//             <IconButton
//               size="small"
//               onClick={(e) => handleDownload(doc, e)}
//               title="Download document"
//               sx={{ ml: 1 }}
//             >
//               <DownloadIcon fontSize="small" />
//             </IconButton>
//           </ListItem>
//         ))}
//       </List>
//     );
//   };

//   const formatTestResults = (testResults) => {
//     if (!testResults || typeof testResults !== "object" || Object.keys(testResults).length === 0) {
//       return (
//         <Typography variant="body2" color="text.disabled">
//           No test results
//         </Typography>
//       );
//     }
//     return (
//       <Box>
//         {Object.entries(testResults).map(([key, value]) => (
//           <Chip
//             key={key}
//             label={`${key}: ${value}`}
//             size="small"
//             variant="outlined"
//             sx={{ mr: 0.5, mb: 0.5 }}
//           />
//         ))}
//       </Box>
//     );
//   };

//   return (
//     <Box sx={{ p: 3 }}>
//       <Typography variant="h4" gutterBottom>
//         Health Records
//       </Typography>

//       <Paper sx={{ p: 2, mb: 3 }}>
//         <Stack direction="row" spacing={2} alignItems="center">
//           <TextField
//             label="Appointment ID"
//             value={searchAppointmentId}
//             onChange={handleSearchChange}
//             onKeyPress={handleKeyPress}
//             placeholder="Enter Appointment ID"
//             size="medium"
//             sx={{ minWidth: 240 }}
//           />
//           <Button
//             variant="contained"
//             startIcon={<SearchIcon />}
//             onClick={handleSearch}
//             disabled={loading}
//           >
//             Search Records
//           </Button>
//         </Stack>
//       </Paper>

//       {loading && (
//         <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
//           <CircularProgress />
//           <Typography sx={{ ml: 2 }}>Loading health records...</Typography>
//         </Box>
//       )}

//       {fetchError && (
//         <Alert severity="error" sx={{ mb: 3 }}>
//           {fetchError}
//         </Alert>
//       )}

//       {!loading && records.length > 0 && (
//         <Box>
//           <Typography variant="h6" gutterBottom>
//             {searchAppointmentId
//               ? `Health Records for Appointment: ${searchAppointmentId}`
//               : `All Health Records for You`}
//           </Typography>

//           {records.map((record, index) => (
//             <Card key={`${record.appointmentId || index}`} sx={{ mb: 2 }}>
//               <CardContent>
//                 <Stack spacing={2}>
//                   {/* Basic Information */}
//                   <Box>
//                     <Typography variant="h6" gutterBottom>
//                       Record #{index + 1}
//                     </Typography>
//                     <Stack direction="row" spacing={4} flexWrap="wrap">
//                       {record.appointmentId && (
//                         <Box>
//                           <Typography variant="caption" color="text.secondary">
//                             Appointment ID
//                           </Typography>
//                           <Typography variant="body2">{record.appointmentId}</Typography>
//                         </Box>
//                       )}
//                       {record.healthCardId && (
//                         <Box>
//                           <Typography variant="caption" color="text.secondary">
//                             Health Card ID
//                           </Typography>
//                           <Typography variant="body2">{record.healthCardId}</Typography>
//                         </Box>
//                       )}
//                       {record.testDate && (
//                         <Box>
//                           <Typography variant="caption" color="text.secondary">
//                             Test Date
//                           </Typography>
//                           <Typography variant="body2">
//                             {new Date(record.testDate).toLocaleString()}
//                           </Typography>
//                         </Box>
//                       )}
//                       {record.packageId && (
//                         <Box>
//                           <Typography variant="caption" color="text.secondary">
//                             Package ID
//                           </Typography>
//                           <Typography variant="body2">{record.packageId}</Typography>
//                         </Box>
//                       )}
//                     </Stack>
//                   </Box>

//                   {/* Test Results */}
//                   <Box>
//                     <Typography variant="subtitle2" gutterBottom>
//                       Test Results
//                     </Typography>
//                     {formatTestResults(record.testResults)}
//                   </Box>

//                   {/* Doctor Notes */}
//                   {record.doctorNotes && (
//                     <Box>
//                       <Typography variant="subtitle2" gutterBottom>
//                         Doctor Notes
//                       </Typography>
//                       <Paper sx={{ p: 2, backgroundColor: "grey.50" }}>
//                         <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
//                           {record.doctorNotes}
//                         </Typography>
//                       </Paper>
//                     </Box>
//                   )}

//                   {/* Documents */}
//                   <Box>
//                     <Typography variant="subtitle2" gutterBottom>
//                       Documents
//                     </Typography>
//                     <Paper sx={{ p: 2, backgroundColor: "grey.50" }}>
//                       {renderDocuments(record.documents)}
//                     </Paper>
//                   </Box>
//                 </Stack>
//               </CardContent>
//             </Card>
//           ))}
//         </Box>
//       )}

//       {!loading && !fetchError && records.length === 0 && (
//         <Box sx={{ textAlign: "center", py: 4 }}>
//           <Typography variant="h6" color="text.secondary" gutterBottom>
//             No Health Records Found
//           </Typography>
//           <Typography color="text.secondary">
//             {searchAppointmentId
//               ? `No health records were found for Appointment ID: ${searchAppointmentId}`
//               : "No health records were found for you."}
//           </Typography>
//         </Box>
//       )}
//     </Box>
//   );
// };

// export default EmployeeHealthRecords;
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  CircularProgress,
  Alert,
  List,
  ListItem,
  ListItemText,
  Card,
  CardContent,
  Chip,
  Paper,
  IconButton,
  Fade,
  Slide,
  Zoom,
  Collapse,
  Container,
  Divider,
  useTheme,
  alpha,
  Skeleton,
} from "@mui/material";
import {
  AttachFile as AttachmentIcon,
  Download as DownloadIcon,
  Search as SearchIcon,
  Visibility as VisibilityIcon,
  HealthAndSafety as HealthIcon,
  Assignment as RecordIcon,
  DateRange as DateIcon,
  LocalHospital as HospitalIcon,
  Description as DocumentIcon,
  Psychology as DoctorIcon,
  Science as TestIcon,
} from "@mui/icons-material";
import { USER_ENDPOINTS } from "../../mocks/API";

const EmployeeHealthRecords = () => {
  const theme = useTheme();

  // Get employeeId
  const userJSON = sessionStorage.getItem("user");
  const user = userJSON ? JSON.parse(userJSON) : null;
  const employeeId = user?.employeeId || user?.id || null;

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const [searchAppointmentId, setSearchAppointmentId] = useState("");
  const [expandedCards, setExpandedCards] = useState({});

  const fetchHealthRecords = async (opts = {}) => {
    const { appointmentId } = opts;
    if (!employeeId) {
      setFetchError("Employee details not found in session.");
      setRecords([]);
      return;
    }
    setLoading(true);
    setFetchError(null);
    try {
      let url;
      if (appointmentId && appointmentId.trim()) {
        url = `${USER_ENDPOINTS.EMPLOYEE}/getHealthRecordByAppointment/${appointmentId}`;
      } else {
        url = `${USER_ENDPOINTS.EMPLOYEE}/getHealthRecord/${employeeId}`;
      }
      const { data } = await axios.get(url);
      if (data && Array.isArray(data)) {
        setRecords(data);
      } else if (data) {
        setRecords([data]);
      } else {
        setRecords([]);
        setFetchError("No health records found.");
      }
    } catch (err) {
      setRecords([]);
      
      console.error("Error fetching health records:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (employeeId) {
      fetchHealthRecords({});
    }
    // eslint-disable-next-line
  }, [employeeId]);

  const handleSearch = () => {
    if (!searchAppointmentId.trim()) {
      fetchHealthRecords({});
    } else {
      fetchHealthRecords({ appointmentId: searchAppointmentId.trim() });
    }
  };

  const handleSearchChange = (e) => {
    setSearchAppointmentId(e.target.value);
    if (e.target.value === "") {
      fetchHealthRecords({});
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleDownload = (doc, e) => {
    e.stopPropagation();
    if (!doc.fileUrl) return;
    try {
      const link = document.createElement("a");
      link.href = doc.fileUrl;
      link.download = doc.fileName || "document";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };

  const getFileExtension = (doc) => {
    let name = (doc.fileName || doc.fileUrl || "").toLowerCase();
    const idx = name.lastIndexOf(".");
    return idx !== -1 ? name.substring(idx + 1) : "";
  };

  // Inline viewer: opens PDF/image in pretty popout
  const handleView = (doc, e) => {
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
        handleDownload(doc, e);
      }
    }
  };

  const toggleCardExpansion = (index) => {
    setExpandedCards((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // ---- Document renderer ----
  const renderDocuments = (docs) => {
    if (!docs || docs.length === 0) {
      return (
        <Box
          sx={{
            textAlign: "center",
            py: 3,
            color: "text.secondary",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 1,
          }}
        >
          <DocumentIcon sx={{ fontSize: 40, opacity: 0.3 }} />
          <Typography variant="body2">No documents available</Typography>
        </Box>
      );
    }

    return (
      <List dense sx={{ py: 1 }}>
        {docs.map((doc, idx) => (
          <Zoom in key={`${doc.fileName}_${idx}`} style={{ transitionDelay: `${idx * 100}ms` }}>
            <ListItem
              sx={{
                display: "flex",
                alignItems: "center",
                py: 1,
                px: 2,
                mb: 1,
                borderRadius: 2,
                backgroundColor: alpha(theme.palette.primary.main, 0.04),
                border: `1px solid ${alpha(theme.palette.primary.main, 0.12)}`,
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: alpha(theme.palette.primary.main, 0.08),
                  transform: "translateX(4px)",
                  boxShadow: theme.shadows[2],
                },
              }}
            >
              <AttachmentIcon
                sx={{
                  fontSize: 20,
                  mr: 2,
                  color: "primary.main",
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "rotate(10deg)" },
                }}
              />
              <ListItemText
                primary={
                  <Typography
                    variant="body2"
                    onClick={(e) => handleView(doc, e)}
                    sx={{
                      cursor: "pointer",
                      textDecoration: "underline",
                      color: "primary.main",
                      fontWeight: 500,
                      transition: "color 0.3s ease",
                      "&:hover": {
                        color: "primary.dark",
                      },
                    }}
                  >
                    {doc.fileName}
                  </Typography>
                }
                secondary={
                  doc.uploadedAt ? (
                    <Typography variant="caption" color="text.secondary">
                      <DateIcon sx={{ fontSize: 12, mr: 0.5, verticalAlign: "middle" }} />
                      {new Date(doc.uploadedAt).toLocaleDateString()}
                    </Typography>
                  ) : null
                }
              />
              <IconButton
                size="small"
                onClick={(e) => handleDownload(doc, e)}
                title="Download document"
                sx={{
                  ml: 1,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "primary.main",
                    color: "white",
                    transform: "scale(1.1)",
                  },
                }}
              >
                <DownloadIcon fontSize="small" />
              </IconButton>
            </ListItem>
          </Zoom>
        ))}
      </List>
    );
  };

  // ---- Test Results renderer ----
  const formatTestResults = (testResults) => {
    if (!testResults || typeof testResults !== "object" || Object.keys(testResults).length === 0) {
      return (
        <Box
          sx={{
            textAlign: "center",
            py: 3,
            color: "text.secondary",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 1,
          }}
        >
          <TestIcon sx={{ fontSize: 40, opacity: 0.3 }} />
          <Typography variant="body2">No test results available</Typography>
        </Box>
      );
    }

    return (
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
        {Object.entries(testResults).map(([key, value], index) => (
          <Zoom in key={key} style={{ transitionDelay: `${index * 100}ms` }}>
            <Chip
              icon={<TestIcon sx={{ fontSize: 16 }} />}
              label={`${key}: ${value}`}
              size="medium"
              variant="outlined"
              sx={{
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "primary.main",
                  color: "white",
                  transform: "translateY(-2px)",
                  boxShadow: theme.shadows[4],
                },
              }}
            />
          </Zoom>
        ))}
      </Box>
    );
  };

  // ---- Skeleton while loading ----
  const LoadingSkeleton = () => (
    <Box>
      {[1, 2, 3].map((item) => (
        <Card key={item} sx={{ mb: 2 }}>
          <CardContent>
            <Skeleton variant="text" width="40%" height={32} sx={{ mb: 2 }} />
            <Stack direction="row" spacing={4} sx={{ mb: 3 }}>
              <Skeleton variant="text" width={120} height={20} />
              <Skeleton variant="text" width={120} height={20} />
              <Skeleton variant="text" width={120} height={20} />
            </Stack>
            <Skeleton variant="rectangular" height={60} sx={{ mb: 2 }} />
            <Skeleton variant="rectangular" height={100} />
          </CardContent>
        </Card>
      ))}
    </Box>
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <Fade in timeout={800}>
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <HealthIcon
              sx={{
                fontSize: 60,
                color: "primary.main",
                mb: 2,
                animation: "pulse 2s infinite",
              }}
            />
            <Typography
              variant="h3"
              gutterBottom
              sx={{
                fontWeight: "bold",
                background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                mb: 1,
              }}
            >
              Health Records
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Manage and view your medical history
            </Typography>
          </Box>
        </Fade>

        <Slide in direction="up" timeout={600}>
          <Paper
            elevation={8}
            sx={{
              p: 3,
              mb: 4,
              borderRadius: 3,
              background: `linear-gradient(135deg, ${alpha("#fff", 0.9)}, ${alpha("#fff", 0.7)})`,
              backdropFilter: "blur(10px)",
              border: `1px solid ${alpha("#fff", 0.2)}`,
            }}
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <TextField
                label="Search by Appointment ID"
                value={searchAppointmentId}
                onChange={handleSearchChange}
                onKeyPress={handleKeyPress}
                placeholder="Enter Appointment ID"
                size="medium"
                fullWidth
                sx={{
                  maxWidth: 400,
                  "& .MuiOutlinedInput-root": {
                    transition: "all 0.3s ease",
                    "&:hover": {
                      boxShadow: theme.shadows[4],
                    },
                    "&.Mui-focused": {
                      boxShadow: theme.shadows[8],
                    },
                  },
                }}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ mr: 1, color: "text.secondary" }} />,
                }}
              />
              <Button
                variant="contained"
                onClick={handleSearch}
                disabled={loading}
                size="large"
                sx={{
                  minWidth: 140,
                  height: 56,
                  borderRadius: 2,
                  boxShadow: theme.shadows[4],
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: theme.shadows[8],
                  },
                }}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : "Search"}
              </Button>
            </Stack>
          </Paper>
        </Slide>

        {/* Skeleton loading */}
        {loading && <LoadingSkeleton />}

        {/* Error or No Records - BEAUTIFUL UI */}
        {(!loading && (fetchError || records.length === 0)) && (
          <Fade in timeout={800}>
            <Box
              sx={{
                textAlign: "center",
                py: 7,
                px: 3,
                border: `2px dashed ${theme.palette.warning.light || "#EAB308"}`,
                borderRadius: 3,
                background: `linear-gradient(135deg, #fff9db 0%, #FFF7CF 80%)`,
                maxWidth: 500,
                mx: "auto",
                boxShadow: 3,
                mt: 7,
                mb: 6,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <HealthIcon sx={{ fontSize: 56, color: "warning.main", mb: 1 }} />
              <Typography variant="h5" sx={{ color: "text.secondary", fontWeight: 700, mb: 1 }}>
                No Available Health Records
              </Typography>
              {fetchError ? (
                <Alert severity="warning" variant="outlined" sx={{ mt: 1, maxWidth: 360, mx: "auto" }}>
                  {fetchError}
                </Alert>
              ) : (
                <Typography color="text.secondary" variant="body1">
                  There are currently no health records to display for you.
                  <br />
                  Please check back later after your next medical appointment.
                </Typography>
              )}
            </Box>
          </Fade>
        )}

        {/* Records */}
        {!loading && records.length > 0 && (
          <Fade in timeout={1000}>
            <Box>
              <Typography
                variant="h5"
                gutterBottom
                sx={{
                  mb: 3,
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                <RecordIcon color="primary" />
                {searchAppointmentId
                  ? `Health Records for Appointment: ${searchAppointmentId}`
                  : `Your Health Records (${records.length})`}
              </Typography>

              {records.map((record, index) => (
                <Slide
                  in
                  key={`${record.appointmentId || index}`}
                  direction="up"
                  timeout={600}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <Card
                    sx={{
                      mb: 3,
                      borderRadius: 3,
                      overflow: "visible",
                      boxShadow: theme.shadows[8],
                      transition: "all 0.3s ease",
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: theme.shadows[12],
                      },
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      <Stack spacing={3}>
                        {/* Header */}
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            pb: 2,
                            borderBottom: `2px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                          }}
                        >
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: "bold",
                              color: "primary.main",
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                            }}
                          >
                            <HospitalIcon />
                            Medical Record #{index + 1}
                          </Typography>
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={() => toggleCardExpansion(index)}
                            sx={{ borderRadius: 2 }}
                          >
                            {expandedCards[index] ? "Show Less" : "Show More"}
                          </Button>
                        </Box>

                        {/* Basic Info */}
                        <Box
                          sx={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                            gap: 3,
                          }}
                        >
                          {record.appointmentId && (
                            <Paper elevation={2} sx={{ p: 2, borderRadius: 2, textAlign: "center" }}>
                              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                Appointment ID
                              </Typography>
                              <Typography variant="h6" color="primary.main" sx={{ fontWeight: "bold" }}>
                                {record.appointmentId}
                              </Typography>
                            </Paper>
                          )}
                          {record.healthCardId && (
                            <Paper elevation={2} sx={{ p: 2, borderRadius: 2, textAlign: "center" }}>
                              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                Health Card ID
                              </Typography>
                              <Typography variant="h6" color="secondary.main" sx={{ fontWeight: "bold" }}>
                                {record.healthCardId}
                              </Typography>
                            </Paper>
                          )}
                          {record.testDate && (
                            <Paper elevation={2} sx={{ p: 2, borderRadius: 2, textAlign: "center" }}>
                              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                Test Date
                              </Typography>
                              <Typography
                                variant="h6"
                                sx={{
                                  fontWeight: "bold",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  gap: 1,
                                }}
                              >
                                <DateIcon color="action" />
                                {new Date(record.testDate).toLocaleDateString()}
                              </Typography>
                            </Paper>
                          )}
                          {record.packageId && (
                            <Paper elevation={2} sx={{ p: 2, borderRadius: 2, textAlign: "center" }}>
                              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                Package ID
                              </Typography>
                              <Typography variant="h6" color="success.main" sx={{ fontWeight: "bold" }}>
                                {record.packageId}
                              </Typography>
                            </Paper>
                          )}
                        </Box>

                        <Collapse in={expandedCards[index]} timeout={500}>
                          <Stack spacing={3} sx={{ mt: 2 }}>
                            {/* Test Results */}
                            <Paper
                              elevation={3}
                              sx={{
                                p: 3,
                                borderRadius: 2,
                                background: `linear-gradient(135deg, ${alpha(theme.palette.info.main, 0.05)}, ${alpha(theme.palette.info.main, 0.02)})`,
                              }}
                            >
                              <Typography
                                variant="h6"
                                gutterBottom
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1,
                                  color: "info.main",
                                  fontWeight: "bold",
                                }}
                              >
                                <TestIcon />
                                Test Results
                              </Typography>
                              <Divider sx={{ mb: 2 }} />
                              {formatTestResults(record.testResults)}
                            </Paper>

                            {/* Doctor Notes */}
                            {record.doctorNotes && (
                              <Paper
                                elevation={3}
                                sx={{
                                  p: 3,
                                  borderRadius: 2,
                                  background: `linear-gradient(135deg, ${alpha(
                                    theme.palette.warning.main,
                                    0.05
                                  )}, ${alpha(theme.palette.warning.main, 0.02)})`,
                                }}
                              >
                                <Typography
                                  variant="h6"
                                  gutterBottom
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    color: "warning.main",
                                    fontWeight: "bold",
                                  }}
                                >
                                  <DoctorIcon />
                                  Doctor's Notes
                                </Typography>
                                <Divider sx={{ mb: 2 }} />
                                <Paper
                                  sx={{
                                    p: 3,
                                    backgroundColor: alpha("#fff", 0.7),
                                    border: `1px solid ${alpha(theme.palette.warning.main, 0.2)}`,
                                    borderRadius: 2,
                                  }}
                                >
                                  <Typography
                                    variant="body1"
                                    sx={{
                                      whiteSpace: "pre-wrap",
                                      lineHeight: 1.6,
                                      fontStyle: "italic",
                                    }}
                                  >
                                    "{record.doctorNotes}"
                                  </Typography>
                                </Paper>
                              </Paper>
                            )}

                            {/* Documents */}
                            <Paper
                              elevation={3}
                              sx={{
                                p: 3,
                                borderRadius: 2,
                                background: `linear-gradient(135deg, ${alpha(
                                  theme.palette.success.main,
                                  0.05
                                )}, ${alpha(theme.palette.success.main, 0.02)})`,
                              }}
                            >
                              <Typography
                                variant="h6"
                                gutterBottom
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1,
                                  color: "success.main",
                                  fontWeight: "bold",
                                }}
                              >
                                <DocumentIcon />
                                Medical Documents
                              </Typography>
                              <Divider sx={{ mb: 2 }} />
                              {renderDocuments(record.documents)}
                            </Paper>
                          </Stack>
                        </Collapse>
                      </Stack>
                    </CardContent>
                  </Card>
                </Slide>
              ))}
            </Box>
          </Fade>
        )}
      </Container>

      {/* Add keyframe animations */}
      <style>
        {`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        `}
      </style>
    </Box>
  );
};

export default EmployeeHealthRecords;
