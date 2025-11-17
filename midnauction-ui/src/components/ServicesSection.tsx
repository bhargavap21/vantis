import { Box, Container, Typography } from '@mui/material';

// Exact Framer template structure
export default function ServicesSection() {
  return (
    <Box
      component="section"
      data-framer-name="Services"
      id="services"
      sx={{
        width: '100%',
        py: { xs: 10, md: 16 },
        backgroundColor: '#000000',
      }}
    >
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box
          data-framer-name="Header"
          sx={{
            textAlign: 'center',
            mb: { xs: 6, md: 8 },
            willChange: 'transform',
            opacity: 1,
            transform: 'none',
          }}
        >
          {/* Badge Component */}
          <Box
            data-framer-name="Badge"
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
              opacity: 1,
            }}
          >
            <Typography
              component="p"
              sx={{
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.05em',
                color: 'white',
                textTransform: 'none',
                lineHeight: 1.2,
                m: 0,
              }}
            >
              Platform Features
            </Typography>
          </Box>

          {/* Main Heading */}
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
              Revolutionizing Government Procurement
            </Typography>
          </Box>

          {/* Subheading */}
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
              A blockchain-powered platform ensuring fairness, transparency, and privacy in government RFPs and procurement processes
            </Typography>
          </Box>
        </Box>

        {/* Cards Section */}
        <Box
          data-framer-name="cards"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: 3, md: 4 },
            width: '100%',
          }}
        >
          {/* Card 1 */}
          <Box
            data-framer-name="Workflow automation"
            id="workflow-automation"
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
              Private Bid Submission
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
              Submit bids securely with complete privacy. Zero-knowledge proofs ensure your bid remains confidential until the deadline, eliminating bid rigging and collusion.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mt: 1 }}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  px: 2,
                  py: 0.75,
                  borderRadius: '6px',
                  backgroundColor: 'rgba(129, 74, 200, 0.15)',
                  border: '1px solid rgba(129, 74, 200, 0.3)',
                }}
              >
                <Typography
                  component="span"
                  sx={{
                    fontSize: '13px',
                    fontWeight: 500,
                    color: 'rgb(183, 148, 246)',
                    lineHeight: 1,
                  }}
                >
                  Zero-Knowledge Proofs
                </Typography>
              </Box>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  px: 2,
                  py: 0.75,
                  borderRadius: '6px',
                  backgroundColor: 'rgba(129, 74, 200, 0.15)',
                  border: '1px solid rgba(129, 74, 200, 0.3)',
                }}
              >
                <Typography
                  component="span"
                  sx={{
                    fontSize: '13px',
                    fontWeight: 500,
                    color: 'rgb(183, 148, 246)',
                    lineHeight: 1,
                  }}
                >
                  Encrypted Bids
                </Typography>
              </Box>
            </Box>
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
              Blockchain Transparency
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
              All bids are recorded on the Midnight Network blockchain. Every action is immutable, verifiable, and creates a permanent audit trail for compliance.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mt: 1 }}>
              {['Immutable Records', 'Audit Trail', 'Compliance'].map((tag) => (
                <Box
                  key={tag}
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    px: 2,
                    py: 0.75,
                    borderRadius: '6px',
                    backgroundColor: 'rgba(129, 74, 200, 0.15)',
                    border: '1px solid rgba(129, 74, 200, 0.3)',
                  }}
                >
                  <Typography
                    component="span"
                    sx={{
                      fontSize: '13px',
                      fontWeight: 500,
                      color: 'rgb(183, 148, 246)',
                      lineHeight: 1,
                    }}
                  >
                    {tag}
                  </Typography>
                </Box>
              ))}
            </Box>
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
              Fair Competition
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
              Simultaneous bid reveals ensure no one can see or undercut competitors. Automated winner selection based on predefined criteria eliminates bias and favoritism.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mt: 1 }}>
              {['Simultaneous Reveal', 'No Favoritism', 'Automated Selection'].map((tag) => (
                <Box
                  key={tag}
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    px: 2,
                    py: 0.75,
                    borderRadius: '6px',
                    backgroundColor: 'rgba(129, 74, 200, 0.15)',
                    border: '1px solid rgba(129, 74, 200, 0.3)',
                  }}
                >
                  <Typography
                    component="span"
                    sx={{
                      fontSize: '13px',
                      fontWeight: 500,
                      color: 'rgb(183, 148, 246)',
                      lineHeight: 1,
                    }}
                  >
                    {tag}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Card 4 */}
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
              Government & Enterprise Ready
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
              Built for government agencies and large enterprises. Streamline RFPs, reduce administrative overhead, and meet compliance requirements with verifiable on-chain records.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mt: 1 }}>
              {['Government RFPs', 'Enterprise Scale', 'Regulatory Compliant'].map((tag) => (
                <Box
                  key={tag}
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    px: 2,
                    py: 0.75,
                    borderRadius: '6px',
                    backgroundColor: 'rgba(129, 74, 200, 0.15)',
                    border: '1px solid rgba(129, 74, 200, 0.3)',
                  }}
                >
                  <Typography
                    component="span"
                    sx={{
                      fontSize: '13px',
                      fontWeight: 500,
                      color: 'rgb(183, 148, 246)',
                      lineHeight: 1,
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
