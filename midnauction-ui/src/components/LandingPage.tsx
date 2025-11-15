import { Box, Container, Typography, Button, Card, CardContent, Grid, AppBar, Toolbar } from '@mui/material';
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

export function LandingPage() {
  const navigate = useNavigate();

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
                About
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
                Blog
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
                Contact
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
        {/* Spline 3D Interactive Background */}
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
          ></iframe>
        </Box>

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

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Box textAlign="center" mb={8}>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, fontWeight: 700, mb: 2 }}>
            Why Choose Our Platform?
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Built on Midnight Network for maximum privacy and security
          </Typography>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                background: 'linear-gradient(135deg, rgba(121, 40, 202, 0.1) 0%, rgba(30, 30, 30, 0.5) 100%)',
                border: '1px solid rgba(121, 40, 202, 0.2)',
                borderRadius: '16px',
                transition: 'transform 0.3s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-8px)',
                },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #7928ca 0%, #ff0080 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 3,
                  }}
                >
                  <Lock sx={{ fontSize: 32, color: 'white' }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                  Private Bidding
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Bids remain completely private during the submission period. No one can see or influence other bids until the deadline passes.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.1) 0%, rgba(30, 30, 30, 0.5) 100%)',
                border: '1px solid rgba(25, 118, 210, 0.2)',
                borderRadius: '16px',
                transition: 'transform 0.3s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-8px)',
                },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #1976d2 0%, #00bcd4 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 3,
                  }}
                >
                  <Security sx={{ fontSize: 32, color: 'white' }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                  Tamper-Proof
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Built on blockchain with zero-knowledge proofs. Bids cannot be altered, deleted, or manipulated after submission.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.1) 0%, rgba(30, 30, 30, 0.5) 100%)',
                border: '1px solid rgba(76, 175, 80, 0.2)',
                borderRadius: '16px',
                transition: 'transform 0.3s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-8px)',
                },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #4caf50 0%, #8bc34a 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 3,
                  }}
                >
                  <Visibility sx={{ fontSize: 32, color: 'white' }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                  Full Transparency
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  All bids are revealed simultaneously when the deadline passes. The winning bid is automatically selected by the system.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* How It Works Section */}
      <Box sx={{ backgroundColor: 'rgba(30, 30, 30, 0.5)', py: 10 }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={8}>
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, fontWeight: 700, mb: 2 }}>
              How It Works
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Simple, secure, and transparent process
            </Typography>
          </Box>

          <Grid container spacing={6} alignItems="center">
            {/* For Government Agencies */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  p: 4,
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, rgba(121, 40, 202, 0.1) 0%, rgba(30, 30, 30, 0.3) 100%)',
                  border: '1px solid rgba(121, 40, 202, 0.2)',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                  <AccountBalance sx={{ fontSize: 40, color: '#7928ca' }} />
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    For Government Agencies
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  {[
                    { step: '1', text: 'Post your RFP with project details and requirements' },
                    { step: '2', text: 'Set bidding deadline and evaluation criteria' },
                    { step: '3', text: 'All bids are automatically revealed after deadline' },
                    { step: '4', text: 'System selects winner based on your criteria' },
                  ].map((item) => (
                    <Box key={item.step} sx={{ display: 'flex', alignItems: 'start', gap: 2 }}>
                      <Box
                        sx={{
                          minWidth: 40,
                          height: 40,
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #7928ca 0%, #ff0080 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 700,
                          fontSize: '1.2rem',
                        }}
                      >
                        {item.step}
                      </Box>
                      <Typography variant="body1" sx={{ pt: 1 }}>
                        {item.text}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Grid>

            {/* For Businesses */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  p: 4,
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.1) 0%, rgba(30, 30, 30, 0.3) 100%)',
                  border: '1px solid rgba(25, 118, 210, 0.2)',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                  <Business sx={{ fontSize: 40, color: '#1976d2' }} />
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    For Businesses
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  {[
                    { step: '1', text: 'Browse available government RFPs' },
                    { step: '2', text: 'Submit your bid privately before deadline' },
                    { step: '3', text: 'Your bid stays hidden from competitors' },
                    { step: '4', text: 'All bids revealed simultaneously - may the best bid win!' },
                  ].map((item) => (
                    <Box key={item.step} sx={{ display: 'flex', alignItems: 'start', gap: 2 }}>
                      <Box
                        sx={{
                          minWidth: 40,
                          height: 40,
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #1976d2 0%, #00bcd4 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 700,
                          fontSize: '1.2rem',
                        }}
                      >
                        {item.step}
                      </Box>
                      <Typography variant="body1" sx={{ pt: 1 }}>
                        {item.text}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Benefits Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Box textAlign="center" mb={8}>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, fontWeight: 700, mb: 2 }}>
            Built for Trust & Fairness
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Addressing the core challenges in government procurement
          </Typography>
        </Box>

        <Grid container spacing={3}>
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
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'start' }}>
                <Box sx={{ color: '#4caf50', pt: 0.5 }}>{benefit.icon}</Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                    {benefit.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {benefit.description}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, rgba(121, 40, 202, 0.2) 0%, rgba(25, 118, 210, 0.2) 100%)',
          py: 10,
        }}
      >
        <Container maxWidth="md">
          <Box textAlign="center">
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, fontWeight: 700, mb: 3 }}>
              Ready to Get Started?
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 5 }}>
              Join the future of government procurement today
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<Gavel />}
                onClick={() => navigate('/create-auction')}
                sx={{
                  background: 'linear-gradient(135deg, #7928ca 0%, #ff0080 100%)',
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  borderRadius: '12px',
                  textTransform: 'none',
                  fontWeight: 600,
                }}
              >
                Post an RFP
              </Button>
              <Button
                variant="contained"
                size="large"
                startIcon={<Speed />}
                onClick={() => navigate('/join-participant')}
                sx={{
                  background: 'linear-gradient(135deg, #1976d2 0%, #00bcd4 100%)',
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  borderRadius: '12px',
                  textTransform: 'none',
                  fontWeight: 600,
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
