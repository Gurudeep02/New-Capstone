import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Alert,
  Divider,
  Paper,
  Stack,
  Chip,
  Avatar,
  Container,
  Fab,
  Fade,
  Slide,
  IconButton,
  Tooltip,
  Badge,
  AppBar,
  Toolbar,
  Tab,
  Tabs,
  CardHeader,
  LinearProgress,
} from "@mui/material";
import {
  Search as SearchIcon,
  Add as AddIcon,
  Business as BusinessIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  CalendarToday as CalendarIcon,
  Policy as PolicyIcon,
  Close as CloseIcon,
  CheckCircle as CheckCircleIcon,
  RadioButtonUnchecked as RadioButtonUncheckedIcon,
  Delete as DeleteIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
} from "@mui/icons-material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { USER_ENDPOINTS } from "../../mocks/API";

const toDateInputValue = (date) => {
  if (!date) return "";
  const dt = new Date(date);
  if (isNaN(dt)) return "";
  return dt.toISOString().slice(0, 10);
};

const isoString = (d) => (d ? new Date(d).toISOString() : null);

const ELIGIBILITY_OPTIONS = [
  { value: "<2yrs", label: "Less than 2 years" },
  { value: "2-4yrs", label: "2 to 4 years" },
  { value: "4-6yrs", label: "4 to 6 years" },
  { value: ">6yrs", label: "More than 6 years" },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PHONE_REGEX = /^\d{10}$/;


export default function BuildPartnershipEnhanced() {
  // State declarations
  const [tab, setTab] = useState("partnered");
  const [companyData, setCompanyData] = useState(null);
  const [loadingCompany, setLoadingCompany] = useState(false);
  const [errorCompany, setErrorCompany] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [agencyId, setAgencyId] = useState("");
  const [agencyDetails, setAgencyDetails] = useState(null);
  const [partnershipStartDate, setPartnershipStartDate] = useState(null);
  const [partnershipEndDate, setPartnershipEndDate] = useState(null);
  const [partnershipType, setPartnershipType] = useState("Gold");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [policySearchId, setPolicySearchId] = useState("");
  const [searchedPolicies, setSearchedPolicies] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [policiesData, setPoliciesData] = useState({});
  const [existingPartnership, setExistingPartnership] = useState(null);
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const sessionUser = sessionStorage.getItem("user");
  const companyId =
    sessionUser && JSON.parse(sessionUser).companyId
      ? JSON.parse(sessionUser).companyId
      : "COMP001";

  // Date constants used for package date pickers
  const today = new Date();
  const maxPackageEndDate = new Date();
  maxPackageEndDate.setFullYear(maxPackageEndDate.getFullYear() + 5);

  useEffect(() => {
    if (tab === "partnered") fetchCompany();
  }, [tab]);

  // Fetch company details
  async function fetchCompany() {
    setLoadingCompany(true);
    setErrorCompany("");
    try {
      const res = await fetch(`${USER_ENDPOINTS.COMPANY}/${companyId}`);
      if (!res.ok) throw new Error("Failed to fetch company data");
      const data = await res.json();
      setCompanyData(data);
    } catch (err) {
      setErrorCompany(err.message || "Failed to load data");
      setCompanyData(null);
    } finally {
      setLoadingCompany(false);
    }
  }

  function openForm() {
    setDialogOpen(true);
    resetForm();
  }

  function resetForm() {
    setAgencyId("");
    setAgencyDetails(null);
    setPartnershipStartDate(null);
    setPartnershipEndDate(null);
    setPartnershipType("Gold");
    setContactName("");
    setContactEmail("");
    setContactPhone("");
    setPolicySearchId("");
    setSearchedPolicies([]);
    setSearchError("");
    setSearchLoading(false);
    setPoliciesData({});
    setExistingPartnership(null);
    setEmailError("");
    setPhoneError("");
  }

  // Email validation
  const validateEmail = (email) => {
    if (!email.trim()) {
      setEmailError("Email is required");
      return false;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setEmailError("Please enter a valid email address");
      return false;
    }
    setEmailError("");
    return true;
  };

  // Phone validation
  const validatePhone = (phone) => {
    if (!phone.trim()) {
      setPhoneError("Phone number is required");
      return false;
    }
    if (!PHONE_REGEX.test(phone.trim().replace(/[\s\-\(\)]/g, ""))) {
      setPhoneError("Please enter a valid phone number");
      return false;
    }
    setPhoneError("");
    return true;
  };

  const handleEmailChange = (e) => {
    const email = e.target.value;
    setContactEmail(email);
    if (email.trim()) {
      validateEmail(email);
    } else {
      setEmailError("");
    }
  };

  const handlePhoneChange = (e) => {
    const phone = e.target.value;
    setContactPhone(phone);
    if (phone.trim()) {
      validatePhone(phone);
    } else {
      setPhoneError("");
    }
  };

  // Fetch Agency Data given agencyId
  async function fetchAgencyData(aId) {
    if (!aId.trim()) return;
    try {
      setAgencyDetails(null);
      setContactName("");
      setContactEmail("");
      setContactPhone("");
      setExistingPartnership(null);
      setPartnershipStartDate(null);
      setPartnershipEndDate(null);
      setEmailError("");
      setPhoneError("");

      const associationRes = await fetch(
        `${USER_ENDPOINTS.COMPANY}/getCompanyByAgencyId/${aId}/companies/${companyId}`
      );
      if (!associationRes.ok) throw new Error("Agency not linked to this company");

      const resAgency = await fetch(`${USER_ENDPOINTS.COMPANY}/getInsuranceAgencyByagencyId/${aId}`);
      if (!resAgency.ok) throw new Error("Failed to fetch agency details");

      const agencyData = await resAgency.json();
      setAgencyDetails(agencyData);
      setContactName(agencyData.contact?.name || "");
      setContactEmail(agencyData.contact?.email || "");
      setContactPhone(agencyData.contact?.phone || "");

      if (Array.isArray(agencyData.companyPartners)) {
        const existingPartner = agencyData.companyPartners.find(
          (partner) => partner?.companyId === companyId
        );
        if (existingPartner) {
          if (existingPartner.partnershipStartDate) {
            setPartnershipStartDate(new Date(existingPartner.partnershipStartDate));
          }
          if (existingPartner.partnershipEndDate) {
            setPartnershipEndDate(new Date(existingPartner.partnershipEndDate));
          }
          if (existingPartner.partnershipType) {
            setPartnershipType(existingPartner.partnershipType);
          }
          setExistingPartnership(existingPartner);
        } else {
          // Set default dates if no existing partnership found
          setPartnershipStartDate(new Date());
          const threeYearsLater = new Date();
          threeYearsLater.setFullYear(threeYearsLater.getFullYear() + 3);
          setPartnershipEndDate(threeYearsLater);
          setExistingPartnership(null);
        }
      } else {
        setPartnershipStartDate(new Date());
        const threeYearsLater = new Date();
        threeYearsLater.setFullYear(threeYearsLater.getFullYear() + 3);
        setPartnershipEndDate(threeYearsLater);
        setExistingPartnership(null);
      }

      setPoliciesData({});
      setSearchedPolicies([]);
    } catch (err) {
      alert(err.message);
      resetForm(); // safely reset all on error
    }
  }

  function onAgencyIdBlur() {
    if (agencyId.trim()) fetchAgencyData(agencyId.trim());
  }

  function onAgencyIdKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      if (agencyId.trim()) fetchAgencyData(agencyId.trim());
    }
  }

  async function handlePolicySearch() {
    const policyIdTrimmed = policySearchId.trim();
    const agencyIdTrimmed = agencyId.trim();

    if (!policyIdTrimmed) {
      setSearchError("Enter policy ID to search");
      return;
    }
    if (!agencyIdTrimmed) {
      setSearchError("Enter or select Agency ID first");
      return;
    }

    const existingPolicy = searchedPolicies.find((policy) => {
      const existingPolicyId = (policy._id || policy.policyId || "").toString().toUpperCase();
      return existingPolicyId === policyIdTrimmed.toUpperCase();
    });

    if (existingPolicy) {
      setSearchError(`Policy ${policyIdTrimmed} is already added.`);
      return;
    }

    setSearchLoading(true);
    setSearchError("");

    try {
      const res = await fetch(
        `${USER_ENDPOINTS.COMPANY}/getAllPackagesByPolicyIdAndAgencyId/${policyIdTrimmed}/${agencyIdTrimmed}`
      );
      if (!res.ok)
        throw new Error(`Policy ${policyIdTrimmed} not found for agency ${agencyIdTrimmed}`);

      const data = await res.json();

      if (!data.policyId && !data._id) {
        data.policyId = policyIdTrimmed;
      }

      const policyKey = (data._id || data.policyId || policyIdTrimmed).toString().toUpperCase();

      setSearchedPolicies((prev) => [...prev, data]);
      setPoliciesData((prev) => ({
        ...prev,
        [policyKey]: { packages: [] },
      }));

      setPolicySearchId("");
    } catch (err) {
      setSearchError(err.message);
    } finally {
      setSearchLoading(false);
    }
  }

  function onTogglePackage(policyId, pkg) {
    const policyKey = policyId.toString().toUpperCase();

    setPoliciesData((prev) => {
      const currentPolicy = prev[policyKey] || { packages: [] };
      const packageExists = currentPolicy.packages.find((p) => p.packageId === pkg.packageId);

      let newPackages;
      if (packageExists) {
        newPackages = currentPolicy.packages.filter((p) => p.packageId !== pkg.packageId);
      } else {
        newPackages = [
          ...currentPolicy.packages,
          {
            packageId: pkg.packageId,
            eligibility: pkg.eligibility || "",
            packageStartDate: pkg.validFrom ? new Date(pkg.validFrom) : new Date(),
            packageEndDate: pkg.validTo ? new Date(pkg.validTo) : new Date(),
          },
        ];
      }

      return {
        ...prev,
        [policyKey]: {
          ...currentPolicy,
          packages: newPackages,
        },
      };
    });
  }

  function setPackageAttr(policyId, packageId, attr, value) {
    const policyKey = policyId.toString().toUpperCase();

    setPoliciesData((prev) => {
      const currentPolicy = prev[policyKey];
      if (!currentPolicy) return prev;

      const updatedPackages = currentPolicy.packages.map((pkg) =>
        pkg.packageId === packageId ? { ...pkg, [attr]: value } : pkg
      );

      return {
        ...prev,
        [policyKey]: {
          ...currentPolicy,
          packages: updatedPackages,
        },
      };
    });
  }

  function removePolicy(policyId) {
    const policyKey = policyId.toString().toUpperCase();

    setSearchedPolicies((prev) =>
      prev.filter((p) => {
        const existingPolicyId = (p._id || p.policyId || "").toString().toUpperCase();
        return existingPolicyId !== policyKey;
      })
    );

    setPoliciesData((prev) => {
      const copy = { ...prev };
      delete copy[policyKey];
      return copy;
    });
  }

  async function onSubmitPartnership() {
    if (!agencyId.trim()) {
      alert("Please enter agency ID");
      return;
    }
    if (!partnershipStartDate || !partnershipEndDate) {
      alert("Please select partnership start and end dates");
      return;
    }
    if (partnershipEndDate < partnershipStartDate) {
      alert("Partnership end date cannot be before start date");
      return;
    }

    const isEmailValid = validateEmail(contactEmail);
    const isPhoneValid = validatePhone(contactPhone);
    if (!isEmailValid || !isPhoneValid) {
      alert("Please fix the validation errors in contact person details");
      return;
    }
    if (!contactName.trim()) {
      alert("Please enter contact person name");
      return;
    }

    if (Object.keys(policiesData).length === 0) {
      alert("Please add at least one policy");
      return;
    }

    for (const [policyId, pdata] of Object.entries(policiesData)) {
      if (!pdata.packages || pdata.packages.length === 0) {
        alert(`Please select at least one package for policy ${policyId}`);
        return;
      }

      for (const pkg of pdata.packages) {
        if (!pkg.eligibility) {
          alert(`Please set eligibility for package ${pkg.packageId} in policy ${policyId}`);
          return;
        }
        if (!pkg.packageStartDate || !pkg.packageEndDate) {
          alert(`Please select start and end date for package ${pkg.packageId} in policy ${policyId}`);
          return;
        }
        if (pkg.packageEndDate < pkg.packageStartDate) {
          alert(`Package end date cannot be before start date for package ${pkg.packageId} in policy ${policyId}`);
          return;
        }
      }
    }

    const policiesProvided = Object.entries(policiesData).map(([policyId, pdata]) => ({
      policyId,
      packages: pdata.packages.map((pkg) => ({
        packageId: pkg.packageId,
        eligibility: pkg.eligibility,
        packageStartDate: isoString(pkg.packageStartDate),
        packageEndDate: isoString(pkg.packageEndDate),
      })),
    }));

    const payload = {
      agencyId: agencyId.trim(),
      partnershipStartDate: partnershipStartDate.toISOString(),
      partnershipEndDate: partnershipEndDate.toISOString(),
      partnershipType,
      contactPerson: {
        name: contactName.trim(),
        email: contactEmail.trim(),
        phone: contactPhone.trim(),
      },
      policiesProvided,
    };

    try {
      const res = await fetch(`${USER_ENDPOINTS.COMPANY}/${companyId}/agencies`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to save partnership");
      alert("Partnership saved successfully!");
      setDialogOpen(false);
      fetchCompany();
    } catch (err) {
      alert(err.message || "Error saving partnership");
    }
  }

  const getPartnershipTypeColor = (type) => {
    switch (type) {
      case "Gold":
        return "gold";
      case "Silver":
        return "silver";
      case "Bronze":
        return "bronze";
      default:
        return "primary";
    }
  };

  const getPartnershipTypeIcon = (type) => {
    switch (type) {
      case "Gold":
        return <StarIcon sx={{ color: "#FFD700" }} />;
      case "Silver":
        return <StarIcon sx={{ color: "#C0C0C0" }} />;
      case "Bronze":
        return <StarIcon sx={{ color: "#CD7F32" }} />;
      default:
        return <StarBorderIcon />;
    }
  };

  // Disable date pickers if existing partnership
  const areDatesDisabled = existingPartnership !== null;

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ minHeight: "100vh", bgcolor: "grey.50" }}>
        {/* Header */}
        <AppBar position="static" elevation={0} sx={{ bgcolor: "primary.main" }}>
          <Toolbar>
            <BusinessIcon sx={{ mr: 2 }} />
            <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: "bold" }}>
              Partnership Management
            </Typography>
            <Fab color="secondary" size="medium" onClick={openForm} sx={{ ml: 2 }}>
              <AddIcon />
            </Fab>
          </Toolbar>
        </AppBar>

        <Container maxWidth="xl" sx={{ py: 4 }}>
          {/* Tab Navigation */}
          <Paper elevation={2} sx={{ mb: 4 }}>
            <Tabs
              value={tab}
              onChange={(e, newValue) => setTab(newValue)}
              indicatorColor="primary"
              textColor="primary"
              variant="fullWidth"
            >
              <Tab
                label="Partnered Agencies"
                value="partnered"
                icon={<BusinessIcon />}
                iconPosition="start"
              />
            </Tabs>
          </Paper>

          {/* Content */}
          {tab === "partnered" && (
            <Fade in timeout={500}>
              <Box>
                {loadingCompany && <LinearProgress sx={{ mb: 2 }} />}
                {loadingCompany ? (
                  <Box display="flex" justifyContent="center" alignItems="center" minHeight="300px">
                    <Stack alignItems="center" spacing={2}>
                      <CircularProgress size={60} thickness={4} />
                      <Typography variant="h6" color="text.secondary">
                        Loading partnerships...
                      </Typography>
                    </Stack>
                  </Box>
                ) : errorCompany ? (
                  <Alert severity="error" sx={{ borderRadius: 2 }}>
                    {errorCompany}
                  </Alert>
                ) : !companyData ? (
                  <Paper elevation={1} sx={{ p: 4, textAlign: "center" }}>
                    <BusinessIcon sx={{ fontSize: 64, color: "text.disabled", mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                      No partnership data available
                    </Typography>
                  </Paper>
                ) : (
                  <Grid container spacing={3}>
                    {(companyData.agencies || []).map((agency, index) => (
                      <Grid item xs={12} md={6} lg={4} key={agency.agencyId}>
                        <Slide in direction="up" timeout={300 + index * 100}>
                          <Card
                            elevation={3}
                            sx={{
                              height: "100%",
                              transition: "all 0.3s ease",
                              "&:hover": {
                                transform: "translateY(-4px)",
                                boxShadow: 6,
                              },
                            }}
                          >
                            <CardHeader
                              avatar={
                                <Avatar sx={{ bgcolor: "primary.main" }}>
                                  {getPartnershipTypeIcon(agency.partnershipType)}
                                </Avatar>
                              }
                              title={
                                <Typography variant="h6" fontWeight="bold">
                                  {agency.agencyId}
                                </Typography>
                              }
                              subheader={
                                <Chip
                                  label={agency.partnershipType}
                                  size="small"
                                  color="primary"
                                  variant="outlined"
                                />
                              }
                            />
                            <CardContent>
                              <Stack spacing={2}>
                                {/* Partnership Duration */}
                                <Box display="flex" alignItems="center" gap={1}>
                                  <CalendarIcon color="action" fontSize="small" />
                                  <Typography variant="body2">
                                    <strong>Duration:</strong> {toDateInputValue(agency.partnershipStartDate)} to{" "}
                                    {toDateInputValue(agency.partnershipEndDate)}
                                  </Typography>
                                </Box>
                                {/* Contact Info */}
                                <Stack spacing={1}>
                                  <Box display="flex" alignItems="center" gap={1}>
                                    <PersonIcon color="action" fontSize="small" />
                                    <Typography variant="body2">
                                      <strong>Contact:</strong> {agency.contactPerson?.name || "N/A"}
                                    </Typography>
                                  </Box>
                                  <Box display="flex" alignItems="center" gap={1}>
                                    <EmailIcon color="action" fontSize="small" />
                                    <Typography variant="body2" noWrap>
                                      {agency.contactPerson?.email || "N/A"}
                                    </Typography>
                                  </Box>
                                  <Box display="flex" alignItems="center" gap={1}>
                                    <PhoneIcon color="action" fontSize="small" />
                                    <Typography variant="body2">{agency.contactPerson?.phone || "N/A"}</Typography>
                                  </Box>
                                </Stack>
                                <Divider />
                                {/* Policies */}
                                <Box>
                                  <Box display="flex" alignItems="center" gap={1} mb={1}>
                                    <PolicyIcon color="primary" fontSize="small" />
                                    <Typography variant="subtitle2" fontWeight="bold">
                                      Policies Provided
                                    </Typography>
                                    <Badge badgeContent={agency.policiesProvided?.length || 0} color="primary" />
                                  </Box>
                                  <Stack spacing={1}>
                                    {(agency.policiesProvided || []).map((policy, idx) => (
                                      <Paper
                                        key={idx}
                                        variant="outlined"
                                        sx={{ p: 1.5, bgcolor: "grey.50", borderRadius: 1 }}
                                      >
                                        <Typography variant="body2" fontWeight="bold" color="primary">
                                          Policy: {policy.policyId}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                          Packages: {(policy.packages || []).map((p) => p.packageId).join(", ") || "None"}
                                        </Typography>
                                      </Paper>
                                    ))}
                                  </Stack>
                                </Box>
                              </Stack>
                            </CardContent>
                          </Card>
                        </Slide>
                      </Grid>
                    ))}
                  </Grid>
                )}
              </Box>
            </Fade>
          )}
        </Container>

        {/* Build Partnership Dialog */}
        <Dialog 
          open={dialogOpen} 
          onClose={() => setDialogOpen(false)} 
          maxWidth="lg" 
          fullWidth 
          scroll="paper"
          PaperProps={{
            elevation: 8,
            sx: { borderRadius: 2 }
          }}
        >
          <DialogTitle 
            sx={{ 
              bgcolor: "primary.main", 
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}
          >
            <Box display="flex" alignItems="center" gap={1}>
              <AddIcon />
              <Typography variant="h6" fontWeight="bold">
                Build New Partnership
              </Typography>
            </Box>
            <IconButton 
              onClick={() => setDialogOpen(false)}
              sx={{ color: "white" }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          
          <DialogContent dividers sx={{ p: 3 }}>
            <Stack spacing={4}>
              {/* Agency Information Section */}
              <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom color="primary" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <BusinessIcon />
                  Agency Information
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Agency ID"
                      value={agencyId}
                      onChange={(e) => setAgencyId(e.target.value.toUpperCase())}
                      onBlur={onAgencyIdBlur}
                      onKeyDown={onAgencyIdKeyDown}
                      helperText="Enter Agency ID and press Enter to load details"
                      variant="outlined"
                      InputProps={{
                        startAdornment: <BusinessIcon sx={{ mr: 1, color: "action.active" }} />
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField 
                      fullWidth 
                      label="Agency Name" 
                      value={agencyDetails?.name || ""} 
                      InputProps={{ readOnly: true }}
                      variant="outlined"
                    />
                  </Grid>
                </Grid>
              </Paper>

              {/* Partnership Details Section */}
              <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom color="primary" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <StarIcon />
                  Partnership Details
                  {existingPartnership && (
                    <Chip 
                      label="Existing Partnership Found" 
                      color="info" 
                      size="small"
                      sx={{ ml: 1 }}
                    />
                  )}
                </Typography>
                
              
                
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth variant="outlined">
                      <InputLabel>Partnership Type</InputLabel>
                      <Select 
                        label="Partnership Type" 
                        value={partnershipType} 
                        onChange={(e) => setPartnershipType(e.target.value)}
                        disabled={areDatesDisabled}
                      >
                        <MenuItem value="Gold">
                          <Box display="flex" alignItems="center" gap={1}>
                            <StarIcon sx={{ color: "#FFD700" }} />
                            Gold
                          </Box>
                        </MenuItem>
                        <MenuItem value="Silver">
                          <Box display="flex" alignItems="center" gap={1}>
                            <StarIcon sx={{ color: "#C0C0C0" }} />
                            Silver
                          </Box>
                        </MenuItem>
                        <MenuItem value="Bronze">
                          <Box display="flex" alignItems="center" gap={1}>
                            <StarIcon sx={{ color: "#CD7F32" }} />
                            Bronze
                          </Box>
                        </MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <DatePicker
                      label="Partnership Start Date"
                      value={partnershipStartDate}
                      onChange={setPartnershipStartDate}
                      disabled={areDatesDisabled}
                      renderInput={(params) => (
                        <TextField 
                          {...params} 
                          fullWidth 
                          variant="outlined"
                          InputProps={{
                            ...params.InputProps,
                            startAdornment: <CalendarIcon sx={{ mr: 1, color: "action.active" }} />
                          }}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <DatePicker
                      label="Partnership End Date"
                      value={partnershipEndDate}
                      onChange={setPartnershipEndDate}
                      disabled={areDatesDisabled}
                      renderInput={(params) => (
                        <TextField 
                          {...params} 
                          fullWidth 
                          variant="outlined"
                          InputProps={{
                            ...params.InputProps,
                            startAdornment: <CalendarIcon sx={{ mr: 1, color: "action.active" }} />
                          }}
                        />
                      )}
                    />
                  </Grid>
                </Grid>
              </Paper>

              {/* Contact Person Section */}
              <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom color="primary" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <PersonIcon />
                  Contact Person Details
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={4}>
                    <TextField 
                      label="Name" 
                      fullWidth 
                      value={contactName} 
                      onChange={(e) => setContactName(e.target.value)}
                      variant="outlined"
                      required
                      InputProps={{
                        startAdornment: <PersonIcon sx={{ mr: 1, color: "action.active" }} />
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField 
                      label="Email" 
                      type="email" 
                      fullWidth 
                      value={contactEmail} 
                      onChange={handleEmailChange}
                      onBlur={() => validateEmail(contactEmail)}
                      variant="outlined"
                      required
                      error={!!emailError}
                      helperText={emailError || "Enter a valid email address"}
                      InputProps={{
                        startAdornment: <EmailIcon sx={{ mr: 1, color: "action.active" }} />
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField 
                      label="Phone" 
                      fullWidth 
                      value={contactPhone} 
                      onChange={handlePhoneChange}
                      onBlur={() => validatePhone(contactPhone)}
                      variant="outlined"
                      required
                      error={!!phoneError}
                      helperText={phoneError || "Enter a valid phone number"}
                      InputProps={{
                        startAdornment: <PhoneIcon sx={{ mr: 1, color: "action.active" }} />
                      }}
                    />
                  </Grid>
                </Grid>
              </Paper>

              {/* Policy Search Section */}
              <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom color="primary" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <PolicyIcon />
                  Add Policies
                </Typography>
                
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                  <TextField
                    label="Search Policy by ID"
                    value={policySearchId}
                    onChange={(e) => setPolicySearchId(e.target.value.toUpperCase())}
                    fullWidth
                    variant="outlined"
                    onKeyDown={(e) => e.key === "Enter" && handlePolicySearch()}
                    InputProps={{
                      startAdornment: <SearchIcon sx={{ mr: 1, color: "action.active" }} />
                    }}
                  />
                  <Button
                    variant="contained"
                    color="primary"
                    startIcon={searchLoading ? <CircularProgress size={20} color="inherit" /> : <SearchIcon />}
                    onClick={handlePolicySearch}
                    disabled={searchLoading}
                    sx={{ minWidth: 120, height: 56 }}
                  >
                    Search
                  </Button>
                </Box>
                
                {searchError && (
                  <Alert severity="error" sx={{ borderRadius: 1, mb: 2 }}>
                    {searchError}
                  </Alert>
                )}
              </Paper>

              {/* Policy Results */}
              {searchedPolicies.map((policy) => {
                const curPolicyId = (policy._id || policy.policyId || "").toString().toUpperCase();
                const policyData = policiesData[curPolicyId] || { packages: [] };
                
                return (
                  <Card key={curPolicyId} variant="outlined" sx={{ borderRadius: 2, overflow: "hidden" }}>
                    <CardHeader
                      title={
                        <Typography variant="h6" color="primary">
                          {policy.name} (ID: {curPolicyId})
                        </Typography>
                      }
                      subheader={
                        <Typography variant="subtitle2" color="text.secondary">
                          {policy.description || "No description"}
                        </Typography>
                      }
                      action={
                        <Tooltip title="Remove Policy">
                          <IconButton onClick={() => removePolicy(curPolicyId)}>
                            <DeleteIcon color="error" />
                          </IconButton>
                        </Tooltip>
                      }
                    />
                    <Divider />
                    <CardContent>
                      <Stack spacing={2}>
                        <Typography variant="subtitle1" fontWeight="bold">
                          Packages
                        </Typography>
                        <Grid container spacing={2}>
                          {(policy.packages || []).length === 0 && (
                            <Grid item xs={12}>
                              <Alert severity="info" sx={{ borderRadius: 1 }}>
                                No packages available for this policy.
                              </Alert>
                            </Grid>
                          )}

                          {(policy.packages || []).map(pkg => {
                            // Is this package selected?
                            const selected = !!policyData.packages.find(p => p.packageId === pkg.packageId);
                            const selectedPkgData = policyData.packages.find(p => p.packageId === pkg.packageId) || {};

                            return (
                              <Grid key={pkg.packageId} item xs={12} md={6}>
                                <Paper
                                  variant={selected ? "outlined" : "elevation"}
                                  elevation={selected ? 1 : 0}
                                  sx={{
                                    p: 2,
                                    borderRadius: 2,
                                    borderColor: selected ? "success.main" : "grey.200",
                                    bgcolor: selected ? "grey.50" : "grey.100",
                                    transition: "all 0.2s",
                                    boxShadow: selected ? 2 : 0,
                                    position: "relative"
                                  }}
                                >
                                  <Box display="flex" alignItems="center" gap={1} mb={1}>
                                    <IconButton
                                      size="small"
                                      color={selected ? "success" : "default"}
                                      onClick={() => onTogglePackage(curPolicyId, pkg)}
                                      sx={{
                                        border: "1px solid",
                                        borderColor: selected ? "success.main" : "grey.400",
                                        bgcolor: selected ? "secondary.lighter" : "grey.100"
                                      }}
                                    >
                                      {selected ? <CheckCircleIcon /> : <RadioButtonUncheckedIcon />}
                                    </IconButton>
                                    <Typography fontWeight={600}>{pkg.packageName || pkg.packageId}</Typography>
                                    <Chip
                                      label={pkg.packageId}
                                      size="small"
                                      sx={{ ml: 1, fontWeight: "bold" }}
                                      color="primary"
                                      variant="outlined"
                                    />
                                  </Box>
                                  {selected && (
                                    <Stack spacing={2} mt={1}>
                                      <FormControl fullWidth variant="outlined">
                                        <InputLabel>Eligibility</InputLabel>
                                        <Select
                                          label="Eligibility"
                                          value={selectedPkgData.eligibility || ""}
                                          onChange={(e) => setPackageAttr(
                                            curPolicyId,
                                            pkg.packageId,
                                            "eligibility",
                                            e.target.value
                                          )}
                                        >
                                          {ELIGIBILITY_OPTIONS.map((option) => (
                                            <MenuItem key={option.value} value={option.value}>
                                              {option.label}
                                            </MenuItem>
                                          ))}
                                        </Select>
                                      </FormControl>
                                      <Grid container spacing={2}>
                                        <Grid item xs={6}>
                                          <DatePicker
              label="Package Start Date"
              value={selectedPkgData.packageStartDate || null}
              onChange={dt => setPackageAttr(curPolicyId, pkg.packageId, "packageStartDate", dt)}
              minDate={today}
              renderInput={params => <TextField {...params} fullWidth />}
          />
                                        </Grid>
                                        <Grid item xs={6}>
                                          <DatePicker
              label="Package End Date"
              value={selectedPkgData.packageEndDate || null}
              onChange={dt => setPackageAttr(curPolicyId, pkg.packageId, "packageEndDate", dt)}
              minDate={selectedPkgData.packageStartDate || today}
              maxDate={maxPackageEndDate}
              renderInput={params => <TextField {...params} fullWidth />}
          />
                                        </Grid>
                                      </Grid>
                                    </Stack>
                                  )}
                                </Paper>
                              </Grid>
                            );
                          })}
                        </Grid>
                      </Stack>
                    </CardContent>
                  </Card>
                );
              })}
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button
              onClick={() => {
                setDialogOpen(false);
                resetForm();
              }}
              size="large"
              variant="outlined"
            >
              Cancel
            </Button>
            <Button
              onClick={onSubmitPartnership}
              variant="contained"
              size="large"
              startIcon={<AddIcon />}
              disabled={
                !agencyId ||
                !partnershipStartDate ||
                !partnershipEndDate ||
                !contactName ||
                !contactEmail ||
                !!emailError ||
                !!phoneError ||
                Object.keys(policiesData).length === 0
              }
              sx={{ px: 4, fontWeight: "bold" }}
            >
              Save Partnership
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </LocalizationProvider>
  );
}