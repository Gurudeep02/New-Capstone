import React, { useState, useEffect, useRef } from "react";
import {
  Box, Card, CardContent, Typography, Button, Grid,
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, FormControl, InputLabel, Select, MenuItem,
  Chip, CircularProgress, Divider,
  Accordion, AccordionSummary, AccordionDetails, InputAdornment,
  Avatar, Paper, IconButton,
  Fade, Zoom, Stack, Container, Slide, Grow, Collapse, Skeleton
} from "@mui/material";
import {
  Search as SearchIcon,
  ExpandMore as ExpandMoreIcon,
  LocationOn as LocationIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  LocalHospital as HospitalIcon,
  CalendarToday as CalendarIcon,
  CheckCircle as CheckIcon,
  Star as StarIcon,
  Close as CloseIcon,
  Schedule as ScheduleIcon,
  Payment as PaymentIcon,
  MedicalServices,
  Favorite,
  TrendingUp,
  Security,
  FilterList,
  Verified,
  BookmarkBorder,
  Bookmark
} from "@mui/icons-material";
import { USER_ENDPOINTS } from "../../mocks/API";

// Enhanced color palette
const theme = {
  primary: "#d4a61bff",
  secondary: "#ccc41fff",
  accent: "#F59E0B",
  success: "#10B981",
  error: "#EF4444",
  warning: "#F59E0B",
  background: {
    main: "#e6dca6ff",
    card: "#FFFFFF",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
  }
};

// Helper to format address object
function formatAddress(address) {
  if (!address) return "Address not available";
  if (typeof address === "string") return address;
  return [address.street, address.city, address.state, address.pincode].filter(Boolean).join(", ");
}

// Animated Counter Component
const AnimatedCounter = ({ value, duration = 1000 }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);

  useEffect(() => {
    let startTime;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [value, duration]);

  return <span ref={countRef}>{count}</span>;
};

// Floating Action Button Component
const FloatingBookmark = ({ isBookmarked, onClick }) => (
  <Box
    sx={{
      position: 'fixed',
      bottom: 24,
      right: 24,
      zIndex: 1000,
    }}
  >
    <Grow in timeout={800}>
      <IconButton
        onClick={onClick}
        sx={{
          width: 64,
          height: 64,
          bgcolor: isBookmarked ? theme.secondary : theme.primary,
          color: 'white',
          boxShadow: '0 8px 25px rgba(37, 99, 235, 0.3)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            bgcolor: isBookmarked ? theme.secondary : theme.primary,
            transform: 'scale(1.1) rotate(5deg)',
            boxShadow: '0 15px 35px rgba(37, 99, 235, 0.4)',
          },
          '&:active': {
            transform: 'scale(0.95)',
          }
        }}
      >
        {isBookmarked ? <Bookmark /> : <BookmarkBorder />}
      </IconButton>
    </Grow>
  </Box>
);

