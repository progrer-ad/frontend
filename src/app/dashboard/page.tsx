'use client';

import { useEffect, useState } from 'react';
import { Box, Container, Typography, Paper, Grid, CircularProgress, Alert } from '@mui/material';
import { auth, db, getDoc } from '../../firebase/firebase';
import { onAuthStateChanged } from "firebase/auth";
import { doc } from "firebase/firestore";
import { format } from 'date-fns';

declare global {
  var __app_id: string | undefined;
  var __initial_auth_token: string | undefined;
}

const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

const DashboardContainer = ({ children }) => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
      color: 'white',
      p: 2
    }}
  >
    {children}
  </Box>
);

export default function Dashboard() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tourData, setTourData] = useState(null);
  const [tourError, setTourError] = useState('');
  const [isTourLoading, setIsTourLoading] = useState(false);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    if (!auth || !db) {
      setError("Firebase obyektlari import qilinmagan. firebase.js faylingizni tekshiring.");
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setAuthReady(true);
      if (user) {
        try {
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);
          
          if (docSnap.exists()) {
            const data = docSnap.data();
            setUserData(data);
            fetchTourSuggestion(data);
          } else {
            setError("Ma'lumot topilmadi. Avval ro'yxatdan o'ting.");
          }
        } catch (e) {
          console.error("Autentifikatsiya yoki ma'lumotlarni olishda xato:", e);
          setError("Tizimga kirishda yoki ma'lumotlarni olishda xatolik yuz berdi.");
        }
      } else {
        setError("Foydalanuvchi avtorizatsiyadan o'tmagan.");
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [auth, db]);

  // Exponential backoff bilan API'ga so'rov yuborish funksiyasi
  const fetchTourSuggestion = async (user_data) => {
    setIsTourLoading(true);
    setTourError('');
    setTourData(null);
    let retries = 3;
    let delay = 1000; // 1 soniya

    while (retries > 0) {
      try {
        const { checkIn, checkOut, adults, children, funding } = user_data;
        
        if (!checkIn || !checkOut || !funding) {
          setTourError("Sayohat sanalari yoki byudjet ma'lumotlari to'liq emas.");
          setIsTourLoading(false);
          return;
        }
        
        const startDate = format(new Date(checkIn), 'yyyy-MM-dd');
        const endDate = format(new Date(checkOut), 'yyyy-MM-dd');
        
        const totalPeople = (adults || 0) + (children || 0);
        const budgetPerPerson = totalPeople > 0 ? Math.round(funding / totalPeople) : 0;
        
        const payload = {
          start_date: startDate,
          end_date: endDate,
          adults: adults || 0,
          children: children || 0,
          budget: budgetPerPerson,
        };

const response = await fetch('https://ai-uchun.onrender.com/api/tour-suggestion', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(payload),
});


        if (!response.ok) {
          // Xatolik 5xx yoki 429 bo'lsa, qayta urinish
          if (response.status >= 500 || response.status === 429) {
            console.warn(`API xatosi ${response.status}. ${retries} marta qayta urinish.`);
            retries--;
            await new Promise(res => setTimeout(res, delay));
            delay *= 2; // Kechikishni ikki barobar oshirish
            continue;
          } else {
            // Boshqa turdagi xatolar uchun tashlab yuborish
            throw new Error(`API so'rovi muvaffaqiyatsiz tugadi: ${response.status}`);
          }
        }

        const result = await response.json();
        
        if (result.success) {
          setTourData(result);
        } else {
          setTourError(result.message || "Sayohat taklifini olishda noma'lum xato yuz berdi.");
        }
        
        // Muvaffaqiyatli yakunlansa, tsiklni to'xtatish
        break;

      } catch (e) {
        if (retries === 1) {
          console.error("API chaqiruvida xato: ", e);
          setTourError("API chaqiruvida xatolik yuz berdi. Iltimos, keyinroq urinib ko'ring.");
        }
        retries--;
        await new Promise(res => setTimeout(res, delay));
        delay *= 2;
      }
    }
    setIsTourLoading(false);
  };

  if (loading) {
    return (
      <DashboardContainer>
        <CircularProgress color="inherit" />
      </DashboardContainer>
    );
  }

  if (error) {
    return (
      <DashboardContainer>
        <Typography color="error" variant="h6">{error}</Typography>
      </DashboardContainer>
    );
  }

  if (!userData) {
    return (
      <DashboardContainer>
        <Paper
          elevation={10}
          sx={{
            p: { xs: 3, md: 6 },
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            borderRadius: '20px',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(15px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: 'white',
            width: '100%',
            maxWidth: '600px',
            textAlign: 'center'
          }}
        >
          <Typography variant="h5" sx={{ mb: 2 }}>Ma'lumot topilmadi</Typography>
          <Typography variant="body1">Iltimos, avval ro'yxatdan o'ting.</Typography>
        </Paper>
      </DashboardContainer>
    );
  }

  return (
    <DashboardContainer>
      <Container maxWidth="sm">
        <Paper
          elevation={10}
          sx={{
            p: { xs: 3, md: 6 },
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            borderRadius: '20px',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(15px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: 'white',
            width: '100%',
          }}
        >
          <Typography component="h1" variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
            Xush kelibsiz, {userData.firstName} {userData.lastName}!
          </Typography>
          <Typography variant="body1" sx={{ mb: 4 }}>
            Sizning rejalashtirilgan sayohatingiz tafsilotlari.
          </Typography>

          <Grid container spacing={2} sx={{ width: '100%', mb: 4 }}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>Sayohat Tafsilotlari</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body1" sx={{ color: '#e0e0e0' }}>Byudjet:</Typography>
              <Typography variant="h6">${userData.funding}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body1" sx={{ color: '#e0e0e0' }}>Kattalar:</Typography>
              <Typography variant="h6">{userData.adults}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body1" sx={{ color: '#e0e0e0' }}>Bolalar:</Typography>
              <Typography variant="h6">{userData.children}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body1" sx={{ color: '#e0e0e0' }}>Kirish sanasi:</Typography>
              <Typography variant="h6">{userData.checkIn ? format(new Date(userData.checkIn), 'dd MMMM yyyy') : 'N/A'}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body1" sx={{ color: '#e0e0e0' }}>Chiqish sanasi:</Typography>
              <Typography variant="h6">{userData.checkOut ? format(new Date(userData.checkOut), 'dd MMMM yyyy') : 'N/A'}</Typography>
            </Grid>
          </Grid>
          
          <Box sx={{ width: '100%', mt: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 2, textAlign: 'center' }}>
              Sayohat bo'yicha taklif
            </Typography>
            {isTourLoading && (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress color="inherit" />
              </Box>
            )}
            {tourError && (
              <Alert severity="error" sx={{ my: 2 }}>
                {tourError}
              </Alert>
            )}
            {tourData && (
              <Paper
                elevation={6}
                sx={{
                  p: 3,
                  borderRadius: '15px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'white'
                }}
              >
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                  {tourData.suggested_tour.tour_name}
                </Typography>
                <Typography variant="body1" sx={{ my: 2 }}>
                  **Taxminiy umumiy xarajat:** ${tourData.total_estimate.toFixed(2)}
                </Typography>
                <Typography variant="body2" sx={{ color: '#e0e0e0' }}>
                  {tourData.suggested_tour.description}
                </Typography>
                
                <Box sx={{ mt: 3 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                    Taklif etilgan xizmatlar:
                  </Typography>
                  {tourData.services && Object.entries(tourData.services).map(([key, service]) => (
                    <Box key={key} sx={{ mt: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {key.charAt(0).toUpperCase() + key.slice(1)}: {service.name}
                      </Typography>
                      <Typography variant="body2" sx={{ ml: 2 }}>
                        - Joylashuvi: {service.location || 'N/A'}
                      </Typography>
                      <Typography variant="body2" sx={{ ml: 2 }}>
                        - Umumiy narxi: ${service.price_total ? service.price_total.toFixed(2) : 'N/A'}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Paper>
            )}
          </Box>
        </Paper>
      </Container>
    </DashboardContainer>
  );
}
