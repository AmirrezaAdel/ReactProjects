import { Box, Button, Typography, TextField, Paper, Avatar, Grid, IconButton, InputAdornment, Alert, Snackbar, Checkbox, FormControlLabel } from "@mui/material";
import { useNavigate } from "react-router-dom";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { useState } from "react";

const UserAccount = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [loading, setLoading] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            setSnackbar({ open: true, message: 'Please fill in all fields', severity: 'error' });
            return;
        }
        setLoading(true);
        setTimeout(() => {
            setSnackbar({ open: true, message: 'Welcome! Redirecting...', severity: 'success' });
            setLoading(false);
            setTimeout(() => navigate("/"), 1500);
        }, 1500);
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                background: "#3652cf",
                padding: { xs: 2, sm: 3, md: 4 }
            }}
        >
            <Button
                onClick={() => navigate("/")}
                startIcon={<ArrowBackIcon />}
                sx={{
                    position: 'absolute',
                    top: 20,
                    left: 20,
                    color: 'white',
                    backgroundColor: 'rgba(135, 118, 184, 0.9)',
                    cursor: 'pointer',
                    '&:hover': { backgroundColor: 'rgb(125, 167, 221)' }
                }}
            >
                Back to home
            </Button>

            <Paper
                elevation={20}
                sx={{
                    width: '100%',
                    maxWidth: { xs: '100%', sm: 450, md: 480 },
                    padding: { xs: 3, sm: 4, md: 5 },
                    borderRadius: 4,
                    background: 'rgba(255,255,255,0.95)',
                    backdropFilter: 'blur(20px)'
                }}
            >
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Avatar
                        sx={{
                            width: { xs: 70, sm: 80 },
                            height: { xs: 70, sm: 80 },
                            margin: '0 auto',
                            mb: 2,
                            background: 'linear-gradient(135deg, #667eea, #764ba2)',
                            cursor: 'pointer',
                            transition: 'transform 0.3s ease',
                            '&:hover': {
                                transform: 'scale(1.1)'
                            }
                        }}
                    >
                        <AccountCircleIcon sx={{ fontSize: { xs: 40, sm: 50 } }} />
                    </Avatar>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                        Welcome Back
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Sign in to your account
                    </Typography>
                </Box>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <TextField
                        label="Email"
                        type="email"
                        fullWidth
                        size="small"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        InputProps={{
                            startAdornment: <InputAdornment position="start"><EmailIcon fontSize="small" /></InputAdornment>
                        }}
                    />

                    <TextField
                        label="Password"
                        type={showPassword ? 'text' : 'password'}
                        fullWidth
                        size="small"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        InputProps={{
                            startAdornment: <InputAdornment position="start"><LockIcon fontSize="small" /></InputAdornment>,
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton 
                                        size="small" 
                                        onClick={() => setShowPassword(!showPassword)}
                                        sx={{ cursor: 'pointer' }}
                                    >
                                        {showPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                                    </IconButton>
                                </InputAdornment>
                            )
                        }}
                    />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <FormControlLabel
                            control={
                                <Checkbox 
                                    size="small" 
                                    checked={rememberMe} 
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    sx={{ cursor: 'pointer' }}
                                />
                            }
                            label={<Typography variant="caption">Remember me</Typography>}
                        />
                        <Button 
                            variant="text" 
                            size="small" 
                            sx={{ 
                                textTransform: 'none', 
                                color: '#667eea',
                                cursor: 'pointer',
                                '&:hover': {
                                    backgroundColor: 'rgba(102, 126, 234, 0.08)'
                                }
                            }}
                        >
                            Forgot password?
                        </Button>
                    </Box>

                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        disabled={loading}
                        sx={{
                            py: 1.5,
                            background: 'linear-gradient(135deg, #667eea, #764ba2)',
                            fontWeight: 600,
                            cursor: loading ? 'not-allowed' : 'pointer',
                            '&:hover': { 
                                background: 'linear-gradient(135deg, #5a6fd6, #6a3f92)',
                                transform: 'translateY(-2px)',
                                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)'
                            },
                            transition: 'all 0.3s ease'
                        }}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </Button>
                </form>

                <Box sx={{ mt: 3, textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                        Don't have an account?{' '}
                        <Button 
                            variant="text" 
                            size="small" 
                            sx={{ 
                                color: '#667eea', 
                                fontWeight: 600, 
                                textTransform: 'none',
                                cursor: 'pointer',
                                '&:hover': {
                                    backgroundColor: 'rgba(102, 126, 234, 0.08)',
                                    transform: 'scale(1.05)'
                                },
                                transition: 'all 0.2s ease'
                            }}
                        >
                            Sign Up
                        </Button>
                    </Typography>
                </Box>
            </Paper>

            <Snackbar 
                open={snackbar.open} 
                autoHideDuration={3000} 
                onClose={() => setSnackbar({ ...snackbar, open: false })} 
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert 
                    severity={snackbar.severity} 
                    sx={{ 
                        borderRadius: 2,
                        cursor: 'default'
                    }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default UserAccount;