// Enhanced Package Card Component
const PackageCard = ({ pkg, isSelected, onSelect, index }) => (
  <Grow in timeout={600 + index * 100}>
    <Card
      sx={{
        cursor: 'pointer',
        borderRadius: 4,
        border: isSelected ? 3 : 2,
        borderColor: isSelected ? theme.primary : 'transparent',
        background: isSelected 
          ? `linear-gradient(135deg, ${theme.primary}15, ${theme.primary}08)`
          : 'linear-gradient(135deg, #ffffff, #f8f9fa)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isSelected ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
        boxShadow: isSelected 
          ? `0 20px 40px ${theme.primary}20` 
          : '0 4px 20px rgba(0,0,0,0.08)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: isSelected ? 6 : 0,
          background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
          transition: 'height 0.3s ease',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: -100,
          right: -100,
          width: 200,
          height: 200,
          background: `radial-gradient(circle, ${theme.primary}10, transparent)`,
          opacity: isSelected ? 1 : 0,
          transition: 'opacity 0.4s ease',
        },
        '&:hover': {
          transform: 'translateY(-12px) scale(1.03)',
          boxShadow: `0 25px 50px ${theme.primary}25`,
        }
      }}
      onClick={() => onSelect(pkg.packageId)}
    >
      <CardContent sx={{ p: 4, position: 'relative', zIndex: 1 }}>
        <Stack spacing={3}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar
                sx={{
                  bgcolor: isSelected ? theme.primary : `${theme.primary}20`,
                  color: isSelected ? 'white' : theme.primary,
                  transition: 'all 0.3s ease',
                }}
              >
                <MedicalServices />
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {pkg.name}
              </Typography>
            </Stack>
            {isSelected && (
              <Zoom in timeout={300}>
                <CheckIcon 
                  sx={{ 
                    color: theme.success,
                    fontSize: 28,
                    filter: 'drop-shadow(0 4px 8px rgba(16, 185, 129, 0.3))'
                  }} 
                />
              </Zoom>
            )}
          </Stack>
          
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            {pkg.description}
          </Typography>
          
          <Stack direction="row" alignItems="center" spacing={2}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <PaymentIcon color="action" fontSize="small" />
              <Typography variant="h5" sx={{ 
                fontWeight: 800,
                background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                ₹{pkg.pricing?.offerPrice || "N/A"}
              </Typography>
            </Stack>
            {pkg.pricing?.mrp && pkg.pricing.mrp !== pkg.pricing.offerPrice && (
              <Chip
                label={`₹${pkg.pricing.mrp}`}
                size="small"
                sx={{
                  textDecoration: "line-through",
                  bgcolor: `${theme.error}20`,
                  color: theme.error,
                  fontWeight: 600
                }}
              />
            )}
          </Stack>
          
          {pkg.testsIncluded && pkg.testsIncluded.length > 0 && (
            <Box>
              <Typography variant="caption" sx={{ 
                fontWeight: 700,
                color: theme.primary,
                fontSize: '0.75rem',
                letterSpacing: 1
              }}>
                TESTS INCLUDED
              </Typography>
              <Box sx={{ mt: 1 }}>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {pkg.testsIncluded.slice(0, 2).map((test, idx) => (
                    <Chip
                      key={idx}
                      label={test}
                      size="small"
                      variant="outlined"
                      sx={{
                        borderColor: theme.primary,
                        color: theme.primary,
                        fontSize: '0.7rem'
                      }}
                    />
                  ))}
                  {pkg.testsIncluded.length > 2 && (
                    <Chip
                      label={`+${pkg.testsIncluded.length - 2} more`}
                      size="small"
                      sx={{
                        bgcolor: `${theme.accent}20`,
                        color: theme.accent,
                        fontSize: '0.7rem',
                        fontWeight: 600
                      }}
                    />
                  )}
                </Stack>
              </Box>
            </Box>
          )}
        </Stack>
      </CardContent>
    </Card>
  </Grow>
);

// Enhanced Hospital Card Component
const HospitalCard = ({ hospital, index, onBook, isExpanded, onToggle }) => (
  <Zoom in timeout={400 + index * 150}>
    <Accordion
      expanded={isExpanded}
      onChange={onToggle}
      sx={{
        mb: 3,
        borderRadius: 4,
        overflow: 'hidden',
        '&:before': { display: 'none' },
        background: 'linear-gradient(135deg, #ffffff, #f8f9fa)',
        border: `2px solid ${isExpanded ? theme.primary : 'transparent'}`,
        boxShadow: isExpanded 
          ? `0 20px 40px ${theme.primary}15` 
          : '0 8px 25px rgba(0,0,0,0.08)',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isExpanded ? 'translateY(-4px)' : 'translateY(0)',
        '&.Mui-expanded': {
          margin: '0 0 24px 0',
        }
      }}
    >
      <AccordionSummary
        expandIcon={
          <ExpandMoreIcon 
            sx={{ 
              transition: 'transform 0.3s ease',
              color: theme.primary
            }} 
          />
        }
        sx={{
          minHeight: 100,
          '& .MuiAccordionSummary-content': {
            alignItems: 'center',
            py: 2,
            margin: '20px 0',
          },
          '& .MuiAccordionSummary-content.Mui-expanded': {
            margin: '20px 0',
          }
        }}
      >
        <Stack direction="row" spacing={3} alignItems="center" sx={{ width: '100%' }}>
          <Box sx={{ position: 'relative' }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                boxShadow: `0 8px 25px ${theme.primary}30`,
              }}
            >
              <HospitalIcon sx={{ fontSize: 40 }} />
            </Avatar>
            <Zoom in timeout={1000 + index * 200}>
              <Avatar
                sx={{
                  position: 'absolute',
                  bottom: -8,
                  right: -8,
                  width: 32,
                  height: 32,
                  bgcolor: theme.success,
                  boxShadow: `0 4px 12px ${theme.success}40`,
                }}
              >
                <Verified sx={{ fontSize: 16 }} />
              </Avatar>
            </Zoom>
          </Box>
          
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h5" sx={{ 
              fontWeight: 800, 
              mb: 1,
              background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              {hospital.name || "Hospital Name"}
            </Typography>
            
            <Stack direction="row" spacing={3} alignItems="center" flexWrap="wrap" useFlexGap>
              <Stack direction="row" alignItems="center" spacing={1}>
                <LocationIcon sx={{ fontSize: 18, color: theme.accent }} />
                <Typography variant="body2" color="text.secondary">
                  {formatAddress(hospital.address)}
                </Typography>
              </Stack>
              
              {hospital.rating && (
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  <StarIcon sx={{ fontSize: 18, color: '#FFD700' }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {hospital.rating}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    (4.2k reviews)
                  </Typography>
                </Stack>
              )}
              
              <Chip
                label="Verified Partner"
                size="small"
                icon={<Security sx={{ fontSize: 16 }} />}
                sx={{
                  bgcolor: `${theme.success}20`,
                  color: theme.success,
                  fontWeight: 600
                }}
              />
            </Stack>
          </Box>
        </Stack>
      </AccordionSummary>
      
      <AccordionDetails>
        <Fade in={isExpanded} timeout={400}>
          <Box>
            <Divider sx={{ mb: 4, borderColor: `${theme.primary}20` }} />
            
            <Grid container spacing={4}>
              {/* Hospital Details */}... <Grid item xs={12} lg={8}>
                <Stack spacing={4}>
                  <Box>
                    <Typography variant="h6" sx={{ 
                      fontWeight: 700, 
                      mb: 2,
                      color: theme.primary 
                    }}>
                      Hospital Information
                    </Typography>
                    
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <Paper sx={{ 
                          p: 3, 
                          borderRadius: 3,
                          background: `linear-gradient(135deg, ${theme.primary}08, ${theme.primary}04)`,
                          border: `1px solid ${theme.primary}20`
                        }}>
                          <Stack direction="row" alignItems="center" spacing={2}>
                            <Avatar sx={{ bgcolor: `${theme.primary}20`, color: theme.primary }}>
                              <PhoneIcon />
                            </Avatar>
                            <Box>
                              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                PHONE
                              </Typography>
                              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                {hospital.contact?.phone || "Not available"}
                              </Typography>
                            </Box>
                          </Stack>
                        </Paper>
                      </Grid>
                      
                      <Grid item xs={12} sm={6}>
                        <Paper sx={{ 
                          p: 3, 
                          borderRadius: 3,
                          background: `linear-gradient(135deg, ${theme.secondary}08, ${theme.secondary}04)`,
                          border: `1px solid ${theme.secondary}20`
                        }}>
                          <Stack direction="row" alignItems="center" spacing={2}>
                            <Avatar sx={{ bgcolor: `${theme.secondary}20`, color: theme.secondary }}>
                              <EmailIcon />
                            </Avatar>
                            <Box>
                              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                EMAIL
                              </Typography>
                              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                {hospital.contact?.email || "Not available"}
                              </Typography>
                            </Box>
                          </Stack>
                        </Paper>
                      </Grid>
                    </Grid>
                  </Box>
                  
                  {hospital.specialties && hospital.specialties.length > 0 && (
                    <Box>
                      <Typography variant="h6" sx={{ 
                        fontWeight: 700, 
                        mb: 2,
                        color: theme.primary 
                      }}>
                        Medical Specialties
                      </Typography>
                      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        {hospital.specialties.map((specialty, idx) => (
                          <Grow in timeout={800 + idx * 100} key={idx}>
                            <Chip 
                              label={specialty}
                              sx={{
                                bgcolor: `${theme.accent}20`,
                                color: theme.accent,
                                fontWeight: 600,
                                '&:hover': {
                                  bgcolor: `${theme.accent}30`,
                                  transform: 'translateY(-2px)',
                                },
                                transition: 'all 0.3s ease'
                              }}
                            />
                          </Grow>
                        ))}
                      </Stack>
                    </Box>
                  )}... {/* Policy Information */}
                  {hospital.agencies && hospital.agencies.length > 0 && (
                    <Box>
                      <Typography variant="h6" sx={{ 
                        fontWeight: 700, 
                        mb: 2,
                        color: theme.primary 
                      }}>
                        Available Insurance Policies
                      </Typography>
                      <Stack spacing={2}>
                        {hospital.agencies.map((agency, idx) => (
                          <Slide key={idx} direction="up" in timeout={600 + idx * 200}>
                            <Paper sx={{ 
                              p: 3, 
                              borderRadius: 3,
                              background: 'linear-gradient(135deg, #f8f9fa, #ffffff)',
                              border: `1px solid ${theme.primary}10`
                            }}>
                              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                                Agency ID: {agency.agencyId}
                              </Typography>
                              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                                {(agency.policies || []).map((policyId, pIdx) => (
                                  <Chip
                                    key={pIdx}
                                    label={policyId}
                                    size="small"
                                    color={hospital.policies?.some(p => p.policyId === policyId) ? "primary" : "default"}
                                    variant={hospital.policies?.some(p => p.policyId === policyId) ? "filled" : "outlined"}
                                    sx={{
                                      fontWeight: 600,
                                      transition: 'all 0.3s ease',
                                      '&:hover': {
                                        transform: 'scale(1.05)',
                                      }
                                    }}
                                  />
                                ))}
                              </Stack>
                            </Paper>
                          </Slide>
                        ))}
                      </Stack>
                    </Box>
                  )}
                </Stack>
              </Grid>

              {/* Action Section */}
              <Grid item xs={12} lg={4}>
                <Box sx={{ 
                  position: 'sticky', 
                  top: 20,
                  display: 'flex', 
                  flexDirection: 'column',
                  alignItems: 'center', 
                  justifyContent: 'center',
                  height: '100%',
                  minHeight: 200
                }}>
                  <Paper sx={{
                    p: 4,
                    borderRadius: 4,
                    background: `linear-gradient(135deg, ${theme.primary}15, ${theme.secondary}10)`,
                    border: `2px solid ${theme.primary}20`,
                    textAlign: 'center',
                    width: '100%'
                  }}>
                    <Stack spacing={3} alignItems="center">
                      <Avatar sx={{
                        width: 60,
                        height: 60,
                        background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                        boxShadow: `0 8px 25px ${theme.primary}40`
                      }}>
                        <CalendarIcon sx={{ fontSize: 28 }} />
                      </Avatar>
                      
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                          Book Your Appointment
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Quick & Easy Scheduling
                        </Typography>
                      </Box>
                      
                      <Button
                        variant="contained"
                        size="large"
                        fullWidth
                        onClick={() => onBook(hospital)}
                        sx={{
                          py: 2,
                          borderRadius: 3,
                          background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                          textTransform: 'none',
                          fontSize: '1.1rem',
                          fontWeight: 700,
                          boxShadow: `0 8px 25px ${theme.primary}40`,
                          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: `0 15px 35px ${theme.primary}50`,
                          }
                        }}
                      >
                        Book Appointment
                      </Button>
                      
                      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                        <Chip
                          icon={<Security sx={{ fontSize: 16 }} />}
                          label="Verified"
                          size="small"
                          sx={{ bgcolor: `${theme.primary}20`, color: theme.primary }}
                        />
                      </Stack>
                    </Stack>
                  </Paper>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Fade>
      </AccordionDetails>
    </Accordion>
  </Zoom>
);

