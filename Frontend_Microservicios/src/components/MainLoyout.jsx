import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import PersonAddAltRoundedIcon from '@mui/icons-material/PersonAddAltRounded';
import BadgeRoundedIcon from '@mui/icons-material/BadgeRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import TrackChangesRoundedIcon from '@mui/icons-material/TrackChangesRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import Brand from './common/Brand';

const accessCards = [
  {
    icon: <LoginRoundedIcon />,
    title: 'Iniciar Sesión',
    description: 'Accede a tu perfil, revisa tus documentos y gestiona tus solicitudes.',
    to: '/login',
    action: 'Ingresar a mi cuenta',
    variant: 'contained',
  },
  {
    icon: <PersonAddAltRoundedIcon />,
    title: 'Registrarse',
    description: 'Crea tu cuenta digital y comienza tu proceso de crédito en línea.',
    to: '/register',
    action: 'Crear una cuenta',
    variant: 'outlined',
  },
  {
    icon: <BadgeRoundedIcon />,
    title: 'Acceso Ejecutivo',
    description: 'Ingresa al panel de evaluación y revisa las solicitudes de los clientes.',
    to: '/executive',
    action: 'Entrar como ejecutivo',
    variant: 'outlined',
  },
];

const benefits = [
  {
    icon: <InsightsRoundedIcon />,
    title: 'Simula antes de decidir',
    description: 'Conoce tu cuota mensual y las condiciones del crédito.',
  },
  {
    icon: <DescriptionRoundedIcon />,
    title: 'Solicitud 100% digital',
    description: 'Completa tus datos y sube tus documentos en línea.',
  },
  {
    icon: <TrackChangesRoundedIcon />,
    title: 'Seguimiento claro',
    description: 'Revisa el estado de tus solicitudes en cada etapa.',
  },
];

const MainLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleOpenMenu = () => setMobileOpen(true);
  const handleCloseMenu = () => setMobileOpen(false);

  return (
    <Box sx={{ minHeight: '100vh', overflowX: 'hidden', backgroundColor: '#F8FAFC' }}>
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          borderBottom: '1px solid rgba(226, 232, 240, 0.9)',
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(14px)',
        }}
      >
        <Container maxWidth="lg" sx={{ py: { xs: 1.5, md: 1.75 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
            <Brand />

            <Stack direction="row" spacing={1} sx={{ display: { xs: 'none', md: 'flex' } }}>
              <Button component={Link} to="/login" variant="text">
                Iniciar Sesión
              </Button>
              <Button component={Link} to="/register" variant="contained">
                Registrarse
              </Button>
              <Button component={Link} to="/executive" variant="outlined">
                Acceso Ejecutivo
              </Button>
            </Stack>

            <IconButton
              aria-label="Abrir menú de navegación"
              onClick={handleOpenMenu}
              sx={{
                display: { xs: 'inline-flex', md: 'none' },
                border: '1px solid #E2E8F0',
                borderRadius: '10px',
                color: '#0F2942',
              }}
            >
              <MenuRoundedIcon />
            </IconButton>
          </Box>
        </Container>
      </Box>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleCloseMenu}
        PaperProps={{ sx: { width: { xs: '86%', sm: 360 }, maxWidth: 360 } }}
      >
        <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Brand subtitle="Menú" />
          <IconButton aria-label="Cerrar menú" onClick={handleCloseMenu}>
            <CloseRoundedIcon />
          </IconButton>
        </Box>
        <Divider />
        <List sx={{ px: 1.5, py: 2 }}>
          <ListItemButton component={Link} to="/login" onClick={handleCloseMenu} sx={{ borderRadius: 2 }}>
            <ListItemText primary="Iniciar Sesión" primaryTypographyProps={{ fontWeight: 700 }} />
          </ListItemButton>
          <ListItemButton component={Link} to="/register" onClick={handleCloseMenu} sx={{ borderRadius: 2 }}>
            <ListItemText primary="Registrarse" primaryTypographyProps={{ fontWeight: 700 }} />
          </ListItemButton>
          <ListItemButton component={Link} to="/executive" onClick={handleCloseMenu} sx={{ borderRadius: 2 }}>
            <ListItemText primary="Acceso Ejecutivo" primaryTypographyProps={{ fontWeight: 700 }} />
          </ListItemButton>
        </List>
        <Box sx={{ px: 2.5, pb: 3, mt: 'auto' }}>
          <Button component={Link} to="/login" variant="contained" fullWidth onClick={handleCloseMenu}>
            Ingresar a PrestaBanco
          </Button>
        </Box>
      </Drawer>

      <Box component="main">
        <Box
          sx={{
            background:
              'radial-gradient(circle at 92% 4%, rgba(2, 132, 199, 0.12), transparent 30%), radial-gradient(circle at 2% 96%, rgba(15, 41, 66, 0.08), transparent 30%)',
          }}
        >
          <Container maxWidth="lg" sx={{ py: { xs: 5, md: 9 } }}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: '1.08fr 0.92fr' },
                gap: { xs: 4, md: 6, lg: 8 },
                alignItems: 'center',
              }}
            >
              <Box>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.75,
                    px: 1.5,
                    py: 0.65,
                    mb: 2.5,
                    borderRadius: 999,
                    border: '1px solid #BAE6FD',
                    backgroundColor: '#F0F9FF',
                    color: '#0369A1',
                  }}
                >
                  <ShieldRoundedIcon sx={{ fontSize: 16 }} />
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em' }}>
                    BANCA DIGITAL SEGURA
                  </Typography>
                </Box>

                <Typography variant="h1" component="h1" sx={{ mb: 2.5 }}>
                  Tu futuro financiero empieza con una buena decisión.
                </Typography>

                <Typography sx={{ color: '#526277', fontSize: { xs: '1rem', md: '1.08rem' }, lineHeight: 1.7, maxWidth: 620 }}>
                  Simula tu crédito, completa tu solicitud y sigue cada etapa del proceso en
                  una plataforma simple, transparente y disponible cuando la necesites.
                </Typography>

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={1.5}
                  sx={{ mt: 4, '& .MuiButton-root': { width: { xs: '100%', sm: 'auto' } } }}
                >
                  <Button component={Link} to="/login" variant="contained" size="large">
                    Iniciar Sesión
                  </Button>
                  <Button component={Link} to="/register" variant="outlined" size="large">
                    Registrarse
                  </Button>
                  <Button
                    component={Link}
                    to="/executive"
                    variant="text"
                    size="large"
                    endIcon={<ArrowForwardRoundedIcon />}
                  >
                    Acceso Ejecutivo
                  </Button>
                </Stack>
              </Box>

              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.5, sm: 3.5 },
                  border: '1px solid #E2E8F0',
                  borderRadius: 3,
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 32px 80px -48px rgba(15, 41, 66, 0.55)',
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    pb: 2.5,
                    mb: 2.5,
                    borderBottom: '1px solid #EDF2F7',
                  }}
                >
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: '13px',
                      display: 'grid',
                      placeItems: 'center',
                      color: '#FFFFFF',
                      background: 'linear-gradient(135deg, #0284C7 0%, #0F2942 100%)',
                    }}
                  >
                    <ShieldRoundedIcon />
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 800, color: '#0F2942', lineHeight: 1.3 }}>
                      Una banca digital hecha para ti
                    </Typography>
                    <Typography sx={{ color: '#64748B', fontSize: '0.8rem' }}>
                      Todo tu proceso de crédito en un solo lugar
                    </Typography>
                  </Box>
                </Box>

                <Stack spacing={2.25}>
                  {benefits.map((benefit) => (
                    <Box key={benefit.title} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: '10px',
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                          backgroundColor: '#F0F9FF',
                          color: '#0284C7',
                        }}
                      >
                        {React.cloneElement(benefit.icon, { sx: { fontSize: 19 } })}
                      </Box>
                      <Box>
                        <Typography sx={{ fontWeight: 700, color: '#0F2942', fontSize: '0.9rem' }}>
                          {benefit.title}
                        </Typography>
                        <Typography sx={{ color: '#64748B', fontSize: '0.82rem', lineHeight: 1.55 }}>
                          {benefit.description}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Stack>

                <Box
                  sx={{
                    mt: 3,
                    pt: 2.5,
                    borderTop: '1px solid #EDF2F7',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    color: '#166534',
                  }}
                >
                  <CheckCircleRoundedIcon sx={{ fontSize: 18 }} />
                  <Typography sx={{ fontSize: '0.78rem', fontWeight: 600 }}>
                    Información protegida y acceso seguro
                  </Typography>
                </Box>
              </Paper>
            </Box>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
          <Box sx={{ textAlign: 'center', maxWidth: 720, mx: 'auto', mb: { xs: 3.5, md: 5 } }}>
            <Typography
              sx={{
                fontSize: '0.7rem',
                fontWeight: 800,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#0284C7',
                mb: 1,
              }}
            >
              Accesos
            </Typography>
            <Typography variant="h2" component="h2" sx={{ mb: 1.5 }}>
              Elige cómo comenzar
            </Typography>
            <Typography sx={{ color: '#64748B', lineHeight: 1.7 }}>
              Ingresa a tu cuenta, crea un perfil nuevo o accede al panel de ejecutivos.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' },
              gap: 2.5,
            }}
          >
            {accessCards.map((card) => (
              <Paper
                key={card.title}
                elevation={0}
                sx={{
                  p: { xs: 2.5, sm: 3 },
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1px solid #E2E8F0',
                  borderRadius: 3,
                  backgroundColor: '#FFFFFF',
                  transition: 'transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease',
                  '&:hover': {
                    transform: { md: 'translateY(-4px)' },
                    borderColor: '#BAE6FD',
                    boxShadow: '0 28px 60px -46px rgba(15, 41, 66, 0.55)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '13px',
                    display: 'grid',
                    placeItems: 'center',
                    mb: 2.25,
                    backgroundColor: '#EFF6FF',
                    color: '#0284C7',
                    '& svg': { fontSize: 25 },
                  }}
                >
                  {card.icon}
                </Box>
                <Typography sx={{ fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif', fontSize: '1.12rem', fontWeight: 800, color: '#0F2942', mb: 1 }}>
                  {card.title}
                </Typography>
                <Typography sx={{ color: '#64748B', fontSize: '0.9rem', lineHeight: 1.65, flex: 1, mb: 3 }}>
                  {card.description}
                </Typography>
                <Button
                  component={Link}
                  to={card.to}
                  variant={card.variant}
                  fullWidth
                  endIcon={<ArrowForwardRoundedIcon />}
                >
                  {card.action}
                </Button>
              </Paper>
            ))}
          </Box>
        </Container>
      </Box>

      <Box component="footer" sx={{ borderTop: '1px solid #E2E8F0', backgroundColor: '#FFFFFF' }}>
        <Container maxWidth="lg" sx={{ py: 3 }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' },
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Brand />
            <Typography sx={{ color: '#94A3B8', fontSize: '0.78rem' }}>
              © {new Date().getFullYear()} PrestaBanco. Banca digital.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default MainLayout;
