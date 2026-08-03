import React, { useState } from 'react';
import {
  TextField,
  Button,
  Box,
  Paper,
  Typography,
  Container,
  Grid,
  Divider,
  InputAdornment,
  Alert,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const ShippingAndNotes = ({ address, setAddress, postalCode, setPostalCode, notes, setNotes, handleKeyDown }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: '1px solid #e0e0e0',
      }}
    >
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
        Shipping Information
      </Typography>
      
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            variant="outlined"
            size="small"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e)}
            placeholder="Enter your full address..."
            sx={{
              '& .MuiOutlinedInput-root': {
                bgcolor: 'white',
                borderRadius: 2,
              }
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            variant="outlined"
            size="small"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e)}
            placeholder="Postal Code"
            sx={{
              '& .MuiOutlinedInput-root': {
                bgcolor: 'white',
                borderRadius: 2,
              }
            }}
          />
        </Grid>
      </Grid>

      <Divider sx={{ my: 3 }} />

      <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
        Additional Notes
      </Typography>
      
      <TextField
        fullWidth
        multiline
        rows={3}
        variant="outlined"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        onKeyDown={(e) => handleKeyDown(e)}
        placeholder="Enter any additional notes (optional)..."
        sx={{
          '& .MuiOutlinedInput-root': {
            bgcolor: 'white',
            borderRadius: 2,
          }
        }}
      />
    </Paper>
  );
};

function ShopPage() {
  const [discountCode, setDiscountCode] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [notes, setNotes] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);

  const handleApplyDiscount = () => {
    if (discountCode.toUpperCase() === 'SAVE20') {
      setDiscountApplied(true);
      setDiscountAmount(20000);
    } else {
      setDiscountApplied(false);
      setDiscountAmount(0);
      alert('Invalid discount code!');
    }
  };

  const handleKeyDown = (e, action) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (action) action();
    }
  };

  const navigate = useNavigate();
  const handleGetbackButton = () => {
    navigate("/");
  };

  return (
    <>
      <Button 
        variant='contained' 
        sx={{
          cursor: "pointer",
          position: 'fixed',
          top: 20,
          left: 20,
          zIndex: 1000,
          backgroundColor: 'rgba(255,255,255,0.9)',
          color: '#667eea',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          '&:hover': {
            backgroundColor: 'white',
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 25px rgba(0,0,0,0.15)'
          },
          transition: 'all 0.3s ease'
        }} 
        onClick={handleGetbackButton}
      >
        Back to Home
      </Button>
      
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: '#f5f7fa',
          py: 4,
        }}
      >
        <Container maxWidth="lg">
          <Paper
            elevation={0}
            sx={{
              p: 3,
              mb: 4,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #4e6ae6 0%, #9e5cdf 100%)',
              color: 'white',
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
              Complete Order
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Enter your information to complete the order.
            </Typography>
          </Paper>

          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  border: discountApplied ? '2px solid #4caf50' : '1px solid #e0e0e0',
                  transition: 'all 0.3s ease',
                }}
              >
                <Grid container spacing={3}>
                  <Grid item xs={12} md={7}>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      Discount Code
                    </Typography>
                    
                    <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
                      <TextField
                        fullWidth
                        variant="outlined"
                        size="small"
                        value={discountCode}
                        onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                        onKeyDown={(e) => handleKeyDown(e, handleApplyDiscount)}
                        placeholder="Enter discount code..."
                        sx={{
                          flex: 1,
                          '& .MuiOutlinedInput-root': {
                            bgcolor: discountApplied ? '#f0fdf4' : 'white',
                            '& fieldset': {
                              borderColor: discountApplied ? '#4caf50' : '#e0e0e0',
                            },
                          }
                        }}
                      />
                      <Button
                        variant="contained"
                        onClick={handleApplyDiscount}
                        disabled={!discountCode || discountApplied}
                        sx={{
                          px: 4,
                          minWidth: { xs: '100%', sm: '150px' },
                          background: discountApplied
                            ? '#4caf50'
                            : 'linear-gradient(45deg, #667eea, #764ba2)',
                          '&:hover': {
                            background: discountApplied
                              ? '#388e3c'
                              : 'linear-gradient(45deg, #5a6fd6, #6a4292)',
                          }
                        }}
                      >
                        {discountApplied ? 'Applied ✓' : 'Apply Code'}
                      </Button>
                    </Box>
                    
                    {discountApplied && (
                      <Alert severity="success" sx={{ mt: 2, borderRadius: 2 }}>
                        Discount code successfully applied! {discountAmount.toLocaleString()} discount
                      </Alert>
                    )}
                  </Grid>

                  <Grid item xs={12} md={5}>
                    <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' }, mr: -1 }} />
                    <Divider sx={{ display: { xs: 'block', md: 'none' }, my: 2 }} />
                    
                    <Box sx={{ height: '100%' }}>
                      <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                        Order Summary
                      </Typography>
                      
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                        <Typography variant="body2" color="text.secondary">
                          Subtotal
                        </Typography>
                        <Typography variant="body2">
                          0$
                        </Typography>
                      </Box>
                      
                      {discountApplied && (
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                          <Typography variant="body2" color="success.main">
                            Discount
                          </Typography>
                          <Typography variant="body2" color="success.main">
                            -{discountAmount.toLocaleString()}
                          </Typography>
                        </Box>
                      )}
                      
                      <Divider sx={{ my: 2 }} />
                      
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                          Total
                        </Typography>
                        <Typography variant="h6" sx={{ color: '#667eea', fontWeight: 'bold' }}>
                          {( 0 + discountAmount + "$").toLocaleString()}
                        </Typography>
                      </Box>
                      
                      <Button
                        fullWidth
                        variant="contained"
                        size="large"
                        sx={{
                          py: 1.5,
                          borderRadius: 2,
                           background: 'linear-gradient(135deg, #4e6ae6 0%, #9e5cdf 100%)',
                          '&:hover': {
                             background: 'linear-gradient(135deg, #4e6ae6 0%, #9e5cdf 100%)',
                            transform: 'scale(1.02)',
                          },
                          transition: 'all 0.3s ease',
                        }}
                      >
                        Place Order
                      </Button>
                      
                      <Typography
                        variant="caption"
                        sx={{
                          display: 'block',
                          textAlign: 'center',
                          mt: 2,
                          color: 'text.secondary',
                        }}
                      >
                        By placing an order, you accept the terms and conditions.
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>
          </Grid>

          <Grid container spacing={3}>
            <Grid item xs={12}>
              <ShippingAndNotes
                address={address}
                setAddress={setAddress}
                postalCode={postalCode}
                setPostalCode={setPostalCode}
                notes={notes}
                setNotes={setNotes}
                handleKeyDown={handleKeyDown}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}

export default ShopPage;