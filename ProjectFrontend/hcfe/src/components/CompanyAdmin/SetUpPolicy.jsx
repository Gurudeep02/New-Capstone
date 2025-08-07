import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Card,
  CardContent,
  Grid,
  Alert,
  CircularProgress,
  Paper,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  Stack,
  InputAdornment,
  IconButton,
  Fade,
  Slide,
  Zoom,
  Collapse,
  Avatar,
  Badge,
  Tooltip,
  LinearProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import PolicyIcon from "@mui/icons-material/Policy";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import BusinessIcon from "@mui/icons-material/Business";
import WorkIcon from "@mui/icons-material/Work";
import EmailIcon from "@mui/icons-material/Email";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import AssignmentIcon from "@mui/icons-material/Assignment";
import InfoIcon from "@mui/icons-material/Info";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import FeaturedPlayListIcon from "@mui/icons-material/FeaturedPlayList";
import { USER_ENDPOINTS } from "../../mocks/API";

const PolicyAssignment = ({ employeeId, companyId, existingPolicies, onPolicyAssigned, mode = "assign" }) => {
  const [eligibility, setEligibility] = useState("");
  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [policies, setPolicies] = useState([]);
  const [selectedPolicyId, setSelectedPolicyId] = useState("");
  const [assignLoading, setAssignLoading] = useState(false);
  const [fetchPackagesLoading, setFetchPackagesLoading] = useState(false);
  const [error, setError] = useState("");

  // Pre-select existing policy if in update mode
  useEffect(() => {
    if (mode === "update" && existingPolicies && existingPolicies.length > 0) {
      const firstPolicy = existingPolicies[0];
      // You might want to set eligibility based on existing policy
      // This would require additional logic based on your data structure
    }
  }, [mode, existingPolicies]);

  useEffect(() => {
    if (!eligibility || !companyId) {
      setPackages([]);
      setSelectedPackage(null);
      setPolicies([]);
      setSelectedPolicyId("");
      return;
    }

    const fetchPackages = async () => {
      setFetchPackagesLoading(true);
      try {
        const resp = await axios.get(`${USER_ENDPOINTS.COMPANY}/${companyId}/packages`, {
          params: { eligibility },
        });
        setPackages(resp.data || []);
        setSelectedPackage(null);
        setPolicies([]);
        setSelectedPolicyId("");
      } catch (err) {
        console.error("Failed to fetch packages", err);
        setPackages([]);
      } finally {
        setFetchPackagesLoading(false);
      }
    };

    fetchPackages();
  }, [eligibility, companyId]);

  useEffect(() => {
    if (!selectedPackage?.packageId) {
      setPolicies([]);
      setSelectedPolicyId("");
      return;
    }

    const fetchPolicies = async () => {
      try {
        const resp = await axios.get(
          `${USER_ENDPOINTS.COMPANY}/getPolicyByPackageId/${selectedPackage.packageId}`
        );

        if (resp.data) {
          setPolicies(Array.isArray(resp.data) ? resp.data : [resp.data]);
        } else {
          setPolicies([]);
        }
        setSelectedPolicyId("");
      } catch (err) {
        console.error("Failed to fetch policies", err);
        setPolicies([]);
      }
    };

    fetchPolicies();
  }, [selectedPackage]);

  const handleAssignPolicy = async () => {
    if (!selectedPolicyId || !selectedPackage) {
      setError("Please select a package and a policy before proceeding.");
      return;
    }
    setError("");
    setAssignLoading(true);

    try {
      const policyEntry = {
        policyId: selectedPolicyId,
        packageId: selectedPackage.packageId,
        policyStartDate: new Date().toISOString(),
        policyEndDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString(),
      };

      console.log("Policy Entry being sent:", policyEntry);
      console.log("Employee ID:", employeeId);
      console.log("API Endpoint:", `${USER_ENDPOINTS.COMPANY}/addPolicyToEmployee/${employeeId}`);

      const resp = await axios.put(
        `${USER_ENDPOINTS.COMPANY}/addPolicyToEmployee/${employeeId}`,
        policyEntry,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      console.log("API Response:", resp.data);
      onPolicyAssigned(resp.data);
      alert(`Policy ${mode === "update" ? "updated" : "assigned"} successfully!`);
    } catch (err) {
      console.error("Failed to assign policy - Full error:", err);
      console.error("Error response:", err.response?.data);
      console.error("Error status:", err.response?.status);
      console.error("Error headers:", err.response?.headers);
      
      // More detailed error message
      let errorMessage = "Failed to assign policy. ";
      if (err.response?.status === 404) {
        errorMessage += "Employee not found or endpoint not available.";
      } else if (err.response?.status === 400) {
        errorMessage += "Invalid data sent to server.";
      } else if (err.response?.status === 500) {
        errorMessage += "Server error occurred.";
      } else if (err.response?.data?.message) {
        errorMessage += err.response.data.message;
      } else {
        errorMessage += "Please check console for details.";
      }
      
      setError(errorMessage);
      alert(errorMessage);
    } finally {
      setAssignLoading(false);
    }
  };

  return (
    <Stack spacing={4}>
      <Fade in timeout={600}>
        <FormControl fullWidth size="small">
          <InputLabel sx={{ fontWeight: 500 }}>Eligibility</InputLabel>
          <Select
            value={eligibility}
            label="Eligibility"
            onChange={(e) => setEligibility(e.target.value)}
            sx={{
              borderRadius: 3,
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: 'primary.200',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: 'primary.main',
              },
            }}
          >
            <MenuItem value="">
              <em>Select eligibility</em>
            </MenuItem>
            <MenuItem value="<2yrs">&lt;2yrs</MenuItem>
            <MenuItem value="2-4yrs">2-4yrs</MenuItem>
            <MenuItem value=">4yrs">&gt;4yrs</MenuItem>
          </Select>
        </FormControl>
      </Fade>

      {fetchPackagesLoading ? (
        <Fade in>
          <Box display="flex" flexDirection="column" alignItems="center" py={6}>
            <CircularProgress size={50} thickness={4} />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Loading packages...
            </Typography>
          </Box>
        </Fade>
      ) : (
        <Collapse in={packages.length > 0} timeout={800}>
          <Box>
            <Typography 
              variant="h6" 
              gutterBottom 
              sx={{ 
                fontWeight: 700, 
                color: 'primary.main',
                mb: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}
            >
              <AssignmentIcon />
              Available Packages
            </Typography>
            <Grid container spacing={3}>
              {packages.map((pkg, index) => (
                <Grid item xs={12} sm={6} key={pkg.packageId}>
                  <Zoom in timeout={400 + index * 100}>
                    <Card
                      sx={{
                        cursor: "pointer",
                        borderRadius: 4,
                        border: selectedPackage?.packageId === pkg.packageId ? 3 : 2,
                        borderColor: selectedPackage?.packageId === pkg.packageId ? "primary.main" : "grey.200",
                        backgroundColor: selectedPackage?.packageId === pkg.packageId ? "primary.50" : "white",
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        transform: selectedPackage?.packageId === pkg.packageId ? "scale(1.02)" : "scale(1)",
                        boxShadow: selectedPackage?.packageId === pkg.packageId ? 8 : 2,
                        "&:hover": {
                          borderColor: "primary.main",
                          transform: "translateY(-4px) scale(1.01)",
                          boxShadow: 12,
                        },
                      }}
                      onClick={() => setSelectedPackage(pkg)}
                    >
                      <CardContent sx={{ p: 3 }}>
                        <Box display="flex" alignItems="center" gap={2} mb={2}>
                          <Avatar 
                            sx={{ 
                              bgcolor: selectedPackage?.packageId === pkg.packageId ? 'primary.main' : 'primary.100',
                              width: 40,
                              height: 40
                            }}
                          >
                            <PolicyIcon />
                          </Avatar>
                          <Typography 
                            variant="h6" 
                            sx={{ 
                              fontWeight: 700, 
                              color: selectedPackage?.packageId === pkg.packageId ? 'primary.main' : 'text.primary'
                            }}
                          >
                            {pkg.packageName || pkg.name || pkg.packageId}
                          </Typography>
                        </Box>
                        <Typography 
                          variant="body2" 
                          color="text.secondary" 
                          sx={{ 
                            lineHeight: 1.6,
                            minHeight: 40,
                          }}
                        >
                          {pkg.description || "No description available"}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Zoom>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Collapse>
      )}

      <Collapse in={!!selectedPackage} timeout={600}>
        <Box>
          <Typography 
            variant="h6" 
            gutterBottom 
            sx={{ 
              fontWeight: 700, 
              color: 'primary.main',
              mb: 3,
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}
          >
            <PolicyIcon />
            Policies for {selectedPackage?.packageName || selectedPackage?.packageId}
          </Typography>
          {policies.length === 0 ? (
            <Fade in>
              <Alert 
                severity="info" 
                sx={{ 
                  borderRadius: 3,
                  '& .MuiAlert-icon': {
                    fontSize: '1.5rem'
                  }
                }}
              >
                No policies found for this package.
              </Alert>
            </Fade>
          ) : (
            <Fade in timeout={400}>
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 3, 
                  borderRadius: 4, 
                  border: 1, 
                  borderColor: 'grey.200',
                  bgcolor: 'grey.50'
                }}
              >
                <FormControl component="fieldset">
                  <RadioGroup
                    value={selectedPolicyId}
                    onChange={(e) => setSelectedPolicyId(e.target.value)}
                  >
                    {policies.map((pol, index) => {
                      const val = pol.policyId || pol.id || pol.name || "unknown";
                      return (
                        <Slide in timeout={300 + index * 100} direction="left" key={val}>
                          <FormControlLabel
                            value={val}
                            control={
                              <Radio 
                                sx={{
                                  '&.Mui-checked': {
                                    transform: 'scale(1.1)',
                                    transition: 'transform 0.2s ease'
                                  }
                                }}
                              />
                            }
                            label={
                              <Box sx={{ py: 1 }}>
                                <Typography variant="body1" fontWeight="600" sx={{ mb: 0.5 }}>
                                  {pol.policyName || pol.name || val}
                                </Typography>
                                {pol.description && (
                                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                                    {pol.description}
                                  </Typography>
                                )}
                              </Box>
                            }
                            sx={{
                              m: 0,
                              p: 2,
                              borderRadius: 3,
                              transition: 'all 0.2s ease',
                              '&:hover': {
                                bgcolor: 'primary.50',
                                transform: 'translateX(8px)'
                              }
                            }}
                          />
                        </Slide>
                      );
                    })}
                  </RadioGroup>
                </FormControl>
              </Paper>
            </Fade>
          )}
        </Box>
      </Collapse>

      <Collapse in={!!error} timeout={300}>
        <Alert 
          severity="error" 
          sx={{ 
            borderRadius: 3,
            '& .MuiAlert-icon': {
              fontSize: '1.5rem'
            }
          }}
        >
          {error}
        </Alert>
      </Collapse>

      <Fade in timeout={800}>
        <Button
          variant="contained"
          size="large"
          onClick={handleAssignPolicy}
          disabled={assignLoading || !selectedPolicyId}
          startIcon={
            assignLoading ? (
              <CircularProgress size={20} color="inherit" />
            ) : mode === "update" ? (
              <EditIcon />
            ) : (
              <AddIcon />
            )
          }
          sx={{
            py: 2,
            px: 4,
            borderRadius: 4,
            textTransform: "none",
            fontSize: "1.1rem",
            fontWeight: 700,
            boxShadow: 6,
            background: assignLoading 
              ? 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)'
              : 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            "&:hover": {
              transform: 'translateY(-2px)',
              boxShadow: 12,
            },
            "&:disabled": {
              background: 'grey.300',
              color: 'grey.600'
            }
          }}
        >
          {assignLoading 
            ? "Processing..." 
            : mode === "update" 
              ? "Update Policy" 
              : "Assign Policy"
          }
        </Button>
      </Fade>
    </Stack>
  );
};

// Package Details Dialog Component - Updated to remove pricing, features, and align properly
const PackageDetailsDialog = ({ open, onClose, packageData, loading, error }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      TransitionComponent={Fade}
      transitionDuration={400}
      PaperProps={{
        sx: { 
          borderRadius: 6,
          boxShadow: 24,
          overflow: 'visible'
        }
      }}
    >
      <DialogTitle 
        sx={{ 
          pb: 2,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          position: 'relative'
        }}
      >
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)' }}>
              <InfoIcon />
            </Avatar>
            <Typography variant="h5" fontWeight="700">
              Package Details
            </Typography>
          </Box>
          <IconButton 
            onClick={onClose} 
            sx={{ 
              color: 'white',
              '&:hover': {
                bgcolor: 'rgba(255,255,255,0.1)',
                transform: 'rotate(90deg)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers sx={{ px: 4, py: 4, bgcolor: 'grey.50' }}>
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" py={8}>
            <CircularProgress size={60} thickness={4} />
          </Box>
        ) : error ? (
          <Alert severity="error" sx={{ borderRadius: 3 }}>
            {error}
          </Alert>
        ) : packageData ? (
          <Fade in timeout={600}>
            <Box>
              {/* Package Header */}
              <Paper 
                elevation={4}
                sx={{ 
                  p: 4, 
                  mb: 4,
                  borderRadius: 4,
                  background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                  border: 1,
                  borderColor: 'primary.200'
                }}
              >
                <Box display="flex" alignItems="center" gap={3} mb={3}>
                  <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                    <LocalHospitalIcon sx={{ fontSize: 28 }} />
                  </Avatar>
                  <Box flex={1}>
                    <Typography variant="h4" fontWeight="700" color="primary.main" sx={{ mb: 1 }}>
                      {packageData.name || packageData.packageName || 'Package Name'}
                    </Typography>
                    <Chip
                      label={`ID: ${packageData.packageId}`}
                      color="primary"
                      variant="outlined"
                      size="medium"
                      sx={{ fontWeight: 600 }}
                    />
                  </Box>
                </Box>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7, fontSize: '1.1rem' }}>
                  {packageData.description || 'No description available'}
                </Typography>
              </Paper>

              <Grid container spacing={4}>
                {/* Tests Included */}
                {packageData.testsIncluded && packageData.testsIncluded.length > 0 && (
                  <Grid item xs={12}>
                    <Paper 
                      elevation={2}
                      sx={{ 
                        p: 4, 
                        borderRadius: 4,
                        border: 1,
                        borderColor: 'info.200'
                      }}
                    >
                      <Box display="flex" alignItems="center" gap={2} mb={3}>
                        <Avatar sx={{ bgcolor: 'info.main' }}>
                          <LocalHospitalIcon />
                        </Avatar>
                        <Typography variant="h6" fontWeight="700" color="info.main">
                          Tests Included ({packageData.testsIncluded.length})
                        </Typography>
                      </Box>
                      <Grid container spacing={2}>
                        {packageData.testsIncluded.map((test, index) => (
                          <Grid item xs={12} sm={6} md={4} key={index}>
                            <Zoom in timeout={300 + index * 100}>
                              <Paper
                                elevation={1}
                                sx={{
                                  p: 2,
                                  borderRadius: 3,
                                  border: 1,
                                  borderColor: 'success.200',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 1,
                                  transition: 'all 0.2s ease',
                                  '&:hover': {
                                    transform: 'translateY(-2px)',
                                    boxShadow: 4
                                  }
                                }}
                              >
                                <CheckCircleIcon color="success" sx={{ fontSize: 20 }} />
                                <Typography variant="body2" fontWeight="500" sx={{ flex: 1 }}>
                                  {test}
                                </Typography>
                              </Paper>
                            </Zoom>
                          </Grid>
                        ))}
                      </Grid>
                    </Paper>
                  </Grid>
                )}

                {/* Package Information */}
                <Grid item xs={12}>
                  <Paper 
                    elevation={2}
                    sx={{ 
                      p: 4, 
                      borderRadius: 4,
                      border: 1,
                      borderColor: 'grey.200'
                    }}
                  >
                    <Typography variant="h6" fontWeight="700" color="text.primary" sx={{ mb: 3 }}>
                      Package Information
                    </Typography>
                    <Grid container spacing={4}>
                      <Grid item xs={12} sm={6} md={4}>
                        <Box 
                          sx={{ 
                            p: 3, 
                            borderRadius: 3, 
                            border: 1, 
                            borderColor: 'primary.200',
                            textAlign: 'center',
                            height: '100%'
                          }}
                        >
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            Eligibility
                          </Typography>
                          <Chip
                            label={packageData.eligibility || 'Not specified'}
                            color="primary"
                            sx={{ fontWeight: 600 }}
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <Box 
                          sx={{ 
                            p: 3, 
                            borderRadius: 3, 
                            border: 1, 
                            borderColor: packageData.isActive ? 'success.200' : 'error.200',
                            textAlign: 'center',
                            height: '100%'
                          }}
                        >
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            Status
                          </Typography>
                          <Chip
                            label={packageData.isActive ? "Active" : "Inactive"}
                            color={packageData.isActive ? "success" : "error"}
                            sx={{ fontWeight: 600 }}
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <Box 
                          sx={{ 
                            p: 3, 
                            borderRadius: 3, 
                            border: 1, 
                            borderColor: 'grey.200',
                            textAlign: 'center',
                            height: '100%'
                          }}
                        >
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            Created Date
                          </Typography>
                          <Typography variant="body1" fontWeight="600">
                            {packageData.createdAt 
                              ? new Date(packageData.createdAt).toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'short',
                                  day: 'numeric'
                                })
                              : 'Not available'
                            }
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>
              </Grid>
            </Box>
          </Fade>
        ) : (
          <Alert severity="warning" sx={{ borderRadius: 3 }}>
            No package data available
          </Alert>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default function EmployeeManagement() {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [dialogMode, setDialogMode] = useState("assign");
  const [loading, setLoading] = useState(true);
  
  // Package Details Dialog State
  const [packageDialogOpen, setPackageDialogOpen] = useState(false);
  const [packageData, setPackageData] = useState(null);
  const [packageLoading, setPackageLoading] = useState(false);
  const [packageError, setPackageError] = useState("");

  useEffect(() => {
    fetchAllEmployees();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = employees.filter(emp => 
        emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredEmployees(filtered);
    } else {
      setFilteredEmployees(employees);
    }
  }, [searchTerm, employees]);

  const fetchAllEmployees = async () => {
    setLoading(true);
    try {
      const resp = await axios.get(`${USER_ENDPOINTS.EMPLOYEE}/getAllEmployees`);
      setEmployees(resp.data);
      setFilteredEmployees(resp.data);
    } catch (err) {
      console.error("Failed to load employees", err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (employee, mode) => {
    setSelectedEmployee(employee);
    setDialogMode(mode);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedEmployee(null);
  };

  const onPolicyAssigned = (updatedEmployee) => {
    setEmployees(prev =>
      prev.map(emp => (emp.id === updatedEmployee.id ? updatedEmployee : emp))
    );
    handleCloseDialog();
  };

  const searchEmployee = async () => {
    if (!searchTerm) return;
    
    try {
      const resp = await axios.get(`${USER_ENDPOINTS.EMPLOYEE}/getEmployeeById/${searchTerm}`);
      if (resp.data) {
        const exists = employees.find(emp => emp.id === resp.data.id);
        if (!exists) {
          setEmployees(prev => [resp.data, ...prev]);
        }
        setFilteredEmployees([resp.data]);
      }
    } catch (err) {
      alert("Employee not found");
      console.error(err);
    }
  };

  // Handle Policy Click to show package details
  const handlePolicyClick = async (employeeId, packageId) => {
    setPackageLoading(true);
    setPackageError("");
    setPackageData(null);
    setPackageDialogOpen(true);

    try {
      // First get employee details to ensure we have the latest data
      const empResp = await axios.get(`${USER_ENDPOINTS.EMPLOYEE}/getEmployeeById/${employeeId}`);
      console.log("Employee details:", empResp.data);

      if (empResp.data && packageId) {
        // Get package details using the packageId
        const pkgResp = await axios.get(`${USER_ENDPOINTS.INSURANCE}/getPackageById/${packageId}`);
        console.log("Package details:", pkgResp.data);
        setPackageData(pkgResp.data);
      } else {
        setPackageError("Package ID not found for this policy");
      }
    } catch (err) {
      console.error("Failed to fetch package details", err);
      setPackageError("Failed to load package details. Please try again.");
    } finally {
      setPackageLoading(false);
    }
  };

  const handleClosePackageDialog = () => {
    setPackageDialogOpen(false);
    setPackageData(null);
    setPackageError("");
  };

  if (loading) {
    return (
      <Fade in>
        <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" minHeight="70vh">
          <CircularProgress size={80} thickness={4} />
          <LinearProgress 
            sx={{ 
              width: 200, 
              mt: 3, 
              borderRadius: 2,
              height: 6
            }} 
          />
          <Typography variant="h6" color="text.secondary" sx={{ mt: 2, fontWeight: 500 }}>
            Loading employees...
          </Typography>
        </Box>
      </Fade>
    );
  }

  return (
    <Box sx={{ maxWidth: 1400, mx: "auto", p: 4 }}>
      {/* Header */}
      <Fade in timeout={600}>
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography 
            variant="h3" 
            gutterBottom 
            sx={{ 
              fontWeight: 800, 
              background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2
            }}
          >
            Employee Policy Management
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary" 
            sx={{ 
              fontWeight: 400,
              maxWidth: 600,
              mx: 'auto',
              lineHeight: 1.6
            }}
          >
            Efficiently manage and assign policies to employees based on their eligibility criteria
          </Typography>
        </Box>
      </Fade>

      {/* Search Bar */}
      <Slide in timeout={800} direction="down">
        <Card 
          elevation={8}
          sx={{ 
            mb: 6, 
            borderRadius: 6,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            overflow: 'visible'
          }}
        >
          <Box sx={{ p: 4 }}>
            <Typography 
              variant="h6" 
              sx={{ 
                color: 'white', 
                mb: 3, 
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}
            >
              <SearchIcon />
              Find Employee
            </Typography>
            <Box display="flex" gap={2} alignItems="center">
              <TextField
                fullWidth
                placeholder="Search by Employee ID, Name, or Email"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && searchEmployee()}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon sx={{ color: 'primary.main' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    backgroundColor: "white",
                    borderRadius: 4,
                    boxShadow: 4,
                    border: 'none',
                    "& fieldset": {
                      border: 'none'
                    }
                  },
                  "& .MuiInputBase-input": {
                    fontSize: '1.1rem',
                    py: 2
                  }
                }}
              />
              <Button
                variant="contained"
                onClick={searchEmployee}
                startIcon={<SearchIcon />}
                sx={{ 
                  px: 4, 
                  py: 2, 
                  borderRadius: 4, 
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: '1rem',
                  bgcolor: 'white',
                  color: 'primary.main',
                  boxShadow: 4,
                  "&:hover": {
                    bgcolor: 'grey.100',
                    transform: 'translateY(-2px)',
                    boxShadow: 8
                  }
                }}
              >
                Search
              </Button>
              {searchTerm && (
                <Fade in>
                  <Button
                    variant="outlined"
                    onClick={() => {
                      setSearchTerm("");
                      setFilteredEmployees(employees);
                    }}
                    sx={{ 
                      px: 4, 
                      py: 2, 
                      borderRadius: 4, 
                      textTransform: "none",
                      fontWeight: 600,
                      color: 'white',
                      borderColor: 'white',
                      "&:hover": {
                        bgcolor: 'rgba(255,255,255,0.1)',
                        borderColor: 'white'
                      }
                    }}
                  >
                    Clear
                  </Button>
                </Fade>
              )}
            </Box>
          </Box>
        </Card>
      </Slide>

      {/* Employee Table */}
      <Zoom in timeout={1000}>
        <Card elevation={12} sx={{ borderRadius: 6, overflow: 'hidden' }}>
          <Box 
            sx={{ 
              p: 4, 
              background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
              borderBottom: 1, 
              borderColor: "divider" 
            }}
          >
            <Typography 
              variant="h5" 
              sx={{ 
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 2
              }}
            >
              <Avatar sx={{ bgcolor: 'primary.main' }}>
                <PersonIcon />
              </Avatar>
              Employees ({filteredEmployees.length})
            </Typography>
          </Box>
          
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)' }}>
                  <TableCell sx={{ fontWeight: 700, color: 'white', fontSize: '1rem' }}>Employee</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: 'white', fontSize: '1rem' }}>Department</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: 'white', fontSize: '1rem' }}>Experience</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: 'white', fontSize: '1rem' }}>Policies</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: 'white', fontSize: '1rem' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredEmployees.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                      <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
                        <Avatar sx={{ bgcolor: 'grey.200', width: 80, height: 80 }}>
                          <PersonIcon sx={{ fontSize: 40, color: 'grey.500' }} />
                        </Avatar>
                        <Typography variant="h6" color="text.secondary" fontWeight={500}>
                          {searchTerm ? "No employees found matching your search" : "No employees found"}
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredEmployees.map((employee, index) => (
                    <Fade in timeout={300 + index * 100} key={employee.id}>
                      <TableRow 
                        hover 
                        sx={{ 
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            bgcolor: 'primary.50',
                            transform: 'scale(1.01)',
                            boxShadow: 4
                          }
                        }}
                      >
                        <TableCell>
                          <Box display="flex" alignItems="center" gap={2}>
                            <Avatar 
                              sx={{ 
                                bgcolor: employee.isEligible ? 'success.main' : 'error.main',
                                width: 48,
                                height: 48
                              }}
                            >
                              <PersonIcon />
                            </Avatar>
                            <Box>
                              <Typography variant="body1" fontWeight="600" sx={{ mb: 0.5 }}>
                                {employee.name}
                              </Typography>
                              <Box display="flex" alignItems="center" gap={1}>
                                <Chip
                                  label={employee.id}
                                  size="small"
                                  variant="outlined"
                                  sx={{ fontSize: '0.75rem' }}
                                />
                                <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                  <EmailIcon sx={{ fontSize: 12 }} />
                                  {employee.email}
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box display="flex" alignItems="center" gap={1}>
                            <BusinessIcon color="action" />
                            <Typography variant="body2" fontWeight={500}>
                              {employee.department}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box display="flex" alignItems="center" gap={1}>
                            <WorkIcon color="action" />
                            <Typography variant="body2" fontWeight={500}>
                              {employee.experience}
                            </Typography>
                          </Box>
                        </TableCell>
                       
                        <TableCell>
                          {employee.policies && employee.policies.length > 0 ? (
                            <Box>
                              <Badge 
                                badgeContent={employee.policies.length} 
                                color="primary"
                                sx={{ mb: 1 }}
                              >
                                <Chip
                                  label={`${employee.policies.length} ${employee.policies.length === 1 ? "Policy" : "Policies"}`}
                                  color="primary"
                                  variant="outlined"
                                  icon={<PolicyIcon />}
                                />
                              </Badge>
                              <Box sx={{ mt: 1 }}>
                                {employee.policies.slice(0, 2).map((policy, idx) => (
                                  <Tooltip key={idx} title="Click to view package details">
                                    <Chip 
                                      label={policy.policyId}
                                      size="small"
                                      variant="outlined"
                                      clickable
                                      onClick={() => handlePolicyClick(employee.id, policy.packageId)}
                                      sx={{ 
                                        mr: 0.5, 
                                        mb: 0.5, 
                                        fontSize: '0.7rem',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease',
                                        '&:hover': {
                                          bgcolor: 'primary.50',
                                          borderColor: 'primary.main',
                                          transform: 'scale(1.05)'
                                        }
                                      }}
                                    />
                                  </Tooltip>
                                ))}
                                {employee.policies.length > 2 && (
                                  <Chip 
                                    label={`+${employee.policies.length - 2} more`}
                                    size="small"
                                    color="primary"
                                    sx={{ fontSize: '0.7rem' }}
                                  />
                                )}
                              </Box>
                            </Box>
                          ) : (
                            <Chip
                              label="No policies"
                              variant="outlined"
                              sx={{ 
                                color: 'text.secondary',
                                borderColor: 'grey.300'
                              }}
                            />
                          )}
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1}>
                            {employee.policies && employee.policies.length > 0 ? (
                              <Tooltip title="Update existing policy">
                                <Button
                                  size="small"
                                  variant="outlined"
                                  startIcon={<EditIcon />}
                                  onClick={() => handleOpenDialog(employee, "update")}
                                  sx={{ 
                                    textTransform: "none", 
                                    borderRadius: 3,
                                    fontWeight: 600,
                                    px: 2,
                                    transition: 'all 0.3s ease',
                                    "&:hover": {
                                      transform: 'translateY(-2px)',
                                      boxShadow: 4
                                    }
                                  }}
                                >
                                  Update
                                </Button>
                              </Tooltip>
                            ) : (
                              <Tooltip title="Assign new policy">
                                <Button
                                  size="small"
                                  variant="contained"
                                  startIcon={<AddIcon />}
                                  onClick={() => handleOpenDialog(employee, "assign")}
                                  sx={{ 
                                    textTransform: "none", 
                                    borderRadius: 3,
                                    fontWeight: 600,
                                    px: 2,
                                    background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                                    transition: 'all 0.3s ease',
                                    "&:hover": {
                                      transform: 'translateY(-2px)',
                                      boxShadow: 6
                                    }
                                  }}
                                >
                                  Assign
                                </Button>
                              </Tooltip>
                            )}
                          </Stack>
                        </TableCell>
                      </TableRow>
                    </Fade>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      </Zoom>

      {/* Policy Assignment Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
        TransitionComponent={Fade}
        transitionDuration={400}
        PaperProps={{
          sx: { 
            borderRadius: 6,
            boxShadow: 24,
            overflow: 'visible'
          }
        }}
      >
        <DialogTitle 
          sx={{ 
            pb: 2,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            position: 'relative'
          }}
        >
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box display="flex" alignItems="center" gap={2}>
              <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)' }}>
                <PolicyIcon />
              </Avatar>
              <Typography variant="h5" fontWeight="700">
                {dialogMode === "update" ? "Update Policy" : "Assign Policy"}
              </Typography>
            </Box>
            <IconButton 
              onClick={handleCloseDialog} 
              sx={{ 
                color: 'white',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.1)',
                  transform: 'rotate(90deg)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent dividers sx={{ px: 4, py: 4, bgcolor: 'grey.50' }}>
          {selectedEmployee && (
            <>
              {/* Employee Info */}
              <Slide in timeout={600} direction="right">
                <Paper 
                  elevation={8}
                  sx={{ 
                    p: 4, 
                    mb: 4, 
                    borderRadius: 4,
                    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                    border: 1,
                    borderColor: 'primary.200'
                  }}
                >
                  <Typography 
                    variant="h6" 
                    fontWeight="700" 
                    gutterBottom 
                    sx={{ 
                      color: 'primary.main',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      mb: 3
                    }}
                  >
                    <PersonIcon />
                    Employee Information
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <Stack spacing={2}>
                        <Box display="flex" alignItems="center" gap={1}>
                          <PersonIcon color="action" />
                          <Typography variant="body2">
                            <strong>Name:</strong> {selectedEmployee.name}
                          </Typography>
                        </Box>
                        <Box display="flex" alignItems="center" gap={1}>
                          <Badge color="primary">
                            <Typography variant="body2">
                              <strong>ID:</strong> {selectedEmployee.id}
                            </Typography>
                          </Badge>
                        </Box>
                        <Box display="flex" alignItems="center" gap={1}>
                          <EmailIcon color="action" />
                          <Typography variant="body2">
                            <strong>Email:</strong> {selectedEmployee.email}
                          </Typography>
                        </Box>
                      </Stack>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Stack spacing={2}>
                        <Box display="flex" alignItems="center" gap={1}>
                          <BusinessIcon color="action" />
                          <Typography variant="body2">
                            <strong>Department:</strong> {selectedEmployee.department}
                          </Typography>
                        </Box>
                        <Box display="flex" alignItems="center" gap={1}>
                          <WorkIcon color="action" />
                          <Typography variant="body2">
                            <strong>Experience:</strong> {selectedEmployee.experience}
                          </Typography>
                        </Box>
                        <Box display="flex" alignItems="center" gap={1}>
                          <Typography variant="body2">
                            <strong>Eligible:</strong>
                          </Typography>
                          <Chip
                            label={selectedEmployee.isEligible ? "Yes" : "No"}
                            color={selectedEmployee.isEligible ? "success" : "error"}
                            size="small"
                            icon={selectedEmployee.isEligible ? <CheckCircleIcon /> : <CancelIcon />}
                            sx={{ fontWeight: 600 }}
                          />
                        </Box>
                      </Stack>
                    </Grid>
                  </Grid>

                  {/* Current Policies */}
                  {selectedEmployee.policies && selectedEmployee.policies.length > 0 && (
                    <Fade in timeout={800}>
                      <Box mt={4}>
                        <Typography 
                          variant="subtitle1" 
                          fontWeight="700" 
                          gutterBottom 
                          sx={{ 
                            color: 'primary.main',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            mb: 2
                          }}
                        >
                          <PolicyIcon />
                          Current Policies:
                        </Typography>
                        <Box display="flex" flexWrap="wrap" gap={1}>
                          {selectedEmployee.policies.map((policy, idx) => (
                            <Zoom in timeout={300 + idx * 100} key={idx}>
                              <Tooltip title="Click to view package details">
                                <Chip
                                  label={`${policy.policyId} - ${policy.packageId}`}
                                  variant="outlined"
                                  color="primary"
                                  clickable
                                  onClick={() => handlePolicyClick(selectedEmployee.id, policy.packageId)}
                                  sx={{ 
                                    fontWeight: 500,
                                    cursor: 'pointer',
                                    '&:hover': {
                                      transform: 'scale(1.05)',
                                      bgcolor: 'primary.50'
                                    },
                                    transition: 'transform 0.2s ease'
                                  }}
                                />
                              </Tooltip>
                            </Zoom>
                          ))}
                        </Box>
                      </Box>
                    </Fade>
                  )}
                </Paper>
              </Slide>

              {/* Policy Assignment Form */}
              <Slide in timeout={800} direction="left">
                <Paper 
                  elevation={4}
                  sx={{ 
                    p: 4, 
                    borderRadius: 4,
                    bgcolor: 'white',
                    border: 1,
                    borderColor: 'grey.200'
                  }}
                >
                  <Typography 
                    variant="h6" 
                    fontWeight="700" 
                    gutterBottom 
                    sx={{ 
                      color: 'primary.main',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      mb: 3
                    }}
                  >
                    <AssignmentIcon />
                    {dialogMode === "update" ? "Update Policy Assignment" : "New Policy Assignment"}
                  </Typography>
                  <PolicyAssignment
                    employeeId={selectedEmployee.id}
                    companyId={selectedEmployee.companyId}
                    existingPolicies={selectedEmployee.policies}
                    onPolicyAssigned={onPolicyAssigned}
                    mode={dialogMode}
                  />
                </Paper>
              </Slide>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Package Details Dialog */}
      <PackageDetailsDialog
        open={packageDialogOpen}
        onClose={handleClosePackageDialog}
        packageData={packageData}
        loading={packageLoading}
        error={packageError}
      />
    </Box>
  );
}