const HospitalAppointmentBooking = () => {
  const [hospitals, setHospitals] = useState([]);
  const [filteredHospitals, setFilteredHospitals] = useState([]);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [packages, setPackages] = useState([]);
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedPanel, setExpandedPanel] = useState(false);
  const [bookmarkedHospitals, setBookmarkedHospitals] = useState(new Set());
  const [mounted, setMounted] = useState(false);
  const [closeBookingDialogOnMessageClose, setCloseBookingDialogOnMessageClose] = useState(false);


  // Additional states to handle message dialogs
  const [messageDialogOpen, setMessageDialogOpen] = useState(false);
  const [messageDialogTitle, setMessageDialogTitle] = useState("");
  const [messageDialogContent, setMessageDialogContent] = useState("");
  const [messageDialogIsError, setMessageDialogIsError] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    packageId: "",
    bookingDate: "",
    timeSlot: "",
    specialRequirements: ""
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Load user from session storage
  useEffect(() => {
    const userData = sessionStorage.getItem("user");
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch {
        showMessageDialog("Error", "Error loading user data", true);
      }
    } else {
      showMessageDialog("Warning", "No user data found in session", true);
    }
  }, []);

  // Fetch hospitals for the user's policy
  useEffect(() => {
    if (user && Array.isArray(user.policies) && user.policies.length > 0) {
      const policyId = user.policies[0].policyId;
      fetchHospitals(policyId);
    }
  }, [user]);

  // Filter hospitals based on search term
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredHospitals(hospitals);
    } else {
      const filtered = hospitals.filter(hospital =>
        hospital.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        formatAddress(hospital.address).toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.specialties?.some(specialty => 
          specialty.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
      setFilteredHospitals(filtered);
    }
  }, [searchTerm, hospitals]);

  const fetchHospitals = async (policyId) => {
    try {
      setLoading(true);
      // setError(""); no direct error set here, handled with dialog now
      const response = await fetch(
        `${USER_ENDPOINTS.EMPLOYEE}/getAllHospitals/${policyId}`
      );
      if (response.ok) {
        const data = await response.json();
        setHospitals(Array.isArray(data) ? data : []);
      } else {
        showMessageDialog("Error", `Failed to fetch hospitals: ${response.status}`, true);
      }
    } catch {
      showMessageDialog("Network Error", "Network error while fetching hospitals", true);
    } finally {
      setLoading(false);
    }
  };

  // Fetch packages for selected hospital
  const fetchPackagesForHospital = async (hospital) => {
    try {
      setFormLoading(true);
      // setError(""); 
      if (!user?.companyId) throw new Error("Company ID not found in user data");

      // Company fetch
      const companyResponse = await fetch(
        `${USER_ENDPOINTS.COMPANY}/${user.companyId}`
      );
      if (!companyResponse.ok)
        throw new Error(
          `Failed to fetch company details: ${companyResponse.status}`
        );
      const companyData = await companyResponse.json();

      // Get user's policyId
      const empPolicyId =
        Array.isArray(user.policies) && user.policies.length > 0
          ? user.policies[0].policyId
          : null;
      if (!empPolicyId)
        throw new Error("PolicyId not found for employee/user.");

      // Find hospital agencies covering policyId
      const hospitalAgency = (hospital.agencies || []).find(
        (agency) =>
          (agency.policies || []).includes(empPolicyId)
      );

      if (!hospitalAgency)
        throw new Error(
          "Your policy is not tied to any agency of this hospital."
        );
      const hospitalAgencyId = hospitalAgency.agencyId;

      // Find matching company agency
      const compAgency = (companyData.agencies || []).find(
        (agency) => agency.agencyId === hospitalAgencyId
      );
      if (!compAgency)
        throw new Error(
          "Your company has no registered partnership via this agency."
        );

      // Get eligible package IDs
      const compAgencyPolicy = (compAgency.policiesProvided || []).find(
        (p) => p.policyId === empPolicyId
      );
      if (!compAgencyPolicy)
        throw new Error(
          "Your company does not provide this policy under this agency."
        );

      const eligiblePkgIds = (compAgencyPolicy.packages || []).map(
        (pkg) => pkg.packageId
      );

      if (!eligiblePkgIds.length)
        throw new Error("No eligible packages under this policy for your company");

      // Fetch all packages for this policy
      const pkgResp = await fetch(
        `${USER_ENDPOINTS.COMPANY}/getAllPackagesByPolicyId/${empPolicyId}`
      );
      if (!pkgResp.ok)
        throw new Error(
          `Failed to fetch packages from policy API (${empPolicyId})`
        );
      
      let pkgData = await pkgResp.json();
      let allPackages =
        Array.isArray(pkgData.packages) && pkgData.packages
          ? pkgData.packages
          : Array.isArray(pkgData)
          ? pkgData
          : [];

      // Filter packages by eligible IDs
      const matchedPackages = allPackages.filter((pkg) =>
        eligiblePkgIds.includes(pkg.packageId)
      );

      setPackages(matchedPackages);
      if (!matchedPackages.length)
        showMessageDialog("Information", "No packages available for this hospital", false);
    } catch (err) {
      setPackages([]);
      showMessageDialog("Error", `Error fetching packages: ${err.message || "Unknown error"}`, true);
    } finally {
      setFormLoading(false);
    }
  };

  // Show message dialog helper
  // const showMessageDialog = (title, content, isError) => {
  //   setMessageDialogTitle(title);
  //   setMessageDialogContent(content);
  //   setMessageDialogIsError(isError);
  //   setMessageDialogOpen(true);
  // };

