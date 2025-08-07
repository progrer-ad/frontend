'use client';

import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Box, Button, IconButton, useMediaQuery, useTheme, Select, MenuItem, FormControl, Drawer, List, ListItem, ListItemText } from '@mui/material';
import { styled } from '@mui/system';
import Link from 'next/link';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import Brightness2Icon from '@mui/icons-material/Brightness2';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'; // Yangi import
import { useRouter } from 'next/navigation';
import { auth, logOut } from '@/firebase/firebase';
import { onAuthStateChanged } from 'firebase/auth';

// Navbar uchun alohida stillar
const StyledAppBar = styled(AppBar)({
  background: 'rgba(0, 0, 0, 0.7)',
  backdropFilter: 'blur(10px)',
  boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
  padding: '2px 0',
});

const LogoText = styled(Typography)({
  fontWeight: 'bold',
  color: '#ffffff',
  textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
  textDecoration: 'none',
});

// Link stilini o'zgartirdik, chunki endi u anchor linklar
const NavLink = styled('a')({
  color: '#ffffff',
  margin: '0 15px',
  textDecoration: 'none',
  fontSize: '16px',
  fontWeight: 500,
  textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
  '&:hover': {
    color: '#91C9FF',
  },
});

// Mobil menyu uchun link stili
const NavLinkMobile = styled('a')({
  textDecoration: 'none',
  color: 'inherit',
  width: '100%',
  textAlign: 'center',
});

