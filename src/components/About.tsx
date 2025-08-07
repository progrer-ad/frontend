'use client';

import React from 'react';
import { Box, Typography, styled, Container, Grid, Button, AvatarGroup, Avatar } from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import LockIcon from '@mui/icons-material/Lock';
import PeopleIcon from '@mui/icons-material/People';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

// Asosiy "About" bo'limi uchun katta karta komponenti
const MainCardContainer = styled(Box)(({ theme }) => ({
  backgroundColor: '#ffffff',
  borderRadius: '30px',
  boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
  padding: theme.spacing(6),
  marginTop: '-250px', // Mana shu qiymatni o'zgartirdik
  position: 'relative',
  zIndex: 2,
  [theme.breakpoints.down('sm')]: {
    marginTop: '-80px', // Mobil versiya uchun ham moslashtirdik
    padding: theme.spacing(4),
    borderRadius: '8px',
  },
}));

// Main container for the about section
const AboutSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(8, 0),
  backgroundColor: '#ffffff',
}));

const StyledCard = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: '12px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  '& .MuiTypography-body2': {
    fontSize: '0.75rem',
  },
}));

const CardContent = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
});

const CardIcon = styled(Box)(({ theme }) => ({
  width: '45px',
  height: '45px',
  borderRadius: '50%',
  backgroundColor: 'rgba(255, 255, 255, 0.8)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: theme.spacing(1.5),
}));

// Bottom statistics section
const StatsContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: '#f9f9f9', // Orqa fonni biroz boshqacha qilish uchun
  borderRadius: '12px',
  padding: theme.spacing(3),
  boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
  maxWidth: '800px',
  margin: '0 auto',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    gap: theme.spacing(3),
    maxWidth: '100%',
  },
}));

const StatsItem = styled(Box)(({ theme }) => ({
  flex: 1,
  textAlign: 'center',
  padding: theme.spacing(0, 2),
  '&:not(:last-child)': {
    borderRight: '1px solid #e0e0e0',
  },
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    borderRight: 'none !important',
    borderBottom: '1px solid #e0e0e0',
    paddingBottom: theme.spacing(3),
    '&:last-child': {
      borderBottom: 'none',
      paddingBottom: 0,
    },
  },
}));

const UsersStats = styled(Box)({
  flex: 1.5,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  paddingRight: '20px',
});

const About = () => {
  return (
    <AboutSection id="about">
      <Container>
        <MainCardContainer>
          <Typography variant="h2" align="center" sx={{ fontWeight: 'bold', mb: 4 }}>
            About Us
          </Typography>

          <Grid container spacing={2} justifyContent="center" sx={{ mb: '60px' }}>
            <Grid sx={{ width: { xs: '100%', sm: '50%', md: '22%' }, mb: { xs: 2, sm: 0 }, p: 1 }}>
              <StyledCard sx={{ backgroundColor: '#e8f7fa' }}>
                <CardContent>
                  <CardIcon sx={{ color: '#007bff' }}>
                    <SecurityIcon />
                  </CardIcon>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Travel Safety
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
 Your safety is our top priority. We offer comprehensive support and security measures for worry-free travels, from start to finish.                  </Typography>
                </CardContent>
                <Button sx={{ alignSelf: 'center', textTransform: 'none', color: 'black' }} endIcon={<ArrowForwardIcon />}>
                  Learn More
                </Button>
              </StyledCard>
            </Grid>
            <Grid sx={{ width: { xs: '100%', sm: '50%', md: '22%' }, mb: { xs: 2, sm: 0 }, p: 1 }}>
              <StyledCard sx={{ backgroundColor: '#fdeff7' }}>
                <CardContent>
                  <CardIcon sx={{ color: '#ff69b4' }}>
                    <LockIcon />
                  </CardIcon>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Secure Booking
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Book your dream vacation with confidence. Our encrypted booking system guarantees the security of your personal data and payments.
                  </Typography>
                </CardContent>
                <Button sx={{ alignSelf: 'center', textTransform: 'none', color: 'black' }} endIcon={<ArrowForwardIcon />}>
                  Learn More
                </Button>
              </StyledCard>
            </Grid>
            <Grid sx={{ width: { xs: '100%', sm: '50%', md: '22%' }, mb: { xs: 2, sm: 0 }, p: 1 }}>
              <StyledCard sx={{ backgroundColor: '#e9f5e9' }}>
                <CardContent>
                  <CardIcon sx={{ color: '#28a745' }}>
                    <PeopleIcon />
                  </CardIcon>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Expert Guides
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Explore with the best! Our certified local guides offer deep cultural insights and personalized tours that you won't find anywhere else.
                  </Typography>
                </CardContent>
                <Button sx={{ alignSelf: 'center', textTransform: 'none', color: 'black' }} endIcon={<ArrowForwardIcon />}>
                  Learn More
                </Button>
              </StyledCard>
            </Grid>
            <Grid sx={{ width: { xs: '100%', sm: '50%', md: '22%' }, mb: { xs: 2, sm: 0 }, p: 1 }}>
              <StyledCard sx={{ backgroundColor: '#fcf4e8' }}>
                <CardContent>
                  <CardIcon sx={{ color: '#ffc107' }}>
                    <EmojiEventsIcon />
                  </CardIcon>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Memorable Journeys
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Every trip is an adventure. We help you collect amazing memories and create stories that will last a lifetime.
                  </Typography>
                </CardContent>
                <Button sx={{ alignSelf: 'center', textTransform: 'none', color: 'black' }} endIcon={<ArrowForwardIcon />}>
                  Learn More
                </Button>
              </StyledCard>
            </Grid>
          </Grid>

          {/* Bottom stats section */}
          <StatsContainer sx={{ backgroundColor: '#f9f9f9', boxShadow: 'none' }}>
            <UsersStats>
              <AvatarGroup max={4} sx={{ mb: 1, '& .MuiAvatar-root': { width: 32, height: 32 } }}>
                <Avatar alt="Remy Sharp" src="https://i.pravatar.cc/300?img=1" />
                <Avatar alt="Travis Howard" src="https://i.pravatar.cc/300?img=2" />
                <Avatar alt="Cindy Baker" src="https://i.pravatar.cc/300?img=3" />
                <Avatar alt="Agnes Walker" src="https://i.pravatar.cc/300?img=4" />
                <Avatar alt="Trevor Henderson" src="https://i.pravatar.cc/300?img=5" />
              </AvatarGroup>
              <Typography variant="body2" sx={{ color: 'gray' }}>
                1684 people used Travila in the last 24 hours
              </Typography>
            </UsersStats>

            <StatsItem>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                45+
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Global Branches
              </Typography>
            </StatsItem>
            <StatsItem>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                29K
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Destinations Collaboration
              </Typography>
            </StatsItem>
            <StatsItem>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                20+
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Years Experience
              </Typography>
            </StatsItem>
            <StatsItem>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                168K
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Happy Customers
              </Typography>
            </StatsItem>
          </StatsContainer>
        </MainCardContainer>
      </Container>
    </AboutSection>
  );
};

export default About;