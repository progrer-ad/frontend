'use client';

import React from 'react';
import { Box, Typography, TextField, Button, Grid, Container, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Instagram } from 'lucide-react';

// Subscribe qismi uchun styled komponent
const SubscribeBox = styled(Box)(({ theme }) => ({
  backgroundColor: '#1a1a1a',
  borderRadius: theme.spacing(2),
  padding: theme.spacing(4),
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: theme.spacing(8),
  [theme.breakpoints.up('md')]: {
    flexDirection: 'row',
  },
}));

// Footer uchun styled komponent
const FooterLink = styled('a')(({ theme }) => ({
  textDecoration: 'none',
  color: '#9e9e9e',
  transition: 'color 0.3s ease-in-out',
  '&:hover': {
    color: theme.palette.common.white,
  },
}));

// Ijtimoiy tarmoqlar ikonlari uchun styled komponent
const SocialIconLink = styled(IconButton)(({ theme }) => ({
  color: theme.palette.grey[500],
  '&:hover': {
    color: theme.palette.common.white,
    backgroundColor: 'transparent',
  },
}));

const ContactSection = () => {
  return (
    <Box component="footer" sx={{ backgroundColor: '#000', color: '#fff', py: 8, fontFamily: 'sans-serif' }} id="contact-section">
      <Container maxWidth="lg">
        {/* Subscribe Section */}
        <SubscribeBox>
          <Box sx={{ textAlign: { xs: 'center', md: 'left' }, mb: { xs: 3, md: 0 } }}>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', lineHeight: 1.2 }}>
              Subscribe to see secret deals prices <br /> drop the moment you sign up!
            </Typography>
          </Box>
          <Box sx={{ width: '100%', maxWidth: { md: '450px' } }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm>
                <TextField
                  fullWidth
                  variant="outlined"
                  placeholder="Enter your email"
                  InputProps={{
                    sx: {
                      backgroundColor: '#000',
                      color: '#fff',
                      borderRadius: '8px',
                      border: '2px solid #424242',
                      '&:hover': {
                        borderColor: '#ffc107',
                      },
                      '&.Mui-focused': {
                        borderColor: '#ffc107',
                      },
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} sm="auto">
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: '#ffc107',
                    color: '#000',
                    fontWeight: 'bold',
                    padding: '12px 32px',
                    borderRadius: '8px',
                    '&:hover': {
                      backgroundColor: '#ffc107',
                      opacity: 0.9,
                    },
                    width: { xs: '100%', sm: 'auto' },
                  }}
                >
                  Subscribe
                </Button>
              </Grid>
            </Grid>
          </Box>
        </SubscribeBox>

        {/* Main Footer Content */}
        <Grid container spacing={5}>
          {/* Company Info */}
          <Grid item xs={12} md={6} lg={5}>
            <Box mb={3} display="flex" alignItems="center">
              <Box sx={{ width: 48, height: 48, backgroundColor: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 2 }}>
                <Typography variant="h4" sx={{ color: '#000', fontWeight: 'bold' }}>T</Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Turontech</Typography>
            </Box>
            
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              <Box component="li" display="flex" alignItems="flex-start" mb={2} sx={{ color: '#9e9e9e' }}>
                <MapPin size={20} style={{ marginRight: '12px', marginTop: '4px' }} />
                <span>13, Ziyolilar st, Tashkent, Uzbekistan, 100164</span>
              </Box>
              <Box component="li" display="flex" alignItems="center" mb={2} sx={{ color: '#9e9e9e' }}>
                <Clock size={20} style={{ marginRight: '12px' }} />
                <span>Hours: 8:00 - 18:00, Mon - Sat</span>
              </Box>
              <Box component="li" display="flex" alignItems="center" mb={2} sx={{ color: '#9e9e9e' }}>
                <Mail size={20} style={{ marginRight: '12px' }} />
                <span>turontech@gmail.com</span>
              </Box>
              <Box component="li" mt={4}>
                <Box display="flex" alignItems="center">
                  <Phone size={20} style={{ marginRight: '12px', color: '#ffc107' }} />
                  <Box>
                    <Typography variant="body2" sx={{ color: '#9e9e9e' }}>Need help? Call us</Typography>
                    <Typography component="a" href="tel:+998715552110" variant="h6" sx={{ color: '#ffc107', fontWeight: 'bold', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                      +998 71 555 21 10
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Grid>
          
          {/* Links Grid */}
          <Grid item xs={12} md={6} lg={7}>
            <Grid container spacing={4}>
              <Grid item xs={6} sm={4}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Support</Typography>
                <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, '& li': { mb: 1.5 } }}>
                  <li><FooterLink href="#">Forum support</FooterLink></li>
                  <li><FooterLink href="#">Help Center</FooterLink></li>
                  <li><FooterLink href="#">Live chat</FooterLink></li>
                  <li><FooterLink href="#">How it works</FooterLink></li>
                  <li><FooterLink href="#">Security</FooterLink></li>
                  <li><FooterLink href="#">Privacy</FooterLink></li>
                  <li><FooterLink href="#">Change logs</FooterLink></li>
                </Box>
              </Grid>
              
              <Grid item xs={6} sm={4}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Company</Typography>
                <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, '& li': { mb: 1.5 } }}>
                  <li><FooterLink href="#">About Us</FooterLink></li>
                  <li><FooterLink href="#">Community Blog</FooterLink></li>
                  <li><FooterLink href="#">Jobs and Careers</FooterLink></li>
                  <li><FooterLink href="#">Contact Us</FooterLink></li>
                  <li><FooterLink href="#">Our Awards</FooterLink></li>
                  <li><FooterLink href="#">Agencies</FooterLink></li>
                </Box>
              </Grid>
              
              <Grid item xs={12} sm={4}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Services</Typography>
                <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, '& li': { mb: 1.5 } }}>
                  <li><FooterLink href="#">Tour Guide</FooterLink></li>
                  <li><FooterLink href="#">Tour Booking</FooterLink></li>
                  <li><FooterLink href="#">Hotel Booking</FooterLink></li>
                  <li><FooterLink href="#">Ticket Booking</FooterLink></li>
                  <li><FooterLink href="#">Rental Services</FooterLink></li>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mt: 4, mb: 2 }}>Legal</Typography>
                <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, '& li': { mb: 1.5 } }}>
                  <li><FooterLink href="#">Terms of Service</FooterLink></li>
                  <li><FooterLink href="#">Privacy Policy</FooterLink></li>
                  <li><FooterLink href="#">Cookies Policy</FooterLink></li>
                  <li><FooterLink href="#">Data Processing</FooterLink></li>
                  <li><FooterLink href="#">Data Policy</FooterLink></li>
                  <li><FooterLink href="#">Refund Policy</FooterLink></li>
                </Box>
              </Grid>
            </Grid>
          </Grid>
        </Grid>

        {/* Bottom Copyright & Socials */}
        <Box
          mt={8} pt={4}
          sx={{
            borderTop: '1px solid #424242',
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            textAlign: { xs: 'center', md: 'left' }
          }}
        >
          <Typography variant="body2" sx={{ color: '#757575', mb: { xs: 2, md: 0 } }}>
            © 2025 Turontech Inc. All rights reserved.
          </Typography>
          <Box display="flex" alignItems="center" sx={{ color: '#757575' }}>
            <Typography variant="body2" sx={{ mr: 2 }}>Follow us</Typography>
            <SocialIconLink>
              <Facebook size={24} />
            </SocialIconLink>
            <SocialIconLink>
              <Twitter size={24} />
            </SocialIconLink>
            <SocialIconLink>
              <Instagram size={24} />
            </SocialIconLink>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ContactSection;
