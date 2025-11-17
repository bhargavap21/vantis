import { Box, Container, Typography } from '@mui/material';
import { CheckCircle, Schedule, People, CalendarToday } from '@mui/icons-material';

export function HowItWorksSection() {
  return (
    <Box
      component="section"
      sx={{
        backgroundColor: '#000000',
        py: { xs: 8, md: 12, lg: 16 },
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        {/* Centered Header Content */}
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 10 }, px: { xs: 2, sm: 0 } }}>
          {/* Eyebrow Pill */}
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '50px',
              px: 3,
              py: 1,
              mb: 3,
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
              }}
            >
              How It Works
            </Typography>
          </Box>

          {/* Main Heading */}
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' },
              fontWeight: 700,
              lineHeight: 1.2,
              color: 'white',
              mb: 3,
              letterSpacing: '-0.02em',
            }}
          >
            Simple, Secure, and
            <br />
            Transparent Process
          </Typography>

          {/* Supporting Paragraph */}
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              fontSize: { xs: '1rem', md: '1.125rem' },
              lineHeight: 1.7,
              maxWidth: '700px',
              mx: 'auto',
            }}
          >
            Our platform streamlines procurement for both government agencies and businesses, ensuring fair competition and complete transparency throughout the bidding process.
          </Typography>
        </Box>

        {/* Two-Column Layout */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '45% 55%' },
            gap: { xs: 6, md: 8 },
            alignItems: 'center',
          }}
        >
          {/* Left Column: Task List UI Mockup */}
          <Box
            sx={{
              position: 'relative',
              borderRadius: '24px',
              background: 'rgba(20, 20, 20, 0.9)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              p: { xs: 3, md: 4 },
              minHeight: { xs: '400px', md: '500px' },
              backdropFilter: 'blur(10px)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
            }}
          >
            {/* Header Tabs */}
            <Box sx={{ display: 'flex', gap: 2, mb: 3, borderBottom: '1px solid rgba(255, 255, 255, 0.1)', pb: 2 }}>
              <Typography sx={{ color: 'white', fontSize: '0.9rem', fontWeight: 600 }}>
                All Tasks
              </Typography>
              <Typography sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.9rem' }}>
                Waiting for approval
              </Typography>
            </Box>

            {/* Progress Bar */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography sx={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.5)' }}>
                  —
                </Typography>
                <Typography sx={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.5)' }}>
                  70% prepared
                </Typography>
              </Box>
              <Box sx={{ height: '4px', borderRadius: '2px', background: 'rgba(255, 255, 255, 0.1)' }}>
                <Box sx={{ width: '70%', height: '100%', borderRadius: '2px', background: '#7928ca' }} />
              </Box>
            </Box>

            {/* Task Items */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {/* Task 1 - Completed */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2,
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <Schedule sx={{ fontSize: 24, color: 'rgba(255, 255, 255, 0.5)' }} />
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ color: 'white', fontSize: '0.9rem', fontWeight: 500, mb: 0.5 }}>
                    Payment reminder
                  </Typography>
                  <Typography sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.75rem' }}>
                    sent to selected clients
                  </Typography>
                </Box>
                <CheckCircle sx={{ fontSize: 20, color: '#7928ca' }} />
              </Box>

              {/* Task 2 */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2,
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <Box sx={{ 
                  width: 24, 
                  height: 24, 
                  borderRadius: '50%', 
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  color: 'white'
                }}>
                  $
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ color: 'white', fontSize: '0.9rem', fontWeight: 500, mb: 0.5 }}>
                    Payroll management
                  </Typography>
                  <Typography sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.75rem' }}>
                    Due on 2nd July
                  </Typography>
                </Box>
                <Schedule sx={{ fontSize: 20, color: 'rgba(255, 255, 255, 0.3)' }} />
              </Box>

              {/* Task 3 - Completed */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2,
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <People sx={{ fontSize: 24, color: 'rgba(255, 255, 255, 0.5)' }} />
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ color: 'white', fontSize: '0.9rem', fontWeight: 500, mb: 0.5 }}>
                    Employee Tracking
                  </Typography>
                  <Typography sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.75rem' }}>
                    2 days ago
                  </Typography>
                </Box>
                <CheckCircle sx={{ fontSize: 20, color: '#7928ca' }} />
              </Box>

              {/* Task 4 - Cancelled */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2,
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  opacity: 0.5,
                }}
              >
                <CalendarToday sx={{ fontSize: 24, color: 'rgba(255, 255, 255, 0.5)' }} />
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ color: 'white', fontSize: '0.9rem', fontWeight: 500, mb: 0.5 }}>
                    Social media post
                  </Typography>
                  <Typography sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.75rem' }}>
                    Cancelled by user
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Right Column: Text Content */}
          <Box>
            {/* Small pill label */}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '50px',
                px: 2.5,
                py: 0.75,
                mb: 3,
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: 'white',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  textTransform: 'none',
                  letterSpacing: '0.05em',
                }}
              >
                For Businesses
              </Typography>
            </Box>

            {/* Large H3 Heading */}
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: '1.75rem', md: '2.5rem' },
                fontWeight: 700,
                lineHeight: 1.3,
                color: 'white',
                mb: 3,
                letterSpacing: '-0.01em',
              }}
            >
              Submit Your Bid Privately
              <br />
              Before Deadline
            </Typography>

            {/* Supporting Paragraph */}
            <Typography
              variant="body1"
              sx={{
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: { xs: '0.95rem', md: '1.05rem' },
                lineHeight: 1.7,
                mb: 4,
              }}
            >
              Browse available government RFPs and submit your bid with complete privacy. Your bid stays hidden from competitors until the deadline passes, ensuring fair competition. All bids are revealed simultaneously.
            </Typography>

            {/* Pill Tags Row */}
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              {['Browse RFPs', 'Private Bidding', 'Hidden Until Deadline', 'Fair Reveal'].map((tag, index) => (
                <Box
                  key={index}
                  sx={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px',
                    px: 2,
                    py: 1,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'white',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                    }}
                  >
                    {tag}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

