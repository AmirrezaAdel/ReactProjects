import {
    AppBar, Button, Container, Toolbar, Typography,
    Box, Collapse, Avatar, IconButton, TextField, Popover,
    Drawer, List, ListItem, ListItemButton, ListItemIcon,
    ListItemText, Divider, Card, CardContent, Grid, Chip
} from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MenuIcon from '@mui/icons-material/Menu';
import InboxIcon from '@mui/icons-material/Inbox';
import MailIcon from '@mui/icons-material/Mail';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SpeedIcon from '@mui/icons-material/Speed';
import SecurityIcon from '@mui/icons-material/Security';
import StarIcon from '@mui/icons-material/Star';
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import icon from "../assets/icon.png";
import V10 from "../assets/V10.jpg"

const HomePageAppbar = () => {
    const [openMenu, setOpenMenu] = useState(null);
    const [searchAnchor, setSearchAnchor] = useState(null);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const menuRef = useRef(null);
    const searchButtonRef = useRef(null);
    const navigate = useNavigate();

    const menuItems = [
        {
            id: 'bikes',
            label: 'Bikes',
            subItems: ['Road Bike', 'Mountain Bike', 'BMX', 'Gravel', 'E-Bike']
        },
        {
            id: 'gear',
            label: 'Gear',
            subItems: ['Ride Apparel', 'Casual Wear', 'Accessories', 'Components', 'Small Parts']
        },
        {
            id: 'about',
            label: 'About',
            subItems: ['Who We Are', 'News & Stories', 'Engineering', 'Teams', 'Events']
        },
        {
            id: 'support',
            label: 'Support',
            subItems: ['Self Service', 'Rider Support']
        }
    ];

    const drawerList = ["Home", "Bikes", "Aboutus", "Support"];

    const handleMenuToggle = (menu) => {
        setOpenMenu(openMenu === menu ? null : menu);
    };

    const handleSearchToggle = (event) => {
        setSearchAnchor(searchAnchor ? null : event.currentTarget);
    };

    const toggleDrawer = (open) => (event) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }
        setDrawerOpen(open);
    };

    const handleProfileNavigate = () => navigate("/user");
    const handleShopNavigate = () => navigate("/shopping");

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setOpenMenu(null);
            }
            if (searchAnchor && !event.target.closest('.search-popover')) {
                setSearchAnchor(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [searchAnchor]);

    const DrawerList = (
        <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
            <List>
                {drawerList.map((text, index) => (
                    <ListItem key={text} disablePadding>
                        <ListItemButton>
                            <ListItemIcon>
                                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                            </ListItemIcon>
                            <ListItemText primary={text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
            <Divider />
            <List>
                {['All mail', 'Trash', 'Spam'].map((text, index) => (
                    <ListItem key={text} disablePadding>
                        <ListItemButton>
                            <ListItemIcon>
                                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                            </ListItemIcon>
                            <ListItemText primary={text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <>
            <AppBar sx={{ position: 'static', boxShadow: '0 2px 20px rgba(0,0,0,0.1)' }}>
                <Container maxWidth="xl">
                    <Toolbar
                        variant="regular"
                        disableGutters
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            cursor: "pointer",
                            py: 1
                        }}
                    >
                        <MenuIcon
                            onClick={toggleDrawer(true)}
                            sx={{
                                display: { xs: 'block', sm: 'block', md: 'none' },
                                cursor: 'pointer',
                                color: 'white'
                            }}
                        />

                        <Box sx={{
                            display: "flex",
                            alignItems: "center"
                        }}>
                            <Box sx={{
                                display: { xs: 'none', md: 'flex' },
                                alignItems: "center"
                            }}>
                                {menuItems.map((item) => (
                                    <Button
                                        key={item.id}
                                        onClick={() => handleMenuToggle(item.id)}
                                        sx={{
                                            marginRight: 3,
                                            fontFamily: "monospace",
                                            fontWeight: "bold",
                                            letterSpacing: "1px",
                                            color: "inherit",
                                            '&:hover': {
                                                backgroundColor: 'rgba(255,255,255,0.1)'
                                            }
                                        }}>
                                        {item.label}
                                    </Button>
                                ))}
                            </Box>
                        </Box>

                        <Box sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "5px"
                        }}>
                            <img src={icon} alt="logo" style={{ height: 60 }} />
                            <Typography variant="h6" sx={{ fontWeight: 'bold', letterSpacing: '2px' }}>
                                INFERNO
                            </Typography>
                        </Box>

                        <Box sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 3
                        }}>
                            <SearchIcon
                                ref={searchButtonRef}
                                onClick={handleSearchToggle}
                                sx={{
                                    width: 28,
                                    height: 28,
                                    cursor: "pointer",
                                    color: 'white',
                                    '&:hover': { transform: 'scale(1.1)' }
                                }}
                            />

                            <Popover
                                open={Boolean(searchAnchor)}
                                anchorEl={searchAnchor}
                                onClose={() => setSearchAnchor(null)}
                                anchorOrigin={{
                                    vertical: 'bottom',
                                    horizontal: 'right',
                                }}
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                            >
                                <Box sx={{ width: { xs: 250, sm: 300 }, border: "none", p: 1 }}>
                                    <TextField
                                        sx={{ fontWeight: "bold" }}
                                        placeholder="Search..."
                                        fullWidth
                                        size="small"
                                        autoFocus
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                console.log('Searching for:', e.target.value);
                                                setSearchAnchor(null);
                                            }
                                        }}
                                    />
                                </Box>
                            </Popover>

                            <Avatar
                                onClick={handleProfileNavigate}
                                alt="User Avatar"
                                sx={{
                                    width: 32,
                                    height: 32,
                                    cursor: "pointer",
                                    transition: "0.3s",
                                    bgcolor: '#667eea',
                                    "&:hover": {
                                        transform: "scale(1.15)",
                                        boxShadow: "0 2px 20px rgba(102, 126, 234, 0.4)"
                                    }
                                }}
                            />

                            <ShoppingCartIcon
                                onClick={handleShopNavigate}
                                sx={{
                                    width: 28,
                                    height: 28,
                                    cursor: "pointer",
                                    color: 'white',
                                    '&:hover': { transform: 'scale(1.1)' }
                                }}
                            />
                        </Box>
                    </Toolbar>
                </Container>

                <Collapse in={openMenu === 'mobile'} timeout="auto" unmountOnExit>
                    <Box sx={{
                        display: { xs: 'block', md: 'none' },
                        bgcolor: "#3676be",
                        px: 2,
                        py: 1
                    }}>
                        {drawerList.map((item, index) => (
                            <Button
                                key={index}
                                fullWidth
                                color="inherit"
                                sx={{
                                    justifyContent: 'flex-start',
                                    color: 'white',
                                    '&:hover': {
                                        backgroundColor: 'rgba(255,255,255,0.1)'
                                    }
                                }}
                            >
                                {item}
                            </Button>
                        ))}
                    </Box>
                </Collapse>

                <Box ref={menuRef}>
                    {menuItems.map((item) => (
                        <Collapse
                            key={item.id}
                            in={openMenu === item.id}
                            timeout="auto"
                            unmountOnExit
                        >
                            <Box sx={{
                                display: "flex",
                                flexDirection: "column",
                                top: '100%',
                                left: 0,
                                width: '100%',
                                bgcolor: "#3676be",
                                px: 3,
                                py: 1,
                                zIndex: 9999
                            }}>
                                {item.subItems.map((subItem, subIndex) => (
                                    <Button
                                        key={subIndex}
                                        color="inherit"
                                        sx={{
                                            justifyContent: 'flex-start',
                                            color: 'white',
                                            '&:hover': {
                                                backgroundColor: 'rgba(255,255,255,0.1)'
                                            }
                                        }}
                                    >
                                        {subItem}
                                    </Button>
                                ))}
                            </Box>
                        </Collapse>
                    ))}
                </Box>
            </AppBar>

            <Drawer
                anchor="left"
                open={drawerOpen}
                onClose={toggleDrawer(false)}
                transitionDuration={500}
                sx={{
                    '& .MuiDrawer-paper': {
                        animation: 'slideIn 0.5s ease-out',
                        '@keyframes slideIn': {
                            '0%': {
                                transform: 'translateX(-100%)',
                                opacity: 0
                            },
                            '100%': {
                                transform: 'translateX(0)',
                                opacity: 1
                            }
                        }
                    }
                }}
            >
                {DrawerList}
            </Drawer>

            <Box sx={{
                position: 'relative',
                width: '100%',
                height: '100vh',
                maxHeight: { xs: '60vh', sm: '70vh', md: '80vh', lg: '90vh', xl: '100vh' },
                minHeight: { xs: '400px', sm: '500px', md: '600px', lg: '700px' },
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)',
                    zIndex: 1
                }
            }}>
                <img
                    src={V10}
                    alt="V10 Bike"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center center',
                        display: 'block'
                    }}
                />

                <Box sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 2,
                    width: '100%',
                    px: { xs: 3, sm: 4, md: 6 },
                    textAlign: 'center',
                    color: 'white'
                }}>
                    <Typography
                        variant="h2"
                        sx={{
                            fontWeight: 900,
                            fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem', lg: '4.5rem', xl: '5.5rem' },
                            mb: 2,
                            textShadow: '0 4px 20px rgba(0,0,0,0.5)',
                            letterSpacing: '2px'
                        }}
                    >
                        INFERNO V10
                    </Typography>

                    <Typography
                        variant="h5"
                        sx={{
                            fontSize: { xs: '0.9rem', sm: '1.1rem', md: '1.3rem', lg: '1.5rem', xl: '1.8rem' },
                            mb: 3,
                            opacity: 0.9,
                            maxWidth: '700px',
                            mx: 'auto',
                            textShadow: '0 2px 10px rgba(0,0,0,0.3)'
                        }}
                    >
                        Unleash the Power of Innovation. The Ultimate Riding Experience.
                    </Typography>

                    <Box sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: { xs: 1, sm: 2 },
                        mb: 4
                    }}>
                        <Chip
                            icon={<SpeedIcon />}
                            label="Top Speed 80km/h"
                            sx={{
                                bgcolor: 'rgba(255,255,255,0.2)',
                                backdropFilter: 'blur(10px)',
                                color: 'white',
                                fontWeight: 'bold',
                                px: 1,
                                '& .MuiChip-icon': { color: 'white' }
                            }}
                        />
                        <Chip
                            icon={<SecurityIcon />}
                            label="Advanced Safety"
                            sx={{
                                bgcolor: 'rgba(255,255,255,0.2)',
                                backdropFilter: 'blur(10px)',
                                color: 'white',
                                fontWeight: 'bold',
                                px: 1,
                                '& .MuiChip-icon': { color: 'white' }
                            }}
                        />
                        <Chip
                            icon={<StarIcon />}
                            label="4.9/5 Rating"
                            sx={{
                                bgcolor: 'rgba(255,255,255,0.2)',
                                backdropFilter: 'blur(10px)',
                                color: 'white',
                                fontWeight: 'bold',
                                px: 1,
                                '& .MuiChip-icon': { color: 'white' }
                            }}
                        />
                    </Box>

                    <Box sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: { xs: 1, sm: 2 }
                    }}>
                        <Button
                            variant="contained"
                            size="large"
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                bgcolor: '#667eea',
                                px: { xs: 3, sm: 4 },
                                py: { xs: 1, sm: 1.5 },
                                fontSize: { xs: '0.8rem', sm: '1rem' },
                                fontWeight: 'bold',
                                borderRadius: 3,
                                '&:hover': {
                                    bgcolor: '#764ba2',
                                    transform: 'translateY(-3px)',
                                    boxShadow: '0 8px 30px rgba(102, 126, 234, 0.4)'
                                },
                                transition: 'all 0.3s ease'
                            }}
                            onClick={() => navigate('/shopping')}
                        >
                            Buy Now
                        </Button>

                        <Button
                            variant="outlined"
                            size="large"
                            sx={{
                                color: 'white',
                                borderColor: 'rgba(255,255,255,0.5)',
                                px: { xs: 3, sm: 4 },
                                py: { xs: 1, sm: 1.5 },
                                fontSize: { xs: '0.8rem', sm: '1rem' },
                                fontWeight: 'bold',
                                borderRadius: 3,
                                '&:hover': {
                                    borderColor: 'white',
                                    bgcolor: 'rgba(255,255,255,0.1)',
                                    transform: 'translateY(-3px)'
                                },
                                transition: 'all 0.3s ease'
                            }}
                        >
                            Learn More
                        </Button>
                    </Box>
                </Box>

                <Box sx={{
                    position: 'absolute',
                    bottom: { xs: 20, sm: 30, md: 40, lg: 50 },
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 2,
                    display: 'flex',
                    gap: { xs: 2, sm: 4, md: 6, lg: 8 },
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    width: '90%'
                }}>
                    <Box sx={{ textAlign: 'center', color: 'white' }}>
                        <Typography variant="h4" sx={{ 
                            fontWeight: 'bold', 
                            fontSize: { xs: '1.2rem', sm: '1.5rem', md: '2rem', lg: '2.5rem' } 
                        }}>
                            2,500+
                        </Typography>
                        <Typography variant="body2" sx={{ 
                            opacity: 0.8, 
                            fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.9rem' } 
                        }}>
                            Happy Riders
                        </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'center', color: 'white' }}>
                        <Typography variant="h4" sx={{ 
                            fontWeight: 'bold', 
                            fontSize: { xs: '1.2rem', sm: '1.5rem', md: '2rem', lg: '2.5rem' } 
                        }}>
                            50+
                        </Typography>
                        <Typography variant="body2" sx={{ 
                            opacity: 0.8, 
                            fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.9rem' } 
                        }}>
                            Countries
                        </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'center', color: 'white' }}>
                        <Typography variant="h4" sx={{ 
                            fontWeight: 'bold', 
                            fontSize: { xs: '1.2rem', sm: '1.5rem', md: '2rem', lg: '2.5rem' } 
                        }}>
                            4.9/5
                        </Typography>
                        <Typography variant="body2" sx={{ 
                            opacity: 0.8, 
                            fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.9rem' } 
                        }}>
                            Average Rating
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </>
    );
};

export default HomePageAppbar;