// Modify showMessageDialog to accept extra option
const showMessageDialog = (title, content, isError, closeBookingDialog = false) => {
  setMessageDialogTitle(title);
  setMessageDialogContent(content);
  setMessageDialogIsError(isError);
  setMessageDialogOpen(true);
  if (closeBookingDialog) {
    // We do NOT close the booking dialog immediately here, because dialog is just opening.
    // Instead, we will close it when user clicks OK.
    setCloseBookingDialogOnMessageClose(true);
  } else {
    setCloseBookingDialogOnMessageClose(false);
  }
};


  // Handle hospital selection
  const handleHospitalClick = (hospital) => {
    setSelectedHospital(hospital);
    setOpenDialog(true);
    setFormData({
      packageId: "",
      bookingDate: "",
      timeSlot: "",
      specialRequirements: ""
    });
    setPackages([]);
    fetchPackagesForHospital(hospital);
  };

  // Handle accordion panel change
  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpandedPanel(isExpanded ? panel : false);
  };

  // Form handlers
  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePackageSelect = (packageId) => {
    setFormData((prev) => ({ ...prev, packageId }));
  };

  const isFormValid = () => {
    return formData.packageId && formData.bookingDate && formData.timeSlot;
  };

  // Booking submission
  const handleSubmit = async () => {
    try {
      setFormLoading(true);
      // setError("");
      if (!formData.packageId || !formData.bookingDate || !formData.timeSlot) {
        showMessageDialog("Warning", "Please fill in all required fields", true);
        return;
      }
      const policyId =
        Array.isArray(user.policies) && user.policies.length > 0
          ? user.policies[0].policyId
          : "";

      const appointmentData = {
        employeeId: user._id || user.id,
        hospitalId: selectedHospital.hospitalId || "",
        policyId,
        packageId: formData.packageId,
        bookingDate: new Date(formData.bookingDate).toISOString(),
        timeSlot: new Date(`${formData.bookingDate}T${formData.timeSlot}`).toISOString(),
        specialRequirements: formData.specialRequirements || "None",
        status: "BOOKED",
        statusHistory: [
          {
            status: "BOOKED",
            updatedBy: user.name || user.username || user._id,
            reason: "Booked an appointment",
            timestamp: new Date().toISOString()
          }
        ]
      };

      const response = await fetch(
        `${USER_ENDPOINTS.EMPLOYEE}/addAppointment/${selectedHospital.hospitalId || ""}/${user._id || user.id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(appointmentData)
        }
      );

      // if (response.status === 404) {
      //   showMessageDialog("Error", "You have already booked an appointment, so you can't book now.", true);
      //   return;
      // }
if (response.status === 404) {
  showMessageDialog(
    "Error",
    "You have already booked an appointment, so you can't book now.",
    true,
    true  // <-- This closes the booking dialog when message dialog OK is clicked
  );
  return;
}

      if (response.ok) {
        showMessageDialog("Success", "Appointment booked successfully!", false);
        setOpenDialog(false);
        setFormData({
          packageId: "",
          bookingDate: "",
          timeSlot: "",
          specialRequirements: ""
        });
        setSelectedHospital(null);
        setPackages([]);
      } else {
        showMessageDialog("Error", `Failed to book appointment`, true);
      }
    } catch (err) {
      showMessageDialog("Error", `Error booking appointment: ${err.message}`, true);
    } finally {
      setFormLoading(false);
    }
  };

  // Generate time slots
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 17; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeString = `${hour.toString().padStart(2, "0")}:${minute
          .toString()
          .padStart(2, "0")}`;
        slots.push(timeString);
      }
    }
    return slots;
  };

  // Handle bookmark toggle
  const handleBookmarkToggle = (hospitalId) => {
    setBookmarkedHospitals(prev => {
      const newSet = new Set(prev);
      if (newSet.has(hospitalId)) {
        newSet.delete(hospitalId);
      } else {
        newSet.add(hospitalId);
      }
      return newSet;
    });
  };

  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Fade in timeout={600}>
          <Paper
            elevation={3}
            sx={{
              borderRadius: 3,
              p: 4,
              textAlign: "center",
              background: `linear-gradient(135deg, ${theme.warning}15, ${theme.warning}08)`,
              border: `1px solid ${theme.warning}30`,
            }}
          >
            <Typography variant="h6" gutterBottom>
              Authentication Required
            </Typography>
            Please log in to access the appointment booking system.
          </Paper>
        </Fade>
      </Container>
    );
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: `
          radial-gradient(circle at 20% 50%, ${theme.primary}08 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, ${theme.secondary}05 0%, transparent 50%),
          radial-gradient(circle at 40% 80%, ${theme.accent}05 0%, transparent 50%),
          linear-gradient(135deg, ${theme.background.main} 0%, #ffffff 100%)
        `,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Floating background elements */}
      <Box
        sx={{
          position: 'absolute',
          top: '15%',
          right: '5%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.primary}06, transparent)`,
          animation: 'float 12s ease-in-out infinite',
          '@keyframes float': {
            '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
            '50%': { transform: 'translateY(-30px) rotate(180deg)' },
          },
        }}
      />
      
      <Box
        sx={{
          position: 'absolute',
          bottom: '20%',
          left: '8%',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.secondary}04, transparent)`,
          animation: 'float 8s ease-in-out infinite reverse',
        }}
      />

      <Container maxWidth="lg" sx={{ py: 6, position: 'relative', zIndex: 1 }}>
        {/* Enhanced Header Section */}
        <Fade in={mounted} timeout={800}>
          <Box sx={{ mb: 6 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 3 }}>
              <Box>
                <Typography 
                  variant="h2" 
                  sx={{ 
                    fontWeight: 900, 
                    mb: 2,
                    background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Find Your Perfect Hospital
                </Typography>
                <Typography variant="h5" color="text.secondary" sx={{ mb: 3, maxWidth: 600 }}>
                  Book appointments at premium healthcare facilities with verified partnerships
                </Typography>
              </Box>
            </Stack>
          </Box>
        </Fade>

        {/* User Policy Information */}
        {user.policies && user.policies.length > 0 && (
          <Slide direction="up" in timeout={1000}>
            <Paper sx={{ 
              p: 4, 
              mb: 4, 
              borderRadius: 4,
              background: `linear-gradient(135deg, ${theme.primary}15, ${theme.primary}08)`,
              border: `2px solid ${theme.primary}20`,
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: 4,
                background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
              }
            }}>
              <Stack direction="row" alignItems="center" spacing={3}>
                <Avatar sx={{ 
                  width: 64, 
                  height: 64,
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                  boxShadow: `0 8px 25px ${theme.primary}40`
                }}>
                  <HospitalIcon sx={{ fontSize: 32 }} />
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: theme.primary }}>
                    Your Active Health Policy
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {user.policies[0].name || `Policy ID: ${user.policies[0].policyId}`}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Access to premium healthcare network with instant booking
                  </Typography>
                </Box>
                <Chip
                  label="ACTIVE"
                  sx={{
                    bgcolor: theme.success,
                    color: 'white',
                    fontWeight: 700,
                    px: 2,
                    py: 1,
                    fontSize: '0.875rem'
                  }}
                />
              </Stack>
            </Paper>
          </Slide>
        )}

        {/* Enhanced Search Bar */}
        <Fade in timeout={1200}>
          <Paper sx={{ 
            p: 3, 
            mb: 4, 
            borderRadius: 4,
            background: 'linear-gradient(135deg, #ffffff, #f8f9fa)',
            border: `2px solid ${theme.primary}10`,
            boxShadow: `0 8px 25px ${theme.primary}08`
          }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <TextField
                fullWidth
                placeholder="Search hospitals by name, location, or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: theme.primary, fontSize: 24 }} />
                    </InputAdornment>
                  ),
                  sx: {
                    borderRadius: 3,
                    bgcolor: 'white',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: `${theme.primary}30`,
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: theme.primary,
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: theme.primary,
                      borderWidth: 2,
                    }
                  }
                }}
                sx={{ flex: 1 }}
              />
              <IconButton
                sx={{
                  bgcolor: `${theme.primary}20`,
                  color: theme.primary,
                  '&:hover': {
                    bgcolor: `${theme.primary}30`,
                    transform: 'scale(1.1)',
                  }
                }}
              >
                <FilterList />
              </IconButton>
            </Stack>
          </Paper>
        </Fade>

        {/* Hospitals List */}
        {loading ? (
          <Box sx={{ py: 8 }}>
            <Stack spacing={3}>
              {[1, 2, 3].map((item) => (
                <Skeleton
                  key={item}
                  variant="rectangular"
                  height={120}
                  sx={{ borderRadius: 4 }}
                  animation="wave"
                />
              ))}
            </Stack>
          </Box>
        ) : filteredHospitals.length === 0 ? (
          <Fade in timeout={600}>
            <Paper sx={{ 
              p: 8, 
              textAlign: 'center', 
              borderRadius: 4,
              background: 'linear-gradient(135deg, #ffffff, #f8f9fa)'
            }}>
              <Avatar sx={{
                width: 100,
                height: 100,
                bgcolor: `${theme.primary}20`,
                color: theme.primary,
                mx: 'auto',
                mb: 3
              }}>
                <HospitalIcon sx={{ fontSize: 48 }} />
              </Avatar>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: theme.primary }}>
                {searchTerm ? 'No Hospitals Found' : 'No Hospitals Available'}
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
                {searchTerm 
                  ? 'Try adjusting your search terms or browse all available hospitals'
                  : 'No hospitals available for your policy. Please contact your administrator.'
                }
              </Typography>
              {searchTerm && (
                <Button
                  variant="contained"
                  onClick={() => setSearchTerm('')}
                  sx={{
                    borderRadius: 3,
                    px: 4,
                    py: 1.5,
                    background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                    textTransform: 'none',
                    fontWeight: 600
                  }}
                >
                  Clear Search
                </Button>
              )}
            </Paper>
          </Fade>
        ) : (
          <Box>
            {filteredHospitals.map((hospital, index) => (
              <HospitalCard
                key={hospital.id || hospital.hospitalId || index}
                hospital={hospital}
                index={index}
                onBook={handleHospitalClick}
                isExpanded={expandedPanel === `panel${index}`}
                onToggle={handleAccordionChange(`panel${index}`)}
              />
            ))}
          </Box>
        )}

        {/* Floating Bookmark Button */}
        <FloatingBookmark
          isBookmarked={bookmarkedHospitals.size > 0}
          onClick={() => console.log('Bookmarked hospitals:', bookmarkedHospitals)}
        />

        {/* Enhanced Appointment Booking Dialog */}
        <Dialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          maxWidth="lg"
          fullWidth
          PaperProps={{
            sx: { 
              borderRadius: 4,
              background: 'linear-gradient(135deg, #ffffff, #f8f9fa)',
            }
          }}
          TransitionComponent={Slide}
          TransitionProps={{ direction: 'up' }}
        >
          <DialogTitle sx={{ pb: 2, px: 4, pt: 4 }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Stack direction="row" alignItems="center" spacing={3}>
                <Avatar sx={{ 
                  width: 56, 
                  height: 56,
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                  boxShadow: `0 8px 25px ${theme.primary}40`
                }}>
                  <HospitalIcon sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    Book Your Appointment
                  </Typography>
                  <Typography variant="h6" color="text.secondary">
                    {selectedHospital?.name || "Selected Hospital"}
                  </Typography>
                </Box>
              </Stack>
              <IconButton 
                onClick={() => setOpenDialog(false)}
                sx={{
                  bgcolor: `${theme.error}20`,
                  color: theme.error,
                  '&:hover': {
                    bgcolor: `${theme.error}30`,
                    transform: 'rotate(90deg)',
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>
          
          <DialogContent sx={{ px: 4, pb: 2 }}>
            {selectedHospital && (
              <Fade in timeout={400}>
                <Paper sx={{ 
                  p: 4, 
                  mb: 4, 
                  borderRadius: 4,
                  background: `linear-gradient(135deg, ${theme.primary}08, ${theme.primary}04)`,
                  border: `1px solid ${theme.primary}20`
                }}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, color: theme.primary }}>
                    Hospital Information
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={4}>
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Avatar sx={{ bgcolor: `${theme.primary}20`, color: theme.primary }}>
                          <LocationIcon />
                        </Avatar>
                        <Box>
                          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                            ADDRESS
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {formatAddress(selectedHospital.address)}
                          </Typography>
                        </Box>
                      </Stack>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Avatar sx={{ bgcolor: `${theme.secondary}20`, color: theme.secondary }}>
                          <PhoneIcon />
                        </Avatar>
                        <Box>
                          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                            PHONE
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {selectedHospital.contact?.phone || "Not available"}
                          </Typography>
                        </Box>
                      </Stack>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Avatar sx={{ bgcolor: `${theme.accent}20`, color: theme.accent }}>
                          <EmailIcon />
                        </Avatar>
                        <Box>
                          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                            EMAIL
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {selectedHospital.contact?.email || "Not available"}
                          </Typography>
                        </Box>
                      </Stack>
                    </Grid>
                  </Grid>
                </Paper>
              </Fade>
            )}

            {formLoading ? (
              <Box display="flex" flexDirection="column" alignItems="center" py={8}>
                <CircularProgress size={80} sx={{ color: theme.primary, mb: 3 }} />
                <Typography variant="h6" color="text.secondary">
                  Loading available packages...
                </Typography>
              </Box>
            ) : (
              <Fade in={!formLoading} timeout={600}>
                <Grid container spacing={4}>
                  {/* Package Selection */}
                  <Grid item xs={12}>
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, color: theme.primary }}>
                      Select Your Health Package *
                    </Typography>
                    {packages.length === 0 ? (
                      <Paper
                        elevation={1}
                        sx={{ 
                          borderRadius: 3,
                          p: 2,
                          background: `linear-gradient(135deg, ${theme.primary}15, ${theme.primary}08)`,
                          border: `1px solid ${theme.primary}30`,
                        }}>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          No packages available for this hospital
                        </Typography>
                      </Paper>
                    ) : (
                      <Grid container spacing={3} sx={{ mt: 1 }}>
                        {packages.map((pkg, index) => (
                          <Grid item xs={12} sm={6} lg={4} key={pkg.packageId}>
                            <PackageCard
                              pkg={pkg}
                              index={index}
                              isSelected={formData.packageId === pkg.packageId}
                              onSelect={handlePackageSelect}
                            />
                          </Grid>
                        ))}
                      </Grid>
                    )}
                  </Grid>

                  {/* Date and Time Selection */}
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, color: theme.primary }}>
                      Select Date *
                    </Typography>
                    <TextField
                      fullWidth
                      required
                      type="date"
                      value={formData.bookingDate}
                      onChange={(e) => handleFormChange("bookingDate", e.target.value)}
                      InputLabelProps={{
                        shrink: true
                      }}
                      inputProps={{
                        min: new Date().toISOString().split("T")[0]
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 3,
                          bgcolor: 'white',
                          '& .MuiOutlinedInput-notchedOutline': {
                            borderColor: `${theme.primary}30`,
                          },
                          '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: theme.primary,
                          },
                          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: theme.primary,
                            borderWidth: 2,
                          }
                        }
                      }}
                    />
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, color: theme.primary }}>
                      Select Time Slot *
                    </Typography>
                    <FormControl fullWidth required>
                      <Select
                        value={formData.timeSlot}
                        onChange={(e) => handleFormChange("timeSlot", e.target.value)}
                        displayEmpty
                        sx={{
                          borderRadius: 3,
                          bgcolor: 'white',
                          '& .MuiOutlinedInput-notchedOutline': {
                            borderColor: `${theme.primary}30`,
                          },
                          '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: theme.primary,
                          },
                          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: theme.primary,
                            borderWidth: 2,
                          }
                        }}
                      >
                        <MenuItem disabled value="">
                          <em>Select a time slot</em>
                        </MenuItem>
                        {generateTimeSlots().map((time) => (
                          <MenuItem key={time} value={time}>
                            <Stack direction="row" alignItems="center" spacing={2}>
                              <ScheduleIcon fontSize="small" sx={{ color: theme.primary }} />
                              <Typography sx={{ fontWeight: 600 }}>{time}</Typography>
                            </Stack>
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Special Requirements */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, color: theme.primary }}>
                      Special Requirements (Optional)
                    </Typography>
                    <TextField
                      fullWidth
                      multiline
                      rows={4}
                      value={formData.specialRequirements}
                      onChange={(e) =>
                        handleFormChange("specialRequirements", e.target.value)
                      }
                      placeholder="Any special requirements, medical conditions, or notes for the healthcare provider..."
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 3,
                          bgcolor: 'white',
                          '& .MuiOutlinedInput-notchedOutline': {
                            borderColor: `${theme.primary}30`,
                          },
                          '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: theme.primary,
                          },
                          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: theme.primary,
                            borderWidth: 2,
                          }
                        }
                      }}
                    />
                  </Grid>
                </Grid>
              </Fade>
            )}
          </DialogContent>
          
          <DialogActions sx={{ p: 4, pt: 2 }}>
            <Button 
              onClick={() => setOpenDialog(false)} 
              disabled={formLoading}
              size="large"
              sx={{ 
                borderRadius: 3,
                px: 4,
                py: 1.5,
                textTransform: 'none',
                fontWeight: 600
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              variant="contained"
              disabled={!isFormValid() || formLoading}
              size="large"
              sx={{ 
                borderRadius: 3,
                px: 6,
                py: 1.5,
                background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                textTransform: 'none',
                fontWeight: 700,
                fontSize: '1.1rem',
                boxShadow: `0 8px 25px ${theme.primary}40`,
                '&:hover': {
                  background: `linear-gradient(135deg, ${theme.secondary}, ${theme.primary})`,
                  transform: 'translateY(-2px)',
                  boxShadow: `0 12px 35px ${theme.primary}50`,
                },
                '&:disabled': {
                  background: 'grey.300',
                  transform: 'none',
                  boxShadow: 'none'
                }
              }}
            >
              {formLoading ? (
                <Stack direction="row" alignItems="center" spacing={2}>
                  <CircularProgress size={24} color="inherit" />
                  <span>Booking...</span>
                </Stack>
              ) : (
                "Book Appointment"
              )}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Message Dialog for errors and success */}
        <Dialog
          open={messageDialogOpen}
          onClose={() => setMessageDialogOpen(false)}
          maxWidth="xs"
          fullWidth
          aria-labelledby="message-dialog-title"
          aria-describedby="message-dialog-content"
        >
          <DialogTitle id="message-dialog-title" sx={{ color: messageDialogIsError ? theme.error : theme.success }}>
            {messageDialogTitle}
          </DialogTitle>
          <DialogContent dividers>
            <Typography id="message-dialog-content" variant="body1">
              {messageDialogContent}
            </Typography>
          </DialogContent>
          <DialogActions>
            {/* <Button 
              onClick={() => setMessageDialogOpen(false)} 
              color={messageDialogIsError ? "error" : "primary"} 
              sx={{ fontWeight: 700 }}
            >
              OK
            </Button> */}
            <Button
  onClick={() => {
    setMessageDialogOpen(false);
    if (closeBookingDialogOnMessageClose) {
      setOpenDialog(false); // closes the "Book Appointment" dialog
      setCloseBookingDialogOnMessageClose(false); // reset flag
    }
  }}
  color={messageDialogIsError ? "error" : "primary"}
  sx={{ fontWeight: 700 }}
>
  OK
</Button>

          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default HospitalAppointmentBooking;