// Sahifaning yuqorisiga qaytarish tugmasi uchun yangi styled komponent
const ScrollTopButton = styled(IconButton)(({ theme }) => ({
  position: 'fixed',
  bottom: theme.spacing(4),
  right: theme.spacing(4),
  backgroundColor: '#4F95DA',
  color: 'white',
  boxShadow: theme.shadows[4],
  zIndex: 1000,
  '&:hover': {
    backgroundColor: '#3A7ABF',
  },
}));

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();
  const [language, setLanguage] = useState('en');
  const [currency, setCurrency] = useState('usd');
  const [darkMode, setDarkMode] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const [showScrollTopButton, setShowScrollTopButton] = useState(false); // Yangi holat

  // Navigatsiya linklari ro'yxati
  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services-section' },
    { name: 'Testimonials', href: '#testimonials-section' },
    { name: 'Contact', href: '#contact-section' },
  ];

  // Scroll hodisasini kuzatish uchun yangi useEffect
  useEffect(() => {
    setHasMounted(true);

    const checkScrollTop = () => {
      // Agar sahifaning surilgan joyi 300px dan oshsa, tugmani ko'rsat
      if (!showScrollTopButton && window.scrollY > 300) {
        setShowScrollTopButton(true);
      } else if (showScrollTopButton && window.scrollY <= 300) {
        setShowScrollTopButton(false);
      }
    };

    window.addEventListener('scroll', checkScrollTop);
    
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAuthenticated(!!user);
    });

    return () => {
      window.removeEventListener('scroll', checkScrollTop);
      unsubscribe();
    };
  }, [showScrollTopButton]); // showScrollTopButton o'zgarganda qayta ishga tushadi

  const handleLogout = async () => {
    try {
      await logOut();
      router.push('/login');
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleThemeToggle = () => {
    setDarkMode(!darkMode);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavLinkClick = (href) => {
    const element = document.getElementById(href.substring(1));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  // Sahifani tepaga olib chiqish funksiyasi
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const drawer = (
    <Box sx={{
      textAlign: 'center',
      backgroundColor: '#1a1a1a',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 2 }}>
        <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
          <CloseIcon />
        </IconButton>
      </Box>
      <Box sx={{ my: 2 }}>
        <Link href="/" passHref>
          <LogoText variant="h5" onClick={handleDrawerToggle}>TuronTech</LogoText>
        </Link>
      </Box>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.name} disablePadding sx={{ py: 2 }}>
            <NavLinkMobile href={item.href} onClick={() => handleNavLinkClick(item.href)}>
              <ListItemText
                primary={item.name}
                primaryTypographyProps={{
                  variant: 'h4',
                  fontWeight: 'bold',
                }}
                sx={{ color: '#ffffff' }}
              />
            </NavLinkMobile>
          </ListItem>
        ))}
        <ListItem disablePadding sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <FormControl variant="outlined" size="small" sx={{ width: 80, mx: 1 }}>
            <Select value={language} onChange={(e) => setLanguage(e.target.value)} sx={{ color: 'white', '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.5)' } }}>
              <MenuItem value="en">EN</MenuItem>
            </Select>
          </FormControl>
        </ListItem>
        <ListItem disablePadding sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          {isAuthenticated ? (
            <Button onClick={handleLogout} sx={{ background: '#4F95DA', color: 'white', textTransform: 'none', fontWeight: 'bold', borderRadius: '20px', padding: '12px 30px', '&:hover': { background: '#3A7ABF' } }}>
              <ExitToAppIcon sx={{ mr: 1 }} /> Logout
            </Button>
          ) : (
            <Button onClick={() => router.push('/login')} sx={{ background: '#4F95DA', color: 'white', textTransform: 'none', fontWeight: 'bold', borderRadius: '20px', padding: '12px 30px', '&:hover': { background: '#3A7ABF' } }}>
              <Typography>Sign In</Typography>
            </Button>
          )}
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <StyledAppBar position="absolute">
        <Toolbar variant="dense" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {hasMounted && isMobile && (
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
            )}
            <Link href="/" passHref>
              <LogoText variant="h5">TuronTech</LogoText>
            </Link>
          </Box>

          {hasMounted && !isMobile && (
            <Box sx={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              alignItems: 'center',
            }}>
              {navItems.map((item) => (
                <NavLink key={item.name} href={item.href} onClick={() => handleNavLinkClick(item.href)}>
                  {item.name}
                </NavLink>
              ))}
            </Box>
          )}

          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {hasMounted && !isMobile && (
              <>
                <FormControl variant="outlined" size="small" sx={{ width: 80, mr: 1 }}>
                  <Select value={language} onChange={(e) => setLanguage(e.target.value)} sx={{ color: 'white', '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.5)' } }}>
                    <MenuItem value="en">EN</MenuItem>
                  </Select>
                </FormControl>
              </>
            )}

            {isAuthenticated ? (
              <>
                <IconButton onClick={() => router.push('/dashboard')} sx={{ color: 'white' }}>
                  <AccountCircleIcon />
                </IconButton>
                <Button onClick={handleLogout} sx={{ ml: 1, background: '#4F95DA', color: 'white', textTransform: 'none', fontWeight: 'bold', borderRadius: '20px', padding: '8px 20px', '&:hover': { background: '#3A7ABF' } }}>
                  <ExitToAppIcon sx={{ mr: 1 }} /> Logout
                </Button>
              </>
            ) : (
              <Button onClick={() => router.push('/login')} sx={{ ml: 1, background: '#4F95DA', color: 'white', textTransform: 'none', fontWeight: 'bold', borderRadius: '20px', padding: '8px 20px', '&:hover': { background: '#3A7ABF' } }}>
                <Typography>Sign In</Typography>
              </Button>
            )}
          </Box>
        </Toolbar>

        <nav>
          {hasMounted && isMobile && (
            <Drawer
              variant="temporary"
              open={mobileOpen}
              onClose={handleDrawerToggle}
              ModalProps={{
                keepMounted: true,
              }}
              sx={{
                display: { xs: 'block', md: 'none' },
                '& .MuiDrawer-paper': {
                  boxSizing: 'border-box',
                  width: '100%',
                  backgroundColor: '#1a1a1a',
                  height: '100vh',
                },
              }}
            >
              {drawer}
            </Drawer>
          )}
        </nav>
      </StyledAppBar>

      {/* Sahifani tepasiga qaytarish tugmasi. Faqat shart bajarilganda ko'rsatiladi. */}
      {hasMounted && showScrollTopButton && (
        <ScrollTopButton onClick={handleScrollToTop} aria-label="scroll to top">
          <KeyboardArrowUpIcon />
        </ScrollTopButton>
      )}
    </>
  );
};

export default Navbar;
