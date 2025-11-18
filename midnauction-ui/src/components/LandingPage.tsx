import { Box, Container, Typography, Button, AppBar, Toolbar } from '@mui/material';
import {
  Security,
  Visibility,
  Speed,
  Gavel,
  Lock,
  CheckCircle,
  ArrowForward,
  AccountBalance,
  Business,
  Menu as MenuIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ServicesSection from './ServicesSection';
import { HowItWorksSection } from './HowItWorksSection';

export function LandingPage() {
  const navigate = useNavigate();
  const [loadSpline, setLoadSpline] = useState(false);

  useEffect(() => {
    // Defer Spline loading to improve initial page load performance
    const timer = setTimeout(() => {
      setLoadSpline(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', overflow: 'hidden', margin: 0, padding: 0 }}>
      {/* Navigation Header */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: 'rgba(18, 18, 18, 0.8)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                fontSize: '1.5rem',
                color: 'white',
                cursor: 'pointer',
                letterSpacing: '-0.02em',
              }}
              onClick={() => navigate('/')}
            >
              VANTIS
            </Typography>
            <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
              <Button
                color="inherit"
                onClick={() => navigate('/')}
                sx={{
                  textTransform: 'none',
                  display: { xs: 'none', md: 'inline-flex' },
                  fontSize: '1rem',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.9)',
                  '&:hover': {
                    color: 'white',
                    backgroundColor: 'transparent',
                  }
                }}
              >
                Home
              </Button>
              <Button
                color="inherit"
                onClick={() => navigate('/join-participant')}
                sx={{
                  textTransform: 'none',
                  display: { xs: 'none', md: 'inline-flex' },
                  fontSize: '1rem',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.9)',
                  '&:hover': {
                    color: 'white',
                    backgroundColor: 'transparent',
                  }
                }}
              >
                Join Auction
              </Button>
              <Button
                color="inherit"
                onClick={() => navigate('/join-auctioneer')}
                sx={{
                  textTransform: 'none',
                  display: { xs: 'none', md: 'inline-flex' },
                  fontSize: '1rem',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.9)',
                  '&:hover': {
                    color: 'white',
                    backgroundColor: 'transparent',
                  }
                }}
              >
                Manage Auction
              </Button>
              <Button
                color="inherit"
                onClick={() => navigate('/create-auction')}
                sx={{
                  textTransform: 'none',
                  display: { xs: 'none', md: 'inline-flex' },
                  fontSize: '1rem',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.9)',
                  '&:hover': {
                    color: 'white',
                    backgroundColor: 'transparent',
                  }
                }}
              >
                Create Auction
              </Button>
              <MenuIcon sx={{ display: { xs: 'block', md: 'none' } }} />
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'radial-gradient(ellipse at center, rgba(121, 40, 202, 0.2) 0%, rgba(18, 18, 18, 0) 70%)',
          pt: { xs: 8, sm: 10 },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 20% 50%, rgba(121, 40, 202, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(25, 118, 210, 0.1) 0%, transparent 50%)
            `,
            pointerEvents: 'none',
          },
        }}
      >
        {/* Spline 3D Interactive Background - Lazy Loaded */}
        {loadSpline && (
          <Box
            sx={{
              position: 'absolute',
              top: '58%',
              left: '55%',
              transform: 'translate(-50%, -50%)',
              width: '120%',
              height: '120%',
              overflow: 'hidden',
              opacity: 0.7,
              pointerEvents: 'all',
              zIndex: 0,
              animation: 'fadeInScale 1.5s ease-out forwards',
              '@keyframes fadeInScale': {
                '0%': {
                  opacity: 0,
                  transform: 'translate(-50%, -50%) scale(0.95)',
                },
                '100%': {
                  opacity: 0.7,
                  transform: 'translate(-50%, -50%) scale(1)',
                },
              },
              '& iframe': {
                pointerEvents: 'auto',
              },
            }}
          >
            <iframe
              src='https://my.spline.design/boxeshover-IquqySxtakKQMWn5ATnxvVAQ/'
              frameBorder='0'
              width='100%'
              height='100%'
              style={{ display: 'block' }}
              loading="lazy"
            ></iframe>
          </Box>
        )}

        {/* Animated moving stars background */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            overflow: 'hidden',
            pointerEvents: 'none',
          }}
        >
          {[...Array(300)].map((_, i) => {
            const randomX = Math.random() * 100;
            const randomY = Math.random() * 100;
            const randomDuration = 20 + Math.random() * 40;
            const randomDelay = Math.random() * 5;
            const randomSize = 1 + Math.random() * 2;

            return (
              <Box
                key={i}
                sx={{
                  position: 'absolute',
                  width: `${randomSize}px`,
                  height: `${randomSize}px`,
                  backgroundColor: 'rgba(255, 255, 255, 0.8)',
                  borderRadius: '50%',
                  top: `${randomY}%`,
                  left: `${randomX}%`,
                  animation: `float ${randomDuration}s linear infinite, twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
                  animationDelay: `${randomDelay}s`,
                  '@keyframes float': {
                    '0%': { transform: 'translateY(0) translateX(0)' },
                    '100%': { transform: 'translateY(-100vh) translateX(20px)' },
                  },
                  '@keyframes twinkle': {
                    '0%, 100%': { opacity: 0.3 },
                    '50%': { opacity: 1 },
                  },
                }}
              />
            );
          })}
        </Box>

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          {/* Badge */}
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              backgroundColor: 'rgba(121, 40, 202, 0.2)',
              border: '1px solid rgba(121, 40, 202, 0.4)',
              borderRadius: '50px',
              px: 3,
              py: 1,
              mb: 4,
            }}
          >
            <Box
              sx={{
                backgroundColor: '#7928ca',
                borderRadius: '50px',
                px: 2,
                py: 0.5,
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'white' }}>
                New
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'white', fontSize: '0.95rem' }}>
              Blockchain-Powered RFP Platform
            </Typography>
          </Box>

          {/* Main Headline */}
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', sm: '3.75rem', md: '4.75rem', lg: '5.25rem' },
              fontWeight: 500,
              lineHeight: 1.2,
              mb: 3,
              color: 'white',
              letterSpacing: '-0.02em',
              fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            }}
          >
            Fair & Transparent Government
            <br />
            Procurement for RFPs.
          </Typography>

          {/* Subheadline */}
          <Typography
            variant="h5"
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              mb: 5,
              maxWidth: '900px',
              mx: 'auto',
              fontSize: { xs: '1.05rem', md: '1.3rem' },
              lineHeight: 1.6,
              fontWeight: 400,
            }}
          >
            Vantis brings transparency & fairness to your procurement process.
          </Typography>

          {/* CTA Buttons */}
          <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForward />}
              onClick={() => navigate('/create-auction')}
              sx={{
                background: '#7928ca',
                px: 4,
                py: 1.75,
                fontSize: '1.05rem',
                borderRadius: '10px',
                textTransform: 'none',
                fontWeight: 500,
                boxShadow: '0 0 30px rgba(121, 40, 202, 0.4)',
                '&:hover': {
                  background: '#6a23b0',
                  boxShadow: '0 0 40px rgba(121, 40, 202, 0.6)',
                },
              }}
            >
              Get in touch
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate('/join-participant')}
              sx={{
                px: 4,
                py: 1.75,
                fontSize: '1.05rem',
                borderRadius: '10px',
                textTransform: 'none',
                fontWeight: 500,
                borderColor: 'rgba(255, 255, 255, 0.3)',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: 'white',
                '&:hover': {
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              View services
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Services Section - Replicating Framer Template Structure */}
      <ServicesSection />

      {/* Features Section - Framer Style */}
      <Box
        component="section"
        sx={{
          width: '100%',
          py: { xs: 10, md: 16 },
          backgroundColor: '#000000',
        }}
      >
        <Container maxWidth="lg">
          {/* Header */}
          <Box
            sx={{
              textAlign: 'center',
              mb: { xs: 6, md: 8 },
              willChange: 'transform',
              opacity: 1,
              transform: 'none',
            }}
          >
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(13, 13, 13, 0.8)',
                border: '1px solid rgb(34, 34, 34)',
                borderRadius: '6px',
                px: 2.5,
                py: 1,
                mb: 4,
              }}
            >
              <Typography
                component="p"
                sx={{
                  fontSize: '12px',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  color: 'white',
                  lineHeight: 1.2,
                  m: 0,
                }}
              >
                Platform Features
              </Typography>
            </Box>

            <Box sx={{ mb: 3 }}>
              <Typography
                component="h2"
                sx={{
                  fontSize: { xs: '36px', md: '56px', lg: '64px' },
                  fontWeight: 700,
                  lineHeight: 1.1,
                  color: 'white',
                  textAlign: 'center',
                  letterSpacing: '-0.02em',
                  m: 0,
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                Why Choose Our Platform?
              </Typography>
            </Box>

            <Box>
              <Typography
                component="p"
                sx={{
                  fontSize: { xs: '16px', md: '18px' },
                  fontWeight: 400,
                  lineHeight: 1.6,
                  color: 'rgba(255, 255, 255, 0.65)',
                  textAlign: 'center',
                  maxWidth: '700px',
                  mx: 'auto',
                  m: 0,
                }}
              >
                Built on Midnight Network for maximum privacy and security
              </Typography>
            </Box>
          </Box>

          {/* Cards Grid */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: { xs: 3, md: 4 },
              width: '100%',
            }}
          >
            {/* Card 1 */}
            <Box
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgb(34, 34, 34)',
                borderRadius: '12px',
                p: { xs: 4, md: 5 },
                display: 'flex',
                flexDirection: 'column',
                gap: 2.5,
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  borderColor: 'rgb(50, 50, 50)',
                },
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '8px',
                  backgroundColor: 'rgba(129, 74, 200, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Lock sx={{ fontSize: 24, color: 'rgb(183, 148, 246)' }} />
              </Box>
              <Typography
                component="h3"
                sx={{
                  fontSize: '20px',
                  fontWeight: 600,
                  color: 'white',
                  lineHeight: 1.3,
                  m: 0,
                }}
              >
                Private Bidding
              </Typography>
              <Typography
                component="p"
                sx={{
                  fontSize: '15px',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.65)',
                  lineHeight: 1.6,
                  m: 0,
                }}
              >
                Bids remain completely private during the submission period. No one can see or influence other bids until the deadline passes.
              </Typography>
            </Box>

            {/* Card 2 */}
            <Box
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgb(34, 34, 34)',
                borderRadius: '12px',
                p: { xs: 4, md: 5 },
                display: 'flex',
                flexDirection: 'column',
                gap: 2.5,
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  borderColor: 'rgb(50, 50, 50)',
                },
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '8px',
                  backgroundColor: 'rgba(129, 74, 200, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Security sx={{ fontSize: 24, color: 'rgb(183, 148, 246)' }} />
              </Box>
              <Typography
                component="h3"
                sx={{
                  fontSize: '20px',
                  fontWeight: 600,
                  color: 'white',
                  lineHeight: 1.3,
                  m: 0,
                }}
              >
                Tamper-Proof
              </Typography>
              <Typography
                component="p"
                sx={{
                  fontSize: '15px',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.65)',
                  lineHeight: 1.6,
                  m: 0,
                }}
              >
                Built on blockchain with zero-knowledge proofs. Bids cannot be altered, deleted, or manipulated after submission.
              </Typography>
            </Box>

            {/* Card 3 */}
            <Box
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgb(34, 34, 34)',
                borderRadius: '12px',
                p: { xs: 4, md: 5 },
                display: 'flex',
                flexDirection: 'column',
                gap: 2.5,
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  borderColor: 'rgb(50, 50, 50)',
                },
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '8px',
                  backgroundColor: 'rgba(129, 74, 200, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Visibility sx={{ fontSize: 24, color: 'rgb(183, 148, 246)' }} />
              </Box>
              <Typography
                component="h3"
                sx={{
                  fontSize: '20px',
                  fontWeight: 600,
                  color: 'white',
                  lineHeight: 1.3,
                  m: 0,
                }}
              >
                Full Transparency
              </Typography>
              <Typography
                component="p"
                sx={{
                  fontSize: '15px',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.65)',
                  lineHeight: 1.6,
                  m: 0,
                }}
              >
                All bids are revealed simultaneously when the deadline passes. The winning bid is automatically selected by the system.
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* How It Works Section - New Framer-Style Layout */}
      <HowItWorksSection />

      {/* Benefits Section - Framer Style */}
      <Box
        component="section"
        sx={{
          width: '100%',
          py: { xs: 10, md: 16 },
          backgroundColor: '#000000',
        }}
      >
        <Container maxWidth="lg">
          {/* Header */}
          <Box
            sx={{
              textAlign: 'center',
              mb: { xs: 6, md: 8 },
              willChange: 'transform',
              opacity: 1,
              transform: 'none',
            }}
          >
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(13, 13, 13, 0.8)',
                border: '1px solid rgb(34, 34, 34)',
                borderRadius: '6px',
                px: 2.5,
                py: 1,
                mb: 4,
              }}
            >
              <Typography
                component="p"
                sx={{
                  fontSize: '12px',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  color: 'white',
                  lineHeight: 1.2,
                  m: 0,
                }}
              >
                Benefits
              </Typography>
            </Box>

            <Box sx={{ mb: 3 }}>
              <Typography
                component="h2"
                sx={{
                  fontSize: { xs: '36px', md: '56px', lg: '64px' },
                  fontWeight: 700,
                  lineHeight: 1.1,
                  color: 'white',
                  textAlign: 'center',
                  letterSpacing: '-0.02em',
                  m: 0,
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                Built for Trust & Fairness
              </Typography>
            </Box>

            <Box>
              <Typography
                component="p"
                sx={{
                  fontSize: { xs: '16px', md: '18px' },
                  fontWeight: 400,
                  lineHeight: 1.6,
                  color: 'rgba(255, 255, 255, 0.65)',
                  textAlign: 'center',
                  maxWidth: '700px',
                  mx: 'auto',
                  m: 0,
                }}
              >
                Addressing the core challenges in government procurement
              </Typography>
            </Box>
          </Box>

          {/* Benefits Grid */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
              gap: { xs: 3, md: 4 },
              width: '100%',
            }}
          >
            {[
              {
                icon: <CheckCircle />,
                title: 'No Bid Rigging',
                description: 'Companies cannot see or undercut each other\'s bids',
              },
              {
                icon: <CheckCircle />,
                title: 'Complete Audit Trail',
                description: 'Every action is recorded on the blockchain permanently',
              },
              {
                icon: <CheckCircle />,
                title: 'Automated Winner Selection',
                description: 'No manual intervention - criteria-based automatic selection',
              },
              {
                icon: <CheckCircle />,
                title: 'Cost Effective',
                description: 'Reduce administrative overhead with automated processes',
              },
              {
                icon: <CheckCircle />,
                title: 'Legal Compliance',
                description: 'Meet procurement regulations with verifiable processes',
              },
              {
                icon: <CheckCircle />,
                title: 'Time Efficient',
                description: 'Streamlined process from posting to winner selection',
              },
            ].map((benefit, index) => (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  gap: 2,
                  alignItems: 'flex-start',
                  p: { xs: 3, md: 4 },
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgb(34, 34, 34)',
                  borderRadius: '12px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderColor: 'rgb(50, 50, 50)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 24,
                    height: 24,
                    flexShrink: 0,
                    color: 'rgb(183, 148, 246)',
                    mt: 0.5,
                  }}
                >
                  {benefit.icon}
                </Box>
                <Box>
                  <Typography
                    component="h3"
                    sx={{
                      fontSize: '18px',
                      fontWeight: 600,
                      color: 'white',
                      lineHeight: 1.3,
                      mb: 1,
                    }}
                  >
                    {benefit.title}
                  </Typography>
                  <Typography
                    component="p"
                    sx={{
                      fontSize: '15px',
                      fontWeight: 400,
                      color: 'rgba(255, 255, 255, 0.65)',
                      lineHeight: 1.6,
                      m: 0,
                    }}
                  >
                    {benefit.description}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* CTA Section - Framer Style */}
      <Box
        component="section"
        sx={{
          width: '100%',
          py: { xs: 12, md: 16 },
          backgroundColor: '#000000',
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(ellipse at center, rgba(129, 74, 200, 0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          },
        }}
      >
        <Container maxWidth="md">
          <Box
            sx={{
              textAlign: 'center',
              position: 'relative',
              zIndex: 1,
            }}
          >
            {/* Badge */}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(13, 13, 13, 0.8)',
                border: '1px solid rgb(34, 34, 34)',
                borderRadius: '6px',
                px: 2.5,
                py: 1,
                mb: 4,
              }}
            >
              <Typography
                component="p"
                sx={{
                  fontSize: '12px',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  color: 'white',
                  lineHeight: 1.2,
                  m: 0,
                }}
              >
                Get Started
              </Typography>
            </Box>

            {/* Heading */}
            <Box sx={{ mb: 3 }}>
              <Typography
                component="h2"
                sx={{
                  fontSize: { xs: '36px', md: '56px', lg: '64px' },
                  fontWeight: 700,
                  lineHeight: 1.1,
                  color: 'white',
                  textAlign: 'center',
                  letterSpacing: '-0.02em',
                  m: 0,
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                Ready to Get Started?
              </Typography>
            </Box>

            {/* Subheading */}
            <Box sx={{ mb: 6 }}>
              <Typography
                component="p"
                sx={{
                  fontSize: { xs: '16px', md: '18px' },
                  fontWeight: 400,
                  lineHeight: 1.6,
                  color: 'rgba(255, 255, 255, 0.65)',
                  textAlign: 'center',
                  maxWidth: '600px',
                  mx: 'auto',
                  m: 0,
                  mb: 6,
                }}
              >
                Join the future of government procurement today
              </Typography>
            </Box>

            {/* CTA Buttons */}
            <Box
              sx={{
                display: 'flex',
                gap: 3,
                justifyContent: 'center',
                flexWrap: 'wrap',
                alignItems: 'center',
              }}
            >
              <Button
                variant="contained"
                size="large"
                startIcon={<Gavel />}
                onClick={() => navigate('/create-auction')}
                sx={{
                  backgroundColor: 'rgba(129, 74, 200, 1)',
                  color: 'white',
                  px: 5,
                  py: 2,
                  fontSize: '16px',
                  borderRadius: '8px',
                  textTransform: 'none',
                  fontWeight: 600,
                  border: '1px solid rgba(129, 74, 200, 0.5)',
                  boxShadow: '0 4px 20px rgba(129, 74, 200, 0.3)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(129, 74, 200, 0.9)',
                    borderColor: 'rgba(129, 74, 200, 0.7)',
                    boxShadow: '0 6px 30px rgba(129, 74, 200, 0.4)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                Post an RFP
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<Speed />}
                onClick={() => navigate('/join-participant')}
                sx={{
                  backgroundColor: 'transparent',
                  color: 'white',
                  px: 5,
                  py: 2,
                  fontSize: '16px',
                  borderRadius: '8px',
                  textTransform: 'none',
                  fontWeight: 600,
                  border: '1px solid rgb(34, 34, 34)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderColor: 'rgb(50, 50, 50)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                Submit a Bid
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
