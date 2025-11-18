import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuction } from '../contexts/AuctionContext';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  AppBar,
  Toolbar,
} from '@mui/material';
import { ArrowBack, Menu as MenuIcon } from '@mui/icons-material';

export function CreateAuctionPage() {
  const navigate = useNavigate();
  const { deployNewAuction, loading, error } = useAuction();
  const [localError, setLocalError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    productName: '',
    productDescription: '',
    rounds: '3',
  });

  const handleInputChange = (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handleCreateAuction = async () => {
    if (!formData.productName || !formData.productDescription || !formData.rounds) {
      setLocalError('Please complete all fields');
      return;
    }

    const roundsNum = parseInt(formData.rounds);
    if (isNaN(roundsNum) || roundsNum < 1 || roundsNum > 10) {
      setLocalError('Number of rounds must be between 1 and 10');
      return;
    }

    setLocalError(null);

    try {
      // Deploy new auction using the real API
      const contractAddress = await deployNewAuction(
        formData.productName,
        formData.productDescription,
        roundsNum
      );
      
      // Navigate to auction page as auctioneer
      navigate(`/auction/${contractAddress}?role=auctioneer`);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Error creating auction');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  const isFormValid = formData.productName && formData.productDescription && formData.rounds;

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
              Create Auction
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
            Create New Auction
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
            Complete the information of the product you want to auction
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

          {/* Product Information */}
          <Box mb={4}>
            <Typography
              sx={{
                fontSize: '18px',
                fontWeight: 600,
                color: 'white',
                mb: 3,
              }}
            >
              Product Information
            </Typography>

            <Box mb={3}>
              <Typography
                sx={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'white',
                  mb: 1.5,
                }}
              >
                Product Name *
              </Typography>
              <TextField
                fullWidth
                value={formData.productName}
                onChange={handleInputChange('productName')}
                placeholder="Enter product name"
                variant="outlined"
                InputProps={{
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
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'white',
                  mb: 1.5,
                }}
              >
                Product Description *
              </Typography>
              <TextField
                fullWidth
                value={formData.productDescription}
                onChange={handleInputChange('productDescription')}
                placeholder="Describe the product"
                variant="outlined"
                multiline
                rows={4}
                InputProps={{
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
            </Box>
          </Box>

          {/* Auction Settings */}
          <Box mb={4}>
            <Typography
              sx={{
                fontSize: '18px',
                fontWeight: 600,
                color: 'white',
                mb: 3,
              }}
            >
              Auction Settings
            </Typography>

            <Box>
              <Typography
                sx={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'white',
                  mb: 1.5,
                }}
              >
                Number of Rounds *
              </Typography>
              <TextField
                fullWidth
                type="number"
                value={formData.rounds}
                onChange={handleInputChange('rounds')}
                placeholder="3"
                variant="outlined"
                inputProps={{ min: 1, max: 10, step: 1 }}
                InputProps={{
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
                Each round consists of a commitment phase and a revealing phase
              </Typography>
            </Box>
          </Box>

          {/* Buttons */}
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
              onClick={handleCreateAuction}
              disabled={!isFormValid || loading}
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
              {loading ? 'Creating Auction...' : 'Create Auction'}
            </Button>
          </Box>
        </Box>

        {/* Info Box */}
        <Box
          sx={{
            backgroundColor: 'rgba(33, 150, 243, 0.1)',
            border: '1px solid rgba(33, 150, 243, 0.3)',
            borderRadius: '12px',
            p: 3,
          }}
        >
          <Typography sx={{ fontSize: '15px', fontWeight: 600, color: 'white', mb: 2 }}>
            How does it work?
          </Typography>
          <Typography sx={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.7 }}>
            1. Complete the product information and select number of rounds<br />
            2. A smart contract will be deployed on the blockchain<br />
            3. Participants can join using the contract address<br />
            4. Each round has a commitment phase (private bids) and revealing phase<br />
            5. As an auctioneer, you'll control when to move between phases
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
