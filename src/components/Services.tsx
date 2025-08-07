'use client';

import { Box, Typography, Paper, Container } from '@mui/material';
import TourIcon from '@mui/icons-material/Tour';
import HotelIcon from '@mui/icons-material/Hotel';
import DirectionsWalkIcon from '@mui/icons-material/DirectionsWalk';
import MapIcon from '@mui/icons-material/Map';
import { keyframes } from '@emotion/react';

// Animatsiyalar
const float = keyframes`
  0% { transform: translateY(0px); opacity: 0.7; }
  50% { transform: translateY(-20px); opacity: 1; }
  100% { transform: translateY(0px); opacity: 0.7; }
`;

const rotate = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const slideInUp = keyframes`
  from { opacity: 0; transform: translateY(50px); }
  to { opacity: 1; transform: translateY(0); }
`;

const ServicesSection = () => {
  return (
    <Box
      id="services-section"
      sx={{
        py: { xs: 10, md: 14 },
        position: 'relative',
        overflow: 'hidden',
        background: 'radial-gradient(circle at 20% 20%, #e8f5e9, #f9fbe7)', // Yangilangan fon rangi
      }}
    >
      {/* Dekorativ fondlar */}
      <Box
        sx={{
          position: 'absolute',
          width: 500,
          height: 500,
          borderRadius: '50%',
          top: '-10%',
          left: '-10%',
          background: 'linear-gradient(135deg, #4caf50, #81c784)', // Yangilangan fon rangi
          filter: 'blur(160px)',
          opacity: 0.3,
          animation: `${float} 18s ease-in-out infinite`,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: 450,
          height: 450,
          borderRadius: '50%',
          bottom: '-12%',
          right: '-8%',
          background: 'linear-gradient(135deg, #ffc107, #ffeb3b)', // Yangilangan fon rangi
          filter: 'blur(180px)',
          opacity: 0.3,
          animation: `${float} 20s ease-in-out infinite reverse`,
        }}
      />

      {/* Aylanadigan halqa */}
      <Box
        sx={{
          position: 'absolute',
          width: 380,
          height: 380,
          borderRadius: '50%',
          top: '35%',
          left: '42%',
          border: '10px solid rgba(76,175,80,0.15)', // Yangilangan rang
          animation: `${rotate} 60s linear infinite`,
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <Typography
          variant="h2"
          sx={{
            fontWeight: 'bold',
            mb: { xs: 4, md: 6 },
            color: '#1b5e20', // Yangilangan matn rangi
            textShadow: '2px 2px 12px rgba(0,0,0,0.1)',
            animation: `${slideInUp} 0.8s ease-out`,
          }}
        >
          Samarkand Awaits: Your Gateway to Adventure
        </Typography>

        <Typography
          variant="h6"
          sx={{
            mb: { xs: 8, md: 10 },
            maxWidth: 800,
            mx: 'auto',
            lineHeight: 1.7,
            color: 'text.secondary',
            animation: `${slideInUp} 1s ease-out 0.2s forwards`,
            opacity: 0,
          }}
        >
          We're here to transform your travel dreams into reality with a suite of services designed for the modern explorer.
        </Typography>

        {/* Kartalar */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'stretch',
            gap: 5,
          }}
        >
          <ServiceCard
            icon={<TourIcon sx={{ fontSize: '4.5rem', color: '#1b5e20' }} />} // Yangilangan ikon rangi
            title="Curated Experiences"
            description="Let our AI craft a personalized journey just for you, from ancient wonders to hidden local gems, perfectly matched to your passion."
          />
          <ServiceCard
            icon={<HotelIcon sx={{ fontSize: '4.5rem', color: '#ff8f00' }} />} // Yangilangan ikon rangi
            title="Unparalleled Stays"
            description="Discover a curated selection of top-tier accommodations, from boutique hotels to luxurious resorts, with exclusive rates and seamless booking."
          />
          <ServiceCard
            icon={<DirectionsWalkIcon sx={{ fontSize: '4.5rem', color: '#388e3c' }} />} // Yangilangan ikon rangi
            title="Connect with Culture"
            description="Our hand-picked local guides are storytellers, not just tour leaders. They'll unlock the authentic soul of Samarkand's history and traditions."
          />
          <ServiceCard
            icon={<MapIcon sx={{ fontSize: '4.5rem', color: '#ff7043' }} />} // Yangilangan ikon rangi
            title="Navigate with Confidence"
            description="Access intelligent, interactive maps and real-time navigation. Never get lost, and always find your way to the next amazing discovery."
          />
        </Box>
      </Container>
    </Box>
  );
};

// ServiceCard komponenti
const ServiceCard = ({ icon, title, description }) => {
  return (
    <Paper
      elevation={14}
      sx={{
        width: { xs: '100%', sm: 330, md: 360 },
        minHeight: { xs: 360, sm: 400, md: 440 },
        p: { xs: 5, sm: 6, md: 7 },
        borderRadius: '30px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        background: 'linear-gradient(160deg, rgba(255,255,255,0.95), rgba(240,255,240,0.9))', // Yangilangan fon rangi
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(0,0,0,0.06)',
        transition: 'all 0.45s ease',
        animation: `${slideInUp} 1s ease-out forwards`,
        opacity: 0,
        boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
        '&:hover': {
          transform: 'translateY(-16px) scale(1.05)',
          boxShadow: '0 40px 100px rgba(76,175,80,0.2)', // Yangilangan hover soyasi
        },
      }}
    >
      <Box sx={{ mb: 4 }}>{icon}</Box>
      <Typography
        variant="h5"
        sx={{
          fontWeight: 'bold',
          mb: 2,
          color: '#1b5e20', // Yangilangan matn rangi
          fontSize: { xs: '1.4rem', sm: '1.6rem', md: '1.8rem' },
        }}
      >
        {title}
      </Typography>
      <Typography
        variant="body1"
        sx={{
          color: 'text.secondary',
          lineHeight: 1.7,
          fontSize: { xs: '1rem', sm: '1.05rem', md: '1.1rem' },
        }}
      >
        {description}
      </Typography>
    </Paper>
  );
};

export default ServicesSection;
