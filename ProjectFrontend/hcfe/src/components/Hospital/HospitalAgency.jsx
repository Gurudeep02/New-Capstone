import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  CircularProgress,
  Box,
  Alert,
  Grid,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Badge,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Skeleton,
  Fade,
  Collapse,
  IconButton,
  Tooltip,
  Stack,
  Slide,
  Zoom,
  Backdrop,
  LinearProgress,
  ButtonBase
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Business as BusinessIcon,
  Policy as PolicyIcon,
  LocalHospital as HospitalIcon,
  Assignment as AssignmentIcon,
  AttachMoney as MoneyIcon,
  CalendarToday as CalendarIcon,
  Security as SecurityIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Refresh as RefreshIcon,
  KeyboardArrowDown as ArrowDownIcon,
  Visibility as VisibilityIcon,
  TrendingUp as TrendingUpIcon,
  Shield as ShieldIcon,
  AccountBalance as BankIcon
} from '@mui/icons-material';

// Set this to your Spring Boot backend endpoint
const BASE_URL = 'http://localhost:9090/HospitalAdmin';

const HospitalAgenciesDashboard = ({ hospitalId = 'HOSP001' }) => {
  const [agencies, setAgencies] = useState([]);
  const [policies, setPolicies] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [loadingPolicies, setLoadingPolicies] = useState({});
  const [animateCards, setAnimateCards] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
    
    // Fetch policies when accordion is expanded
    if (isExpanded && panel) {
      const agency = agencies.find(a => a.agencyId === panel);
      if (agency && agency.policies && !policies[panel]) {
        fetchAgencyPolicies(panel, agency.policies);
      }
    }
  };

  // Fetch individual policy details by policy ID
  const fetchPolicyDetails = async (policyId) => {
    try {
      const response = await fetch(`${BASE_URL}/policy/${policyId}`, {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          // Add authentication headers if needed
          // 'Authorization': `Bearer ${token}`
        },
      });

      if (response.status === 404) {
        console.warn(`Policy ${policyId} not found`);
        return null;
      }

      if (!response.ok) {
        throw new Error(`Failed to fetch policy ${policyId}: ${response.status} ${response.statusText}`);
      }

      const policyData = await response.json();
      console.log(`Fetched policy ${policyId}:`, policyData);
      return policyData;
    } catch (err) {
      console.error(`Error fetching policy ${policyId}:`, err);
      return null;
    }
  };

  // Fetch all policies for an agency
  const fetchAgencyPolicies = async (agencyId, policyIds) => {
    if (!policyIds || policyIds.length === 0) {
      setPolicies(prev => ({ ...prev, [agencyId]: [] }));
      return;
    }

    setLoadingPolicies(prev => ({ ...prev, [agencyId]: true }));

    try {
      console.log(`Fetching ${policyIds.length} policies for agency ${agencyId}:`, policyIds);
      
      // Fetch all policies in parallel
      const policyPromises = policyIds.map(id => fetchPolicyDetails(id));
      const policyResults = await Promise.all(policyPromises);
      
      // Filter out null results (policies that failed to fetch)
      const validPolicies = policyResults.filter(policy => policy !== null);
      
      console.log(`Successfully fetched ${validPolicies.length}/${policyIds.length} policies for agency ${agencyId}`);
      
      setPolicies(prev => ({
        ...prev,
        [agencyId]: validPolicies
      }));

    } catch (err) {
      console.error(`Error fetching policies for agency ${agencyId}:`, err);
      setPolicies(prev => ({
        ...prev,
        [agencyId]: []
      }));
    } finally {
      setLoadingPolicies(prev => ({ ...prev, [agencyId]: false }));
    }
  };

  // Fetch agencies from the hospital
  useEffect(() => {
    async function fetchAgencies() {
      setLoading(true);
      setError(null);
      setAgencies([]);
      
      try {
        console.log(`Fetching agencies for hospital: ${hospitalId}`);
        const url = `${BASE_URL}/agencies/byHospitalId/${hospitalId}`;
        const response = await fetch(url, {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            // Add authentication headers if needed
            // 'Authorization': `Bearer ${token}`
          },
        });

        if (response.status === 204) {
          console.log('No agencies found (204 No Content)');
          setAgencies([]);
          setLoading(false);
          return;
        }

        if (!response.ok) {
          throw new Error(`Failed to fetch agencies: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        
        if (!Array.isArray(data)) {
          throw new Error('API did not return an array of agencies');
        }

        console.log(`Fetched ${data.length} agencies:`, data);
        setAgencies(data);
        
        // Trigger card animations after data loads
        setTimeout(() => setAnimateCards(true), 100);
        
      } catch (err) {
        console.error('Error fetching agencies:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (hospitalId) {
      fetchAgencies();
    }
  }, [hospitalId]);

  // Helper function to format currency
  const formatCurrency = (amount, currency = 'INR') => {
    if (amount === null || amount === undefined) return 'N/A';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Helper function to format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-IN');
    } catch {
      return 'Invalid Date';
    }
  };

  // Helper function to get status color
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active': return 'success';
      case 'inactive': return 'error';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  // Refresh function with animation
  const handleRefresh = async () => {
    setRefreshing(true);
    setAnimateCards(false);
    
    // Simulate refresh delay for better UX
    setTimeout(() => {
      window.location.reload();
    }, 800);
  };

  // Animated loading component
  const AnimatedLoader = () => (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Backdrop open={true} sx={{ bgcolor: 'rgba(255, 182, 193, 0.15)', zIndex: 1 }}>
        <Box textAlign="center">
          <Zoom in timeout={600}>
            <Box>
              <CircularProgress 
                size={80} 
                thickness={3}
                sx={{ 
                  mb: 3,
                  color: '#E91E63',
                  '& .MuiCircularProgress-circle': {
                    strokeLinecap: 'round',
                  }
                }} 
              />
            </Box>
          </Zoom>
          <Slide direction="up" in timeout={800}>
            <Box>
              <Typography variant="h5" fontWeight="600" sx={{ mb: 1, color: '#E91E63' }}>
                Loading Hospital Data
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                Fetching agencies for Hospital ID: {hospitalId}
              </Typography>
              <LinearProgress 
                sx={{ 
                  width: 200,
                  mx: 'auto',
                  borderRadius: 2,
                  height: 6,
                  bgcolor: 'rgba(233, 30, 99, 0.1)',
                  '& .MuiLinearProgress-bar': {
                    bgcolor: '#E91E63'
                  }
                }} 
              />
            </Box>
          </Slide>
        </Box>
      </Backdrop>
    </Container>
  );

  if (loading) {
    return <AnimatedLoader />;
  }

  if (error) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Slide direction="down" in timeout={600}>
          <Alert 
            severity="error" 
            sx={{ 
              mb: 2,
              borderRadius: 3,
              boxShadow: 3,
              bgcolor: 'rgba(244, 67, 54, 0.1)',
              border: '1px solid rgba(244, 67, 54, 0.3)',
              '& .MuiAlert-icon': {
                fontSize: 28,
                color: '#E91E63'
              }
            }}
            action={
              <Zoom in timeout={800}>
                <IconButton
                  onClick={handleRefresh}
                  disabled={refreshing}
                  sx={{ color: '#E91E63' }}
                >
                  <RefreshIcon />
                </IconButton>
              </Zoom>
            }
          >
            <Typography variant="h6" component="div" gutterBottom sx={{ color: '#E91E63' }}>
              Error Loading Data
            </Typography>
            <Typography variant="body2">{error}</Typography>
          </Alert>
        </Slide>
        
        <Fade in timeout={1000}>
          <Paper 
            elevation={4} 
            sx={{ 
              p: 4, 
              mt: 2, 
              borderRadius: 3,
              background: 'linear-gradient(135deg, #FCE4EC 0%, #F8BBD9 100%)'
            }}
          >
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: '#E91E63' }}>
              <ErrorIcon sx={{ mr: 1, fontSize: 28 }} />
              Troubleshooting Information
            </Typography>
            <Stack spacing={2}>
              <Typography variant="body2">
                <strong>API Base URL:</strong> {BASE_URL}
              </Typography>
              <Typography variant="body2">
                <strong>Hospital ID:</strong> {hospitalId}
              </Typography>
              <Typography variant="body2">
                <strong>Expected API Endpoints:</strong>
              </Typography>
              <Box component="ul" sx={{ pl: 2, m: 0 }}>
                <Typography component="li" variant="body2">
                  GET {BASE_URL}/agencies/byHospitalId/{hospitalId}
                </Typography>
                <Typography component="li" variant="body2">
                  GET {BASE_URL}/policy/{'{policyId}'}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Fade>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Animated Header */}
      <Slide direction="down" in timeout={600}>
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Zoom in timeout={800}>
            <Avatar
              sx={{
                bgcolor: '#E91E63',
                width: 80,
                height: 80,
                mx: 'auto',
                mb: 2,
                boxShadow: 4,
                background: 'linear-gradient(45deg, #E91E63 30%, #F06292 90%)'
              }}
            >
              <HospitalIcon sx={{ fontSize: 40 }} />
            </Avatar>
          </Zoom>
          
          <Fade in timeout={1200}>
            <Typography 
              variant="h4" 
              fontWeight="bold" 
              color="text.primary" 
              gutterBottom
              sx={{
                background: 'linear-gradient(45deg, #E91E63 30%, #F06292 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Hospital Agencies Dashboard
            </Typography>
          </Fade>
          
          <Slide direction="up" in timeout={1000}>
            <Box>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Managing {agencies.length} agencies with their policies & packages
              </Typography>
              <Chip 
                label={`Hospital ID: ${hospitalId}`} 
                sx={{ 
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  px: 2,
                  py: 1,
                  bgcolor: '#E91E63',
                  color: 'white',
                  '&:hover': {
                    bgcolor: '#AD1457'
                  }
                }}
              />
            </Box>
          </Slide>         
        </Box>
      </Slide>

      {agencies.length === 0 ? (
        <Zoom in timeout={800}>
          <Paper
            elevation={3}
            sx={{
              p: 6,
              textAlign: 'center',
              borderRadius: 4,
              background: 'linear-gradient(135deg, #FCE4EC 0%, #F8BBD9 100%)'
            }}
          >
            <HospitalIcon sx={{ fontSize: 80, color: '#E91E63', mb: 2 }} />
            <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ color: '#E91E63' }}>
              No Agencies Found
            </Typography>
            <Typography variant="body1" color="text.secondary">
              No agencies are currently associated with Hospital ID: {hospitalId}
            </Typography>
          </Paper>
        </Zoom>
      ) : (
        <Box sx={{ width: '100%' }}>
          {agencies.map((agency, index) => {
            const agencyId = agency.agencyId || agency.id;
            const agencyPolicies = policies[agencyId] || [];
            const isLoadingPolicies = loadingPolicies[agencyId];
            const policyCount = agency.policies ? agency.policies.length : 0;
            
            return (
              <Box key={agencyId} sx={{ mb: 3 }}>
                <Slide 
                  direction="up" 
                  in={animateCards} 
                  timeout={600 + index * 200}
                  style={{ transitionDelay: animateCards ? `${index * 100}ms` : '0ms' }}
                >
                  <Card 
                    elevation={hoveredCard === agencyId ? 8 : 3} 
                    onMouseEnter={() => setHoveredCard(agencyId)}
                    onMouseLeave={() => setHoveredCard(null)}
                    sx={{ 
                      borderRadius: 3, 
                      overflow: 'hidden',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      transform: hoveredCard === agencyId ? 'translateY(-8px) scale(1.01)' : 'translateY(0) scale(1)',
                      background: hoveredCard === agencyId 
                        ? 'linear-gradient(135deg, #E91E63 0%, #F06292 100%)'
                        : 'linear-gradient(135deg, #FCE4EC 0%, #F8BBD9 100%)',
                      '&:hover': {
                        '& .agency-avatar': {
                          transform: 'scale(1.2) rotate(5deg)'
                        },
                        '& .agency-name': {
                          color: hoveredCard === agencyId ? 'white' : 'inherit'
                        },
                        '& .agency-details': {
                          color: hoveredCard === agencyId ? 'rgba(255,255,255,0.9)' : 'inherit'
                        }
                      }
                    }}
                  >
                    <Accordion
                      expanded={expanded === agencyId}
                      onChange={handleAccordionChange(agencyId)}
                      sx={{ 
                        boxShadow: 'none', 
                        background: 'transparent',
                        width: '100%',
                        '&:before': { display: 'none' },
                        '&.Mui-expanded': {
                          margin: 0
                        }
                      }}
                    >
                      <AccordionSummary
                        expandIcon={
                          <ExpandMoreIcon 
                            sx={{ 
                              color: hoveredCard === agencyId ? 'white' : '#E91E63',
                              transition: 'all 0.3s ease',
                              transform: expanded === agencyId ? 'rotate(180deg)' : 'rotate(0deg)'
                            }} 
                          />
                        }
                        sx={{
                          minHeight: 80,
                          px: 3,
                          width: '100%',
                          '& .MuiAccordionSummary-content': {
                            alignItems: 'center',
                            py: 2,
                            width: '100%'
                          }
                        }}
                      >
                        <Box display="flex" alignItems="center" width="100%">
                          <Avatar
                            className="agency-avatar"
                            sx={{
                              bgcolor: hoveredCard === agencyId ? 'rgba(255,255,255,0.2)' : '#E91E63',
                              mr: 3,
                              width: 60,
                              height: 60,
                              boxShadow: 3,
                              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                              backdropFilter: 'blur(10px)'
                            }}
                          >
                            <BusinessIcon sx={{ fontSize: 28 }} />
                          </Avatar>
                          
                          <Box flex={1}>
                            <Typography 
                              variant="h5" 
                              fontWeight="bold" 
                              gutterBottom
                              className="agency-name"
                              sx={{ 
                                transition: 'color 0.3s ease',
                                mb: 1,
                                color: hoveredCard === agencyId ? 'white' : '#E91E63'
                              }}
                            >
                              {agency.name || `Agency ${agencyId}`}
                            </Typography>
                            <Typography 
                              variant="body1" 
                              className="agency-details"
                              sx={{ 
                                transition: 'color 0.3s ease',
                                mb: 0.5,
                                color: hoveredCard === agencyId ? 'rgba(255,255,255,0.9)' : 'text.primary'
                              }}
                            >
                              Agency ID: {agencyId}
                            </Typography>
                            {agency.contactPerson && (
                              <Typography 
                                variant="body2" 
                                className="agency-details"
                                sx={{ 
                                  transition: 'color 0.3s ease',
                                  opacity: 0.8,
                                  color: hoveredCard === agencyId ? 'rgba(255,255,255,0.8)' : 'text.secondary'
                                }}
                              >
                                Contact: {agency.contactPerson}
                              </Typography>
                            )}
                          </Box>
                          
                          <Box display="flex" alignItems="center" gap={2}>
                            <Zoom in timeout={800 + index * 100}>
                              <Badge
                                badgeContent={policyCount}
                                sx={{
                                  '& .MuiBadge-badge': {
                                    fontSize: '0.9rem',
                                    height: 24,
                                    minWidth: 24,
                                    fontWeight: 'bold',
                                    bgcolor: '#FF4081',
                                    color: 'white',
                                    animation: policyCount > 0 ? 'pulse 2s infinite' : 'none',
                                    '@keyframes pulse': {
                                      '0%': { transform: 'scale(1)' },
                                      '50%': { transform: 'scale(1.1)' },
                                      '100%': { transform: 'scale(1)' }
                                    }
                                  }
                                }}
                              >
                                <Chip
                                  icon={<PolicyIcon />}
                                  label={`${policyCount} Policies`}
                                  size="medium"
                                  sx={{ 
                                    fontWeight: '600',
                                    px: 2,
                                    py: 1,
                                    fontSize: '0.9rem',
                                    transition: 'all 0.3s ease',
                                    bgcolor: hoveredCard === agencyId ? 'rgba(255,255,255,0.2)' : '#E91E63',
                                    color: hoveredCard === agencyId ? 'white' : 'white',
                                    backdropFilter: hoveredCard === agencyId ? 'blur(10px)' : 'none',
                                    '&:hover': {
                                      bgcolor: hoveredCard === agencyId ? 'rgba(255,255,255,0.3)' : '#AD1457'
                                    }
                                  }}
                                />
                              </Badge>
                            </Zoom>
                          </Box>
                        </Box>
                      </AccordionSummary>
                      
                      <AccordionDetails sx={{ p: 0, width: '100%' }}>
                        <Collapse in={expanded === agencyId} timeout={600}>
                          <Box 
                            sx={{ 
                              bgcolor: 'rgba(255,255,255,0.95)', 
                              p: 4,
                              backdropFilter: 'blur(10px)',
                              width: '100%'
                            }}
                          >
                            {isLoadingPolicies ? (
                              <Box display="flex" justifyContent="center" alignItems="center" py={4}>
                                <CircularProgress size={40} thickness={4} sx={{ mr: 2, color: '#E91E63' }} />
                                <Typography variant="h6" fontWeight="500" sx={{ color: '#E91E63' }}>Loading policy details...</Typography>
                              </Box>
                            ) : agencyPolicies.length === 0 ? (
                              <Zoom in timeout={400}>
                                <Alert 
                                  severity="info" 
                                  sx={{ 
                                    borderRadius: 3,
                                    boxShadow: 2,
                                    bgcolor: 'rgba(233, 30, 99, 0.1)',
                                    border: '1px solid rgba(233, 30, 99, 0.3)',
                                    '& .MuiAlert-icon': {
                                      color: '#E91E63'
                                    }
                                  }}
                                >
                                  <Typography variant="h6" gutterBottom sx={{ color: '#E91E63' }}>
                                    No Policy Details Available
                                  </Typography>
                                  {agency.policies && agency.policies.length > 0 ? (
                                    <Typography variant="body1">
                                      Found {agency.policies.length} policy IDs but unable to fetch details.
                                    </Typography>
                                  ) : (
                                    <Typography variant="body1">
                                      No policies are associated with this agency.
                                    </Typography>
                                  )}
                                </Alert>
                              </Zoom>
                            ) : (
                              <Grid container spacing={3}>
                                {agencyPolicies.map((policy, policyIndex) => (
                                  <Grid item xs={12} md={6} lg={4} key={policy.id}>
                                    <Zoom 
                                      in 
                                      timeout={400 + policyIndex * 100}
                                      style={{ transitionDelay: `${policyIndex * 50}ms` }}
                                    >
                                      <Card
                                        elevation={4}
                                        sx={{
                                          borderRadius: 3,
                                          background: 'linear-gradient(135deg, #E91E63 0%, #F06292 100%)',
                                          color: 'white',
                                          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                          '&:hover': {
                                            transform: 'translateY(-8px) scale(1.03)',
                                            boxShadow: 6,
                                            '& .policy-avatar': {
                                              transform: 'scale(1.2) rotate(10deg)'
                                            }
                                          }
                                        }}
                                      >
                                        <CardContent sx={{ p: 3 }}>
                                          {/* Policy Header */}
                                          <Box display="flex" alignItems="center" mb={3}>
                                            <Avatar
                                              className="policy-avatar"
                                              sx={{
                                                bgcolor: 'rgba(255,255,255,0.2)',
                                                mr: 2,
                                                width: 50,
                                                height: 50,
                                                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                                backdropFilter: 'blur(10px)'
                                              }}
                                            >
                                              <ShieldIcon sx={{ fontSize: 24 }} />
                                            </Avatar>
                                            <Box>
                                              <Typography variant="h6" fontWeight="bold" gutterBottom>
                                                {policy.name || 'Unnamed Policy'}
                                              </Typography>
                                              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                                                ID: {policy.id}
                                              </Typography>
                                            </Box>
                                          </Box>
                                          
                                          {/* Policy Status */}
                                          {policy.status && (
                                            <Box mb={2}>
                                              <Chip 
                                                label={policy.status}
                                                color={getStatusColor(policy.status)}
                                                size="small"
                                                icon={policy.status?.toLowerCase() === 'active' ? <CheckCircleIcon /> : undefined}
                                                sx={{ 
                                                  fontWeight: 'bold',
                                                  bgcolor: 'rgba(255,255,255,0.2)',
                                                  backdropFilter: 'blur(10px)'
                                                }}
                                              />
                                            </Box>
                                          )}

                                          {/* Policy Description */}
                                          {policy.description && (
                                            <Typography 
                                              variant="body2" 
                                              sx={{ 
                                                mb: 3, 
                                                fontStyle: 'italic',
                                                opacity: 0.9,
                                                lineHeight: 1.6
                                              }}
                                            >
                                              {policy.description}
                                            </Typography>
                                          )}

                                          {/* Coverage Information */}
                                          {policy.coverage && (
                                            <Box display="flex" alignItems="center" mb={2}>
                                              <SecurityIcon sx={{ mr: 1.5, fontSize: 20 }} />
                                              <Typography variant="body1" fontWeight="600">
                                                Coverage: {formatCurrency(policy.coverage.amount, policy.coverage.currency)}
                                              </Typography>
                                            </Box>
                                          )}

                                          {/* Validity Period */}
                                          {(policy.validFrom || policy.validTo) && (
                                            <Box display="flex" alignItems="center" mb={2}>
                                              <CalendarIcon sx={{ mr: 1.5, fontSize: 20 }} />
                                              <Typography variant="body2">
                                                Valid: {formatDate(policy.validFrom)} - {formatDate(policy.validTo)}
                                              </Typography>
                                            </Box>
                                          )}
                                          
                                          <Divider sx={{ my: 2, bgcolor: 'rgba(255,255,255,0.3)' }} />
                                          
                                          {/* Packages */}
                                          <Typography
                                            variant="h6"
                                            fontWeight="600"
                                            sx={{ 
                                              mb: 2, 
                                              display: 'flex', 
                                              alignItems: 'center'
                                            }}
                                          >
                                            <AssignmentIcon sx={{ fontSize: 20, mr: 1 }} />
                                            Packages ({policy.packages ? policy.packages.length : 0})
                                          </Typography>
                                          
                                          {!policy.packages || policy.packages.length === 0 ? (
                                            <Typography variant="body2" sx={{ fontStyle: 'italic', opacity: 0.8 }}>
                                              No packages available
                                            </Typography>
                                          ) : (
                                            <List dense sx={{ py: 0 }}>
                                              {policy.packages.map((pkg, pkgIndex) => (
                                                <Slide
                                                  key={pkg.packageId || pkgIndex}
                                                  direction="right"
                                                  in
                                                  timeout={300 + pkgIndex * 100}
                                                  style={{ transitionDelay: `${pkgIndex * 50}ms` }}
                                                >
                                                  <ListItem
                                                    sx={{
                                                      px: 2,
                                                      py: 1.5,
                                                      borderRadius: 2,
                                                      mb: 1,
                                                      bgcolor: 'rgba(255,255,255,0.1)',
                                                      backdropFilter: 'blur(10px)',
                                                      transition: 'all 0.3s ease',
                                                      '&:hover': {
                                                        bgcolor: 'rgba(255,255,255,0.2)',
                                                        transform: 'translateX(8px)'
                                                      }
                                                    }}
                                                  >
                                                    <ListItemIcon sx={{ minWidth: 40 }}>
                                                      <Box
                                                        sx={{
                                                          width: 14,
                                                          height: 14,
                                                          borderRadius: '50%',
                                                          bgcolor: pkg.isActive ? '#4caf50' : 'rgba(255,255,255,0.5)',
                                                          transition: 'all 0.3s ease',
                                                          boxShadow: pkg.isActive ? '0 0 8px rgba(76, 175, 80, 0.6)' : 'none'
                                                        }}
                                                      />
                                                    </ListItemIcon>
                                                    <ListItemText
                                                      primary={
                                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                                          <Typography variant="body1" fontWeight={600}>
                                                            {pkg.name || `Package ${pkgIndex + 1}`}
                                                          </Typography>
                                                          {pkg.pricing && (
                                                            <Box display="flex" alignItems="center">
                                                              <MoneyIcon sx={{ fontSize: 18, mr: 0.5 }} />
                                                              <Typography variant="body2" fontWeight="bold">
                                                                {formatCurrency(pkg.pricing.offerPrice || pkg.pricing.mrp, pkg.pricing.currency)}
                                                              </Typography>
                                                            </Box>
                                                          )}
                                                        </Box>
                                                      }
                                                      secondary={
                                                        <Box sx={{ mt: 1 }}>
                                                          {pkg.description && (
                                                            <Typography variant="body2" display="block" sx={{ opacity: 0.9, mb: 0.5 }}>
                                                              {pkg.description}
                                                            </Typography>
                                                          )}
                                                          <Box display="flex" gap={1} flexWrap="wrap">
                                                            {pkg.pricing && pkg.pricing.discount && (
                                                              <Chip
                                                                label={`${pkg.pricing.discount}% OFF`}
                                                                size="small"
                                                                sx={{
                                                                  bgcolor: '#FF4081',
                                                                  color: 'white',
                                                                  fontWeight: 'bold',
                                                                  fontSize: '0.7rem'
                                                                }}
                                                              />
                                                            )}
                                                            {pkg.eligibility && (
                                                              <Chip
                                                                label={`Eligibility: ${pkg.eligibility}`}
                                                                size="small"
                                                                sx={{
                                                                  bgcolor: 'rgba(255,255,255,0.2)',
                                                                  color: 'white',
                                                                  fontSize: '0.7rem'
                                                                }}
                                                              />
                                                            )}
                                                          </Box>
                                                        </Box>
                                                      }
                                                    />
                                                  </ListItem>
                                                </Slide>
                                              ))}
                                            </List>
                                          )}
                                        </CardContent>
                                      </Card>
                                    </Zoom>
                                  </Grid>
                                ))}
                              </Grid>
                            )}
                          </Box>
                        </Collapse>
                      </AccordionDetails>
                    </Accordion>
                  </Card>
                </Slide>
              </Box>
            );
          })}
        </Box>
      )}

      {/* Floating Action Button for Quick Actions */}
      <Zoom in timeout={2000}>
        <Box
          sx={{
            position: 'fixed',
            bottom: 32,
            right: 32,
            zIndex: 1000
          }}
        >
          <Tooltip title="Quick Actions">
            <ButtonBase
              sx={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: 'linear-gradient(45deg, #E91E63, #F06292)',
                color: 'white',
                boxShadow: 4,
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.1)',
                  boxShadow: 6,
                  background: 'linear-gradient(45deg, #AD1457, #E91E63)'
                }
              }}
            >
              <TrendingUpIcon sx={{ fontSize: 28 }} />
            </ButtonBase>
          </Tooltip>
        </Box>
      </Zoom>
    </Container>
  );
};

export default HospitalAgenciesDashboard;