import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuction } from '../contexts/AuctionContext';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  InputAdornment,
  AppBar,
  Toolbar,
} from '@mui/material';
import {
  ArrowBack,
  Search,
  PersonAdd,
  Menu as MenuIcon,
} from '@mui/icons-material';

export function JoinParticipantPage() {
  const navigate = useNavigate();
  const { joinExistingAuction, loading, error } = useAuction();
  const [contractAddress, setContractAddress] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleJoinAuction = async () => {
    if (!contractAddress.trim()) {
      setLocalError('Please enter the contract address');
      return;
    }

    // Basic address format validation
    if (!contractAddress.startsWith('0x')) {
      setLocalError('The contract address must have the correct format (0x...)');
      return;
    }

    setLocalError(null);

    try {
      // Join existing auction using the hybrid context (which uses real providers)
      await joinExistingAuction(contractAddress as any, 'participant');
      
      // Navigate to auction page as participant
      navigate(`/auction/${contractAddress}?role=participant`);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Error joining auction');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  const handleAddressChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setContractAddress(event.target.value);
    if (localError) setLocalError(null); // Clear error when typing
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#000000', margin: 0, padding: 0 }}>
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

      <Container maxWidth="md" sx={{ pt: 12 }}>
        {/* Back Button */}
        <Box mb={6}>
          <Button
            startIcon={<ArrowBack />}
            onClick={handleBack}
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              textTransform: 'none',
              fontSize: '15px',
              '&:hover': {
                color: 'white',
                backgroundColor: 'transparent',
              },
            }}
          >
            Back to Home
          </Button>
        </Box>

        {/* Header Section */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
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
              mb: 3,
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
              Participant Access
            </Typography>
          </Box>

          <Typography
            component="h1"
            sx={{
              fontSize: { xs: '36px', md: '48px' },
              fontWeight: 700,
              lineHeight: 1.1,
              color: 'white',
              mb: 2,
              letterSpacing: '-0.02em',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Join as Participant
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: '16px', md: '18px' },
              fontWeight: 400,
              lineHeight: 1.6,
              color: 'rgba(255, 255, 255, 0.65)',
              maxWidth: '600px',
              mx: 'auto',
            }}
          >
            Enter the auction contract address to participate
          </Typography>
        </Box>

        {/* Main Card */}
        <Box
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgb(34, 34, 34)',
            borderRadius: '12px',
            p: { xs: 4, md: 5 },
            mb: 4,
          }}
        >
          {(error || localError) && (
            <Box
              sx={{
                backgroundColor: 'rgba(211, 47, 47, 0.1)',
                border: '1px solid rgba(211, 47, 47, 0.3)',
                borderRadius: '8px',
                p: 2,
                mb: 3,
              }}
            >
              <Typography sx={{ color: '#f44336', fontSize: '14px' }}>
                {error || localError}
              </Typography>
            </Box>
          )}

          <Box mb={4}>
            <Typography
              sx={{
                fontSize: '14px',
                fontWeight: 600,
                color: 'white',
                mb: 1.5,
              }}
            >
              Contract Address
            </Typography>
            <TextField
              fullWidth
              value={contractAddress}
              onChange={handleAddressChange}
              placeholder="0x1234567890abcdef1234567890abcdef12345678"
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: 'rgba(255, 255, 255, 0.5)' }} />
                  </InputAdornment>
                ),
                sx: {
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '15px',
                  '& fieldset': {
                    borderColor: 'rgb(34, 34, 34)',
                  },
                  '&:hover fieldset': {
                    borderColor: 'rgb(50, 50, 50)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: 'rgba(129, 74, 200, 0.5)',
                  },
                },
              }}
            />
            <Typography
              sx={{
                fontSize: '13px',
                color: 'rgba(255, 255, 255, 0.5)',
                mt: 1,
              }}
            >
              Paste here the auction contract address provided by the auctioneer
            </Typography>
          </Box>

          <Box display="flex" gap={2} justifyContent="flex-end">
            <Button
              variant="outlined"
              onClick={handleBack}
              size="large"
              sx={{
                color: 'white',
                borderColor: 'rgb(34, 34, 34)',
                textTransform: 'none',
                fontSize: '15px',
                px: 4,
                py: 1.5,
                borderRadius: '8px',
                '&:hover': {
                  borderColor: 'rgb(50, 50, 50)',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                },
              }}
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              onClick={handleJoinAuction}
              disabled={!contractAddress.trim() || loading}
              startIcon={<PersonAdd />}
              size="large"
              sx={{
                backgroundColor: 'rgba(129, 74, 200, 1)',
                color: 'white',
                textTransform: 'none',
                fontSize: '15px',
                fontWeight: 600,
                px: 4,
                py: 1.5,
                borderRadius: '8px',
                boxShadow: '0 4px 20px rgba(129, 74, 200, 0.3)',
                '&:hover': {
                  backgroundColor: 'rgba(129, 74, 200, 0.9)',
                },
                '&:disabled': {
                  backgroundColor: 'rgba(129, 74, 200, 0.3)',
                  color: 'rgba(255, 255, 255, 0.5)',
                },
              }}
            >
              {loading ? 'Connecting...' : 'Join Auction'}
            </Button>
          </Box>
        </Box>

        {/* Info Boxes */}
        <Box
          sx={{
            backgroundColor: 'rgba(33, 150, 243, 0.1)',
            border: '1px solid rgba(33, 150, 243, 0.3)',
            borderRadius: '12px',
            p: 3,
            mb: 3,
          }}
        >
          <Typography sx={{ fontSize: '15px', fontWeight: 600, color: 'white', mb: 2 }}>
            How to participate?
          </Typography>
          <Typography sx={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.7 }}>
            1. Get the contract address from the auctioneer<br />
            2. Paste it in the field above<br />
            3. Once connected, you can submit private bids<br />
            4. The auctioneer will reveal the bids at the end of the auction
          </Typography>
        </Box>

        <Box
          sx={{
            backgroundColor: 'rgba(255, 152, 0, 0.1)',
            border: '1px solid rgba(255, 152, 0, 0.3)',
            borderRadius: '12px',
            p: 3,
          }}
        >
          <Typography sx={{ fontSize: '15px', fontWeight: 600, color: 'white', mb: 2 }}>
            Important
          </Typography>
          <Typography sx={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.7 }}>
            You can only participate if the auction is in the bidding phase.
            Once the bids are closed, you won't be able to join